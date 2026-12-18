import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)), dist=path.join(root,'dist');
const pages=['index.html','privacidade.html','portfolio/bistro-aurora/index.html','portfolio/techstore-manager/index.html','portfolio/techzone/index.html'];
const fixture='https://wibeit-release-fixture.com';
const read=(p)=>fs.readFileSync(path.join(dist,p),'utf8');
const run=(script,url='',env='production',overrides={})=>spawnSync(process.execPath,[script],{cwd:root,env:{...process.env,WIBEIT_SITE_URL:url,VERCEL_ENV:env,WIBEIT_WHATSAPP:'',WIBEIT_EMAIL:'',WIBEIT_INSTAGRAM:'',WIBEIT_PUBLISH_PRICES:'false',...overrides},encoding:'utf8'});
const build=(url='',env='production',overrides={})=>run('scripts/build.mjs',url,env,{WIBEIT_EMAIL:env==='production'?'teste@example.com':'',...overrides});
const good=(url,env)=>{const result=build(url,env);assert.equal(result.status,0,result.stderr);};
after(()=>good('','development'));
test('Desenvolvimento sem domínio: noindex em todas as páginas e sitemap vazio',()=>{good('','development');for(const p of pages){assert.match(read(p),/noindex, follow/);assert.doesNotMatch(read(p),/rel="canonical"/);}assert.doesNotMatch(read('sitemap.xml'),/<loc>/);assert.doesNotMatch(read('robots.txt'),/^Sitemap:/m);});
test('Preview com domínio configurado permanece noindex',()=>{good(fixture,'preview');for(const p of pages)assert.match(read(p),/noindex, follow/);assert.doesNotMatch(read('sitemap.xml'),/<loc>/);});
test('Domínio inválido não é aceito',()=>{for(const url of ['http://wibeit-release-fixture.com','https://wibeit-release-fixture.com/x','https://a:b@wibeit-release-fixture.com','https://wibeit-release-fixture.com/?a=b','https://example.org','https://sub.example.net','https://127.0.0.1','https://wibeit.invalid','https://localhost.local'])assert.notEqual(build(url).status,0);});
test('Produção: cinco canônicas absolutas e sitemap consistente',()=>{good(fixture);const sitemap=read('sitemap.xml');for(const p of pages){const url=fixture+'/'+p.replace(/(^|\/)index\.html$/,'$1');const html=read(p);assert.ok(html.includes(`rel="canonical" href="${url}"`));assert.ok(html.includes(`property="og:url" content="${url}"`));assert.ok(sitemap.includes(`<loc>${url}</loc>`));assert.doesNotMatch(html,/noindex, follow/);}assert.equal([...sitemap.matchAll(/<loc>/g)].length,5);assert.match(read('robots.txt'),/Sitemap: https:\/\/wibeit-release-fixture\.com\/sitemap\.xml/);});
test('Metadados únicos e compartilhamento em todas as páginas',()=>{const titles=pages.map(p=>read(p).match(/<title>(.*?)<\/title>/)[1]);assert.equal(new Set(titles).size,5);for(const p of pages){const html=read(p);assert.match(html,/property="og:image" content="https:\/\/wibeit-release-fixture\.com\/assets\/social-wibeit\.jpg"/);assert.match(html,/summary_large_image/);assert.match(html,/pt_BR/);}assert.ok(fs.statSync(path.join(dist,'assets/social-wibeit.jpg')).size<150000);});
test('Schema.org: organização, site, página e 14 serviços confirmados',()=>{const graph=p=>JSON.parse(read(p).match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];const home=graph('index.html');assert.deepEqual(home.map(n=>n['@type']),['Organization','WebSite','WebPage']);assert.equal(home[0].hasOfferCatalog.itemListElement.length,14);for(const item of home[0].hasOfferCatalog.itemListElement){assert.equal(item.itemOffered['@type'],'Service');assert.ok(read('index.html').includes(`id="${item.itemOffered.url.split('#')[1]}"`));}for(const p of pages.filter(x=>x.startsWith('portfolio/')))assert.equal(graph(p).find(n=>n['@type']==='BreadcrumbList').itemListElement.length,3);});
test('Build não publica código de testes, docs ou arquivos de configuração',()=>{assert.deepEqual(fs.readdirSync(dist).sort(),['404.html','assets','css','index.html','js','portfolio','privacidade.html','robots.txt','sitemap.xml']);});
test('Política de segurança, cache revalidável e build Vercel',()=>{const conf=JSON.parse(fs.readFileSync(path.join(root,'vercel.json')));assert.equal(conf.outputDirectory,'dist');const headers=Object.fromEntries(conf.headers[0].headers.map(x=>[x.key,x.value]));assert.match(headers['Content-Security-Policy'],/frame-ancestors 'none'/);assert.match(headers['Content-Security-Policy'],/form-action 'none'/);assert.doesNotMatch(headers['Content-Security-Policy'],/unsafe-inline|unsafe-eval/);assert.equal(headers['X-Content-Type-Options'],'nosniff');assert.ok(conf.headers.every(rule=>rule.headers.every(h=>!h.value.includes('immutable'))));});
test('Orçamento de mídia: vídeo menor que 4 MB e poster responsivo',()=>{assert.ok(fs.statSync(path.join(dist,'assets/techzone-reel.mp4')).size<4_000_000);const html=read('portfolio/techzone/index.html');assert.match(html,/preload="none"/);assert.match(html,/kind="captions"/);assert.match(html,/srcset=/);assert.ok(fs.existsSync(path.join(dist,'assets/techzone-sons.vtt')));});


test('Release: preços sob consulta por padrão, valores propostos somente com opt-in',()=>{good(fixture);const initial=read('index.html');assert.equal([...initial.matchAll(/class="offer-consult"/g)].length,3);assert.doesNotMatch(initial,/<strong>R\$ (390|25|75)<\/strong>/);const enabled=build(fixture,'production',{WIBEIT_PUBLISH_PRICES:'true'});assert.equal(enabled.status,0,enabled.stderr);const html=read('index.html');for(const price of [390,25,75])assert.ok(html.includes(`<strong>R$ ${price}</strong>`));assert.doesNotMatch(html,/class="offer-consult"/);});
test('Release: contatos públicos configuráveis, sem alterar a fonte',()=>{const source=fs.readFileSync(path.join(root,'js/config.js'),'utf8');const r=build(fixture,'preview',{WIBEIT_WHATSAPP:'5511999990000',WIBEIT_EMAIL:'teste@example.com'});assert.equal(r.status,0,r.stderr);const c=read('js/config.js');assert.match(c,/5511999990000/);assert.match(c,/teste@example.com/);assert.equal(fs.readFileSync(path.join(root,'js/config.js'),'utf8'),source);assert.match(read('index.html'),/noindex, follow/);});
test('Release: configuração comercial inválida é rejeitada',()=>{for(const overrides of [{WIBEIT_WHATSAPP:'javascript:alert(1)'},{WIBEIT_EMAIL:'a@b'},{WIBEIT_PUBLISH_PRICES:'yes'}])assert.notEqual(build(fixture,'production',overrides).status,0);});
test('Release: pré-lançamento exige origem e pelo menos um canal',()=>{assert.notEqual(run('scripts/release-check.mjs').status,0);assert.notEqual(run('scripts/release-check.mjs',fixture).status,0);assert.equal(run('scripts/release-check.mjs',fixture,'production',{WIBEIT_EMAIL:'teste@example.com'}).status,0);assert.equal(run('scripts/release-check.mjs',fixture,'production',{WIBEIT_WHATSAPP:'5511999990000'}).status,0);});
test('Release: build Vercel protege produção indexável, preservando preview',()=>{assert.notEqual(run('scripts/vercel-build.mjs',fixture,'production').status,0);assert.equal(run('scripts/vercel-build.mjs',fixture,'preview').status,0);assert.match(read('index.html'),/noindex, follow/);assert.equal(run('scripts/vercel-build.mjs',fixture,'production',{WIBEIT_EMAIL:'teste@example.com'}).status,0);assert.doesNotMatch(read('index.html'),/noindex, follow/);});

test('Instagram: configuração pública, substituição por ambiente e rejeição de URL indevida',()=>{const r=build(fixture,'preview',{WIBEIT_INSTAGRAM:'https://www.instagram.com/nicolas_barsot1/'});assert.equal(r.status,0,r.stderr);assert.match(read('js/config.js'),/https:\/\/www\.instagram\.com\/nicolas_barsot1\//);for(const bad of ['javascript:alert(1)','https://instagram.com.evil.test/profile','https://www.instagram.com/name?x=1'])assert.notEqual(build(fixture,'preview',{WIBEIT_INSTAGRAM:bad}).status,0);});

test('V4.0.2: produção sem origem ou canal bloqueia ambos os comandos de build',()=>{
 for(const script of ['scripts/build.mjs','scripts/vercel-build.mjs']){
  const missingOrigin=run(script,'','production',{WIBEIT_EMAIL:'teste@example.com'});
  assert.notEqual(missingOrigin.status,0);assert.match(missingOrigin.stderr,/WIBEIT_SITE_URL/);
  const missingChannel=run(script,fixture,'production');
  assert.notEqual(missingChannel.status,0);assert.match(missingChannel.stderr,/canal oficial/);
 }
});
test('V4.0.2: Vercel sem contexto ou com contexto desconhecido falha de forma explícita',()=>{
 for(const env of ['','invalid']){
  const r=run('scripts/vercel-build.mjs',fixture,env);
  assert.notEqual(r.status,0);assert.match(r.stderr,/VERCEL_ENV/);
 }
});
test('V4.0.2: build local com origem continua não indexável sem ambiente explícito',()=>{
 good(fixture,'');for(const p of pages)assert.match(read(p),/noindex, follow/);
 assert.doesNotMatch(read('sitemap.xml'),/<loc>/);
});
test('V4.0.2: contatos estáticos respeitam configuração pública e não duplicam',()=>{
 const r=build(fixture,'preview',{WIBEIT_WHATSAPP:'5511999990000',WIBEIT_EMAIL:'teste@example.com',WIBEIT_INSTAGRAM:'https://www.instagram.com/wibeit_fixture/'});
 assert.equal(r.status,0,r.stderr);
 for(const p of pages){
  const html=read(p),foot=html.match(/<div data-contact-links>(.*?)<\/div>/s)[1];
  assert.match(foot,/https:\/\/wa.me\/5511999990000/);assert.match(foot,/mailto:teste@example.com/);assert.match(foot,/https:\/\/www.instagram.com\/wibeit_fixture\//);
  assert.equal([...foot.matchAll(/data-channel=/g)].length,3);
  assert.doesNotMatch(foot,/nicolasbarsoti14/);
 }
 const home=read('index.html'),direct=home.match(/<div id="direct-contact">(.*?)<\/div>/s)[1];
 assert.equal([...direct.matchAll(/data-channel=/g)].length,3);
 assert.match(home,/<form action="#contato" hidden id="quote-form" method="post">/);
 assert.match(home,/<noscript>/);
 good('','development');assert.match(read('index.html'),/<div hidden="" id="direct-contact"><\/div>/);assert.doesNotMatch(read('index.html'),/data-channel=/);
});
test('V4.0.2: nomenclatura alinhada aos 14 serviços, identificadores e valores legados preservados',()=>{
 good(fixture);
 const home=read('index.html');
 const expected=['DEV-01','DEV-02','DEV-03','DEV-04','DEV-05','DEV-06','CRE-01','CRE-02','CRE-03','INF-01','INF-02','INF-03','INF-04','INF-05'];
 assert.deepEqual([...home.matchAll(/data-service-code="([^"]+)"/g)].map(x=>x[1]),expected);
 for(const [old,label] of [['Edição de fotos','Edição de fotografias'],['Formatação','Formatação de computador'],['Manutenção','Diagnóstico e manutenção'],['Upgrades','Instalação de upgrades'],['Consultoria de compra','Consultoria de compra de hardware']]){
  assert.ok(home.includes('<h3>'+label+'</h3>'));
  assert.ok(home.includes(' — '+old+'">'+label+'</option>'));
  assert.ok(home.includes(' — '+old+'"'));
 }
 const services=JSON.parse(read('index.html').match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'][0].hasOfferCatalog.itemListElement;
 assert.equal(services.length,14);assert.ok(services.some(x=>x.itemOffered.name==='Diagnóstico e manutenção'));
 assert.doesNotMatch(home,/Somos dois sócios/);
});
test('V4.0.2: página 404 publicada separadamente, não indexável e ausente do sitemap',()=>{
 good(fixture);assert.match(read('404.html'),/noindex, follow/);assert.match(read('404.html'),/href="\/#contato"/);
 assert.doesNotMatch(read('sitemap.xml'),/404/);assert.doesNotMatch(read('404.html'),/rel="canonical"/);
});
test('V4.0.2: não publica arquivos privados ou insumos de documentação',()=>{
 good(fixture);for(const item of ['.env','.gitignore','package.json','README.md','docs','scripts','tests'])assert.equal(fs.existsSync(path.join(dist,item)),false);
});

test('V4.0.2: links internos usam diretórios e preservam serviço e fragmento',()=>{
 good(fixture);
 for(const file of pages)assert.doesNotMatch(read(file),/href="[^"]*index\.html/);
 const home=read('index.html');
 for(const file of pages.slice(2)){
  assert.ok(home.includes('href="'+file.replace('index.html','')+'"'));
  const urls=[...read(file).matchAll(/href="(\.\.\/\.\.\/\?servico=[^"]+#contato)"/g)];
  assert.ok(urls.length>0);
  for(const [,url] of urls){
   const target=new URL(url,fixture+'/'+file);
   assert.equal(target.pathname,'/');
   assert.ok(home.includes('value="'+target.searchParams.get('servico')+'"'));
  }
 }
});
