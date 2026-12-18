'use strict';
(() => {
  const q = s => document.querySelector(s);
  const cfg = window.WIBEIT_CONFIG || {};
  const phone = typeof cfg.whatsapp === 'string' && /^[1-9]\d{9,14}$/.test(cfg.whatsapp) ? cfg.whatsapp : '';
  const address = typeof cfg.email === 'string' && /^[a-z0-9.!#$%&'*+/=_-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(cfg.email) ? cfg.email : '';
  const instagram = typeof cfg.instagram === 'string' && /^https:\/\/(?:www\.)?instagram\.com\/[a-zA-Z0-9._]{1,30}\/?$/.test(cfg.instagram) ? cfg.instagram : '';
  const form = q('#quote-form');
  const mailRecipient = address ? encodeURIComponent(address.split('@')[0])+'@'+address.split('@')[1] : ''; 
  const validEvents = new Set(['quote_cta_click','quote_prepared','whatsapp_open','email_open','instagram_open','quote_copy','quote_download']);
  const sources = new Set(['hero','catalog','pricing','portfolio','navigation','floating','faq','commercial','form','direct','footer','other']);
  let optedIn = false;
  const preference = q('#conversion-consent');
  const preferenceWrap = q('#conversion-preferences');
  if (cfg.analyticsEnabled === true && preference && preferenceWrap) {
    preferenceWrap.hidden = false;
    preference.checked = false;
    preference.addEventListener('change', () => { optedIn = preference.checked; });
  }
  // No free text, contact details, URLs, campaign parameters, persistent IDs or timestamps.
  function track(event, source='other') {
    if (!optedIn || cfg.analyticsEnabled !== true || !validEvents.has(event)) return;
    try {
      window.dataLayer = window.dataLayer || [];
      if (typeof window.dataLayer.push === 'function') window.dataLayer.push({event: 'wibeit_' + event, source: sources.has(source) ? source : 'other'});
    } catch { /* Optional analytics must never interrupt the commercial flow. */ }
  }
  function waUrl(text) { return `https://wa.me/${phone}${text ? '?text='+encodeURIComponent(text) : ''}`; }
  const floating = q('#floating-contact');
  if (floating && phone) {
    floating.href = waUrl('Olá, WibeIT! Gostaria de conhecer as soluções da empresa.');
    floating.target = '_blank'; floating.rel = 'noopener noreferrer';
    floating.querySelector('[data-float-label]').textContent = 'WhatsApp';
    floating.setAttribute('aria-label','Conversar com a WibeIT pelo WhatsApp (abre nova aba)');
  }
  floating?.addEventListener('click', () => track(phone ? 'whatsapp_open' : 'quote_cta_click','floating'));
  document.querySelectorAll('a[href*="#contato"]').forEach(a => {
    if (a === floating) return;
    a.addEventListener('click', () => track('quote_cta_click', a.closest('#servicos') ? 'catalog' : a.closest('#precos') ? 'pricing' : a.closest('#portfolio,.case') || a.href.includes('?servico=') ? 'portfolio' : a.closest('.hero') ? 'hero' : a.closest('#faq') ? 'faq' : a.closest('#vamos-conversar') ? 'commercial' : a.closest('header') ? 'navigation' : a.closest('footer') ? 'footer' : 'other'));
  });
  const footer = q('footer [data-contact-links]');
  if (footer) {
    footer.replaceChildren();
    const channels = [
      ['WhatsApp', phone ? waUrl('Olá, WibeIT! Gostaria de conversar sobre um projeto.') : '', 'whatsapp_open'],
      ['E-mail', address ? `mailto:${mailRecipient}` : '', 'email_open'],
      ['Instagram', instagram, 'instagram_open']
    ];
    for (const [label, href, kind] of channels) {
      if (!href) continue;
      const a = document.createElement('a'); a.textContent = label; a.href = href;
      if (kind !== 'email_open') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.addEventListener('click', () => track(kind, 'footer')); footer.append(a);
    }
    footer.hidden = !footer.querySelector('a');
  }
  if (!form) return;
  const status=q('#form-status'), result=q('#quote-result'), preview=q('#quote-preview'), wa=q('#send-wa'), email=q('#send-email'), direct=q('#direct-contact');
  const hint=q('#project-hint'), badge=q('#quote-division');
  // Avoid covering input fields on narrow screens; contact channels remain in the section.
  if (floating && 'IntersectionObserver' in window) {
    let inForm = false;
    const updateFloating = () => { floating.classList.toggle('over-form', inForm && document.activeElement !== floating); };
    new IntersectionObserver(([entry]) => { inForm = entry.isIntersecting; updateFloating(); }).observe(form);
    floating.addEventListener('blur', updateFloating);
  }
  const hints = {
    'Landing pages':'Qual é a oferta, o público e a ação que o visitante deve realizar?',
    'Sites institucionais':'Quais páginas, informações e canais de contato o site precisa ter?',
    'Sistemas personalizados':'Quais processos, usuários, dados e integrações o sistema precisa atender?',
    'Aplicativos móveis nativos':'Android, iOS ou ambos? Quais funções o aplicativo precisa oferecer?',
    'Automação com inteligência artificial':'Que tarefa é repetitiva? Quais ferramentas, entradas e resultados estão envolvidos?',
    'Desenvolvimento de chatbots':'Qual canal, quais perguntas e quando o atendimento deve passar para uma pessoa?',
    'Banners e artes digitais':'Qual formato, quantidade de peças, público e objetivo da comunicação?',
    'Edição de fotos':'Qual quantidade, tipo de tratamento e formato de entrega?',
    'Edição de vídeos':'Qual duração, formato, materiais disponíveis e finalidade do vídeo?',
    'Formatação':'Qual equipamento, sistema operacional e necessidade de preservar arquivos?',
    'Manutenção':'Qual equipamento, sintomas e quando o problema começou?',
    'Montagem de computadores':'Qual o uso, orçamento e se já possui componentes?',
    'Upgrades':'Qual a configuração atual e o desempenho desejado?',
    'Consultoria de compra':'Qual o uso pretendido, orçamento e equipamentos que está considerando?'
  };
  function refreshHint() {
    const service = form.elements.servico.value;
    const parts = service.split(' — ');
    badge.textContent = parts.length>1 ? 'WibeIT '+parts[0] : 'Orientação personalizada';
    hint.textContent = hints[parts[1]] || 'Descreva sua necessidade, objetivo e o que espera da solução.';
  }
  function invalidate() {result.hidden=true;preview.value='';wa.removeAttribute('href');email.removeAttribute('href');wa.hidden=true;email.hidden=true;status.textContent='';}
  function link(text,href,kind) {
    const a=document.createElement('a');a.className='btn secondary-btn';a.textContent=text;a.href=href;
    if(kind==='whatsapp_open'||kind==='instagram_open'){a.target='_blank';a.rel='noopener noreferrer';}
    a.addEventListener('click',()=>track(kind,'direct'));direct.append(a);direct.hidden=false;
  }
  direct.replaceChildren();direct.hidden=true;
  if(phone) link('Conversar pelo WhatsApp ↗',waUrl('Olá, WibeIT! Gostaria de conversar sobre um projeto.'),'whatsapp_open');
  if(address) link('Enviar e-mail ↗',`mailto:${mailRecipient}`,'email_open');
  if(instagram) link('Conhecer no Instagram ↗',instagram,'instagram_open');
  q('#contact-channel-note').textContent = phone || address ? 'Escolha um canal direto ou prepare um briefing para agilizar a conversa.' : 'Você pode preparar e salvar seu briefing. Os canais de envio ainda serão configurados pela WibeIT.';
  document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{
    if([...form.elements.servico.options].some(o=>o.value===a.dataset.service)) form.elements.servico.value=a.dataset.service;
    invalidate();refreshHint();status.textContent='Serviço selecionado. Complete os dados abaixo.';
  }));
  form.addEventListener('input',()=>{invalidate();refreshHint();});
  form.addEventListener('change',()=>{invalidate();refreshHint();});
  refreshHint();
  form.addEventListener('submit', e=>{
    e.preventDefault();invalidate();if(!form.reportValidity())return;
    const d=new FormData(form), get=k=>String(d.get(k)||'').trim();
    const name=get('nome'), message=get('mensagem'), service=get('servico'), mobile=get('telefone');
    if(!name||message.length<10){status.textContent='Informe um nome e uma descrição com pelo menos 10 caracteres.';return;}
    if(![...form.elements.servico.options].some(o=>o.value && o.value===service)){status.textContent='Selecione um serviço válido.';return;}
    if(mobile && (!/^\+?[\d\s().-]+$/.test(mobile)||!/^\d{10,15}$/.test(mobile.replace(/\D/g,'')))){status.textContent='Informe um telefone válido, com DDD, ou deixe o campo em branco.';form.elements.telefone.focus();return;}
    const selected=form.elements.servico.selectedOptions[0];
    const displayService=service==='Outro'?'Outro / Preciso de orientação':service.split(' — ')[0]+' — '+selected.textContent.trim();
    const optional=[['Empresa','empresa'],['Telefone','telefone'],['Estágio do projeto','estagio'],['Prazo desejado','prazo'],['Investimento estimado','investimento']].filter(([,k])=>get(k)).map(([label,k])=>`${label}: ${get(k)}`);
    const text=['Olá, WibeIT! Gostaria de solicitar um orçamento.','',`Nome: ${name}`,`E-mail: ${get('email')}`,`Serviço: ${displayService}`,...optional,'','Projeto:',message].join('\n');
    preview.value=text;result.hidden=false;wa.hidden=!phone;email.hidden=!address;
    if(phone)wa.href=waUrl(text);
    if(address)email.href=`mailto:${mailRecipient}?subject=${encodeURIComponent('Orçamento WibeIT - '+displayService)}&body=${encodeURIComponent(text)}`;
    status.textContent=phone||address?'Solicitação preparada. Escolha um canal e confirme o envio no aplicativo. Nenhum dado foi enviado ainda.':'Solicitação preparada. Os canais oficiais ainda não estão configurados; copie ou salve a mensagem. Nenhum dado foi enviado.';
    track('quote_prepared','form');preview.focus();
  });
  wa.addEventListener('click',()=>{if(!wa.hidden&&wa.hasAttribute('href'))track('whatsapp_open','form');});
  email.addEventListener('click',()=>{if(!email.hidden&&email.hasAttribute('href'))track('email_open','form');});
  q('#copy-quote').addEventListener('click',async()=>{if(result.hidden)return;try{await navigator.clipboard.writeText(preview.value);status.textContent='Mensagem copiada.';track('quote_copy','form');}catch{preview.focus();preview.select();status.textContent='Selecione e copie a mensagem manualmente (Ctrl+C).';}});
  q('#save-quote').addEventListener('click',()=>{if(result.hidden)return;const url=URL.createObjectURL(new Blob([preview.value],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='solicitacao-wibeit.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Arquivo preparado para download.';track('quote_download','form');});
  form.querySelector('button[type=submit]').disabled=false;
  form.hidden=false;
})();
