"""Browser regression with local resources inlined in Playwright.
Requires Python, beautifulsoup4, playwright and Chromium (CHROMIUM env override).
Run from any directory. No real network requests or lead submission.
"""
from pathlib import Path
from urllib.parse import urlsplit, unquote, parse_qs
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import mimetypes, os, sys, subprocess, base64
root=Path(__file__).resolve().parents[1]
checks=[]
def passed(s): checks.append(s); print('PASS:',s,flush=True)
refs=0
for file in root.rglob('*.html'):
 if any(part in {'dist','.git','node_modules'} for part in file.relative_to(root).parts): continue
 doc=BeautifulSoup(file.read_text(),'html.parser')
 ids=[el['id'] for el in doc.select('[id]')]; assert len(set(ids))==len(ids),file
 for tag in doc.find_all(['a','img','link','script','video','source','track']):
  for attr in ('href','src','poster'):
   v=tag.get(attr)
   if not v: continue
   u=urlsplit(v)
   if u.scheme or u.netloc: continue
   target=((root/unquote(u.path).lstrip('/')) if u.path.startswith('/') else (file.parent/unquote(u.path))).resolve() if u.path else file
   if target.is_dir(): target=target/'index.html'
   assert target.exists(),(file,v)
   if u.fragment and target.suffix=='.html': assert BeautifulSoup(target.read_text(),'html.parser').find(id=unquote(u.fragment)),(file,v)
   refs+=1
 for img in doc.select('img[src]'):
  assert img.has_attr('alt') and int(img['width'])>0 and int(img['height'])>0,(file,img)
  for candidate in img.get('srcset','').split(','):
   if candidate.strip():
    assert (file.parent/candidate.strip().split()[0]).exists(),(file,candidate)
    refs+=1
passed(f'{refs} referências locais e IDs únicos')
for file in (root/'js').glob('*.js'): subprocess.run(['node','--check',str(file)],check=True)
passed('Sintaxe de todos os scripts JS')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 context=b.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce',accept_downloads=True)
 errors=[]
 page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
 def render(path='index.html', config=None):
  file=root/path;doc=BeautifulSoup(file.read_text(),'html.parser')
  for tag in doc.select('link[rel=stylesheet]'):
   style=doc.new_tag('style');style.string=(file.parent/tag['href']).read_text();tag.replace_with(style)
  for tag in doc.select('script[src]'):
   script=doc.new_tag('script');script.string=(file.parent/tag['src']).read_text();
   if config is not None and tag['src'].endswith('config.js'):
    import json
    script.string='window.WIBEIT_CONFIG = '+json.dumps(config)+';'
   tag.replace_with(script)
  def data(value):
   asset=(file.parent/value).resolve();return 'data:'+str(mimetypes.guess_type(asset)[0])+';base64,'+base64.b64encode(asset.read_bytes()).decode()
  for tag in doc.select('img[src]'):
   tag['src']=data(tag['src']);tag.attrs.pop('srcset',None);tag.attrs.pop('sizes',None)
  for tag in doc.select('[data-gallery-item]'):tag['href']=data(tag['href'])
  for tag in doc.select('video[poster]'):tag['poster']=data(tag['poster']);tag.attrs.pop('src',None)
  page.close();new=context.new_page();new.on('pageerror',lambda e:errors.append(str(e)));return new,str(doc)
 def goto(path='index.html', config=None):
  global page
  if config is None: config={'whatsapp':'','email':'','instagram':'','analyticsEnabled':False}
  u=urlsplit(path);page,doc=render(u.path,config);page.set_content(doc,wait_until='load')
  if u.query:page.evaluate('(q)=>applyPortfolioQuote(q)',u.query)
 def visible(selector):return page.locator(selector+':visible').count()
 def width_checks():
  for width in [320,360,390,768,1024,1366,1920]:
   page.set_viewport_size({'width':width,'height':900});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(page.url,width,page.evaluate('document.documentElement.scrollWidth'))
  page.set_viewport_size({'width':1440,'height':1000})
 def shot(name):
  if os.getenv('SCREENSHOT_DIR'):
   page.screenshot(path=str(Path(os.environ['SCREENSHOT_DIR'])/name),animations='disabled')
 goto();assert visible('.service-card')==14
 assert page.locator('#precos .offer-consult').count()==3; assert all(t=='Sob consulta' for t in page.locator('#precos .offer-consult').all_inner_texts())
 assert 'aplicativos' in page.locator('.hero-copy').inner_text(); assert 'chatbots' in page.locator('.hero-copy').inner_text()
 shot('wibeit-v40-desktop.png');page.set_viewport_size({'width':390,'height':844});shot('wibeit-v40-home-mobile.png');page.set_viewport_size({'width':1440,'height':1000})
 passed('V4.0: serviços na primeira tela e preços sob consulta')
 page.locator('[data-explore=creative]').click();assert visible('.service-card')==3
 page.locator('[data-explore=infrastructure]').click();assert visible('.service-card')==5
 page.locator('#catalog-reset').click();assert visible('.service-card')==14
 page.locator('[data-filter=development]').click();assert visible('.service-card')==6
 page.locator('#catalog-search').fill('chatbot');assert visible('.service-card')==1
 page.locator('.service-card:visible summary').click();assert page.locator('.service-card:visible details').get_attribute('open') is not None
 page.locator('.service-card:visible [data-service]').click();assert page.locator('[name=servico]').input_value()=='Development — Desenvolvimento de chatbots'
 page.locator('[name=nome]').fill('Teste');page.locator('[name=email]').fill('teste@example.com');page.locator('[name=mensagem]').fill('Preciso de um chatbot para atendimento.');page.locator('#quote-form button[type=submit]').click();assert 'Desenvolvimento de chatbots' in page.locator('#quote-preview').input_value();assert page.locator('#send-wa').is_hidden();assert page.locator('#send-email').is_hidden()
 with page.expect_download() as download:page.locator('#save-quote').click()
 assert download.value.suggested_filename=='solicitacao-wibeit.txt'
 page.locator('#catalog-reset').click();page.locator('#catalog-search').fill('edicao de videos');assert visible('.service-card')==1
 page.locator('[data-filter=infrastructure]').click();assert visible('.service-card')==0;assert page.locator('#catalog-empty').is_visible();page.locator('#catalog-empty a').click();assert page.locator('[name=servico]').input_value()=='Outro';page.locator('#catalog-reset').click()
 passed('Regressão V3.2: catálogo, busca, filtros, Bento, escopo, orçamento e TXT')
 for k,n in [('creative',1),('development',2),('all',3)]:
  page.locator(f'[data-project-filter={k}]').click();assert visible('[data-project-division]')==n
  assert page.locator('[data-project-count]').inner_text().startswith(str(n))
 passed('Filtros de portfólio e contagem de projetos')
 page.evaluate("window.scrollTo({top:document.querySelector('#portfolio').offsetTop-76,behavior:'instant'})");shot('wibeit-v40-portfolio.png')
 width_checks();page.set_viewport_size({'width':390,'height':844});page.locator('.menu').click();assert page.locator('#navlinks').is_visible();page.keyboard.press('Escape');assert page.locator('#navlinks').is_hidden();assert page.locator('.hero-copy').evaluate('e=>getComputedStyle(e).animationName')=='none';page.set_viewport_size({'width':1440,'height':1000})
 passed('Home: sete larguras, menu mobile e movimento reduzido')
 for slug,n,service in [('bistro-aurora',2,'Development — Landing pages'),('techstore-manager',2,'Development — Sistemas personalizados'),('techzone',8,'Creative — Banners e artes digitais')]:
  goto(f'portfolio/{slug}/index.html');assert page.locator('h1').count()==1;assert page.locator('[data-gallery-item]').count()==n
  page.locator('.case-visual img').first.wait_for();assert page.locator('.case-visual img').first.evaluate('i=>i.complete && i.naturalWidth>0')
  width_checks();shot(f'wibeit-v40-{slug}.png')
  if slug=='techzone':
   page.locator('[data-gallery-filter="Carrossel"]').click();assert visible('[data-gallery-item]')==5
   page.locator('[data-gallery-filter="Institucional"]').click();assert visible('[data-gallery-item]')==1
   page.locator('[data-gallery-item]:visible').click();assert page.locator('[data-view-next]').is_disabled();page.keyboard.press('Escape');assert not page.locator('dialog').is_visible()
   page.locator('[data-gallery-filter="Todos"]').click();assert visible('[data-gallery-item]')==8
  first=page.locator('[data-gallery-item]:visible').first; first.click();assert page.locator('dialog').is_visible();assert page.locator('[data-view-count]').inner_text()==f'1 / {n}'
  page.locator('[data-view-next]').click();assert page.locator('[data-view-count]').inner_text()==f'2 / {n}'
  page.keyboard.press('ArrowLeft');assert page.locator('[data-view-count]').inner_text()==f'1 / {n}'
  page.keyboard.press('ArrowLeft');assert page.locator('[data-view-count]').inner_text()==f'{n} / {n}'
  assert page.locator('[data-view-original]').get_attribute('href')==page.locator('[data-view-image]').get_attribute('src')
  page.keyboard.press('Escape');assert not page.locator('dialog').is_visible();assert first.evaluate('a=>document.activeElement===a')
  page.set_viewport_size({'width':390,'height':844});page.evaluate('window.scrollTo(0,0)');shot(f'wibeit-v40-{slug}-mobile.png');first.click();assert page.locator('dialog').is_visible();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.locator('[data-view-close]').click();page.set_viewport_size({'width':1440,'height':1000})
  href=page.locator('.case-hero .actions a').first.get_attribute('href');u=urlsplit(href);assert parse_qs(u.query)['servico']==[service];assert u.fragment=='contato'
  goto('index.html?'+u.query+'#contato');assert page.locator('[name=servico]').input_value()==service
  passed(f'{slug}: página, galeria ({n}), teclado, foco, sete larguras, destino e pré-seleção do CTA')
 goto('index.html?servico=servico-invalido#contato');assert page.locator('[name=servico]').input_value()==''
 goto('portfolio/bistro-aurora/index.html');assert page.locator('.case-next a').last.get_attribute('href')=='../techstore-manager/index.html'
 goto('privacidade.html');assert page.locator('h1').count()==1;width_checks()
 assert not errors,errors
 passed('Destinos locais, parâmetro inválido, privacidade e ausência de erros JS')
 doc=BeautifulSoup((root/'portfolio/techzone/index.html').read_text(),'html.parser');assert len(doc.select('[data-gallery-item]'))==8;assert all(x['href'].endswith('.webp') for x in doc.select('[data-gallery-item]'))
 passed('Fallback de galeria: oito links HTML diretos')
 # V3.4 — exercise optional fields, no-contact fallback, configured channels and opt-in events.
 goto();assert page.locator('#floating-contact').get_attribute('href')=='index.html#contato'
 assert page.locator('#conversion-preferences').is_hidden();assert page.evaluate('typeof window.dataLayer')=='undefined'
 assert page.locator('#faq details').count()==8
 first=page.locator('#faq summary').first;first.focus();page.keyboard.press('Enter');assert page.locator('#faq details').first.get_attribute('open') is not None
 page.keyboard.press('Space');assert page.locator('#faq details').first.get_attribute('open') is None
 page.locator('#faq [data-service]').click();assert page.locator('[name=servico]').input_value()=='Outro'
 page.locator('[name=servico]').select_option('Development — Aplicativos móveis nativos');assert 'Android' in page.locator('#project-hint').inner_text()
 goto('index.html?servico=Development%20%E2%80%94%20Desenvolvimento%20de%20chatbots#contato');assert 'canal' in page.locator('#project-hint').inner_text()
 passed('V3.4: FAQ por teclado, CTA, fallback de contato e dicas por serviço')
 def fill_quote():
  page.locator('[name=nome]').fill('Pessoa Teste');page.locator('[name=email]').fill('teste@example.com');page.locator('[name=empresa]').fill('Empresa Teste');page.locator('[name=servico]').select_option('Development — Desenvolvimento de chatbots');page.locator('[name=mensagem]').fill('Preciso de um chatbot para atendimento.');page.locator('[name=estagio]').select_option(label='Estou pronto para iniciar');page.locator('[name=prazo]').select_option(label='Até 30 dias');page.locator('[name=investimento]').select_option(label='R$ 501 a R$ 2.000');page.locator('[name=telefone]').fill('(11) 99999-0000')
 fill_quote();page.locator('[name=telefone]').fill('abc');page.locator('#quote-form button[type=submit]').click();assert page.locator('#quote-result').is_hidden();assert 'telefone válido' in page.locator('#form-status').inner_text()
 page.locator('[name=telefone]').fill('(11) 99999-0000');page.locator('#quote-form button[type=submit]').click();msg=page.locator('#quote-preview').input_value();assert all(x in msg for x in ['Empresa Teste','(11) 99999-0000','Estou pronto para iniciar','Até 30 dias','R$ 501 a R$ 2.000']);assert page.locator('#send-wa').is_hidden();assert page.evaluate('typeof window.dataLayer')=='undefined'
 page.locator('[name=prazo]').select_option(label='Sem urgência');assert page.locator('#quote-result').is_hidden();assert page.locator('#quote-preview').input_value()=='';assert page.locator('#send-wa').get_attribute('href') is None
 passed('V3.4: qualificação, validação de telefone, prévia e invalidação após edição')
 config={'whatsapp':'5511999990000','email':'teste@example.com','analyticsEnabled':True}
 goto(config=config);assert page.locator('#floating-contact').get_attribute('href').startswith('https://wa.me/5511999990000?text=');assert page.locator('#direct-contact a').count()==2
 fill_quote();page.locator('#quote-form button[type=submit]').click();assert page.evaluate('typeof window.dataLayer')=='undefined'
 assert parse_qs(urlsplit(page.locator('#send-wa').get_attribute('href')).query)['text'][0]==page.locator('#quote-preview').input_value()
 assert parse_qs(urlsplit(page.locator('#send-email').get_attribute('href')).query)['body'][0]==page.locator('#quote-preview').input_value()
 # Block real navigation; inspect click event only.
 page.evaluate("document.addEventListener('click',e=>{if(e.target.closest('#send-wa,#send-email,#floating-contact'))e.preventDefault()},true)")
 page.locator('#conversion-consent').check();page.locator('#quote-form button[type=submit]').click();page.locator('#send-wa').click();page.locator('#send-email').click();page.evaluate('window.scrollTo(0,0)');page.locator('#floating-contact').wait_for(state='visible');page.locator('#floating-contact').click()
 with page.expect_download() as dl:page.locator('#save-quote').click()
 assert dl.value.suggested_filename=='solicitacao-wibeit.txt'
 events=page.evaluate('window.dataLayer');assert [e['event'] for e in events]==['wibeit_quote_prepared','wibeit_whatsapp_open','wibeit_email_open','wibeit_whatsapp_open','wibeit_quote_download'];assert all(set(e)=={'event','source'} for e in events);assert 'Pessoa Teste' not in str(events) and 'example.com' not in str(events)
 page.locator('#faq [data-service]').click();assert page.evaluate('window.dataLayer.at(-1)')=={'event':'wibeit_quote_cta_click','source':'faq'};events=page.evaluate('window.dataLayer')
 fill_quote()
 page.locator('#conversion-consent').uncheck();page.locator('#quote-form button[type=submit]').click();assert page.evaluate('window.dataLayer.length')==len(events)
 passed('V3.4: links configurados, codificação, opt-in, eventos sem dados pessoais e revogação')
 goto('portfolio/techzone/index.html',config=config);assert page.locator('#floating-contact').get_attribute('href').startswith('https://wa.me/');assert page.locator('#conversion-consent').is_visible();assert not page.locator('#conversion-consent').is_checked()
 goto(config={'whatsapp':'https://invalid.test','email':'bad address','analyticsEnabled':False});assert page.locator('#direct-contact').is_hidden();assert page.locator('#floating-contact').get_attribute('href')=='index.html#contato'
 width_checks();assert not errors,errors
 passed('V3.4: atendimento em páginas internas, configuração inválida e responsividade')
 goto();page.locator('#faq').scroll_into_view_if_needed();page.evaluate("window.scrollTo(0,document.querySelector('#faq').offsetTop-90)");shot('wibeit-v40-faq.png')
 page.evaluate("window.scrollTo(0,document.querySelector('#contato').offsetTop-80)");page.wait_for_timeout(150);shot('wibeit-v40-orcamento.png')
 page.set_viewport_size({'width':390,'height':844});page.evaluate("window.scrollTo(0,document.querySelector('#quote-form').getBoundingClientRect().top+scrollY-80)");page.wait_for_timeout(150);assert page.locator('#floating-contact').is_hidden();shot('wibeit-v40-mobile.png')
 import json
 # Use the actual published config without contacting external channels.
 raw=(root/'js/config.js').read_text()
 actual=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs');const vm=require('vm');const c={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),c);console.log(JSON.stringify(c.window.WIBEIT_CONFIG));",str(root/'js/config.js')],text=True))
 goto(config=actual)
 assert page.locator('#floating-contact').get_attribute('href').startswith('https://wa.me/5511964519714?')
 assert page.locator('#direct-contact a').count()==3
 assert page.locator('#direct-contact a[href^="mailto:"]').get_attribute('href')=='mailto:nicolasbarsoti14@gmail.com'
 assert page.locator('#direct-contact a[href*="instagram.com"]').get_attribute('href')=='https://www.instagram.com/nicolas_barsot1/'
 fill_quote();page.locator('#quote-form button[type=submit]').click()
 assert page.locator('#send-wa').get_attribute('href').startswith('https://wa.me/5511964519714?')
 assert page.locator('#send-email').get_attribute('href').startswith('mailto:nicolasbarsoti14@gmail.com?')
 for f in ['index.html','privacidade.html','portfolio/techzone/index.html','portfolio/bistro-aurora/index.html','portfolio/techstore-manager/index.html']:
  goto(f,config=actual);assert page.locator('footer [data-contact-links] a').count()==3;width_checks()
  assert page.locator('footer a[href*="instagram.com"]').get_attribute('rel')=='noopener noreferrer'
 assert not errors,errors
 passed('V4.0.1: canais informados, orçamento, rodapé nas cinco páginas e responsividade')
 goto(config=actual)
 for a in page.locator('[data-catalog-card] [data-service]').all():
  expected=a.get_attribute('data-service');a.click()
  assert page.locator('[name=servico]').input_value()==expected
 goto('index.html?servico=Creative%20%E2%80%94%20Edi%C3%A7%C3%A3o%20de%20fotos#contato',config=actual)
 assert page.locator('[name=servico]').input_value()=='Creative — Edição de fotos'
 assert page.locator('[name=servico] option:checked').inner_text()=='Edição de fotografias'
 passed('V4.0.2: 14 CTAs e parâmetros antigos preservados com nomenclatura atualizada')
 b.close()
print(f'TOTAL: {len(checks)} grupos de verificações aprovados')
