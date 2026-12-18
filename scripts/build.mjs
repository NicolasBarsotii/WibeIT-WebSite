import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseOrigin,readCommercial,publicConfig,assertLaunch} from './release-config.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root,'dist');
const {pages,services}=JSON.parse(await fs.readFile(path.join(root,'scripts/seo-data.json'),'utf8'));
const origin=parseOrigin(process.env.WIBEIT_SITE_URL);
const commercial=await readCommercial(root);
const indexable=process.env.VERCEL_ENV==='production';
if(indexable) assertLaunch(origin,commercial);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const canonical=file=>'/'+file.replace(/(^|\/)index\.html$/,'$1');
const json=o=>JSON.stringify(o).replaceAll('<','\\u003c');
await fs.rm(out,{recursive:true,force:true});await fs.mkdir(out,{recursive:true});
for(const dir of ['assets','css','js'])await fs.cp(path.join(root,dir),path.join(out,dir),{recursive:true});
await fs.writeFile(path.join(out,'js/config.js'),'window.WIBEIT_CONFIG = '+JSON.stringify(publicConfig(commercial))+';\n');
function contactMarkup(html){
 const wa=commercial.whatsapp?'https://wa.me/'+commercial.whatsapp+'?text='+encodeURIComponent('Olá, WibeIT! Gostaria de conversar sobre um projeto.'):'';
 const email=commercial.email?'mailto:'+encodeURIComponent(commercial.email.split('@')[0])+'@'+commercial.email.split('@')[1]:'';
 const channels=[['WhatsApp','Conversar pelo WhatsApp ↗',wa,'whatsapp_open'],['E-mail','Enviar e-mail ↗',email,'email_open'],['Instagram','Conhecer no Instagram ↗',commercial.instagram,'instagram_open']];
 const links=direct=>channels.filter(([, , href])=>href).map(([label,action,href,kind])=>`<a${direct?' class="btn secondary-btn"':''} data-channel="${kind}" href="${esc(href)}"${kind==='email_open'?'':' target="_blank" rel="noopener noreferrer"'}>${direct?action:label}</a>`).join('');
 for(const [selector,direct] of [['<div data-contact-links hidden></div>',false],['<div hidden="" id="direct-contact"></div>',true]]){
  if(html.includes(selector)){
   const list=links(direct);
   if(list)html=html.replace(selector,direct?`<div id="direct-contact">${list}</div>`:`<div data-contact-links>${list}</div>`);
  }
 }
 return html;
}
function commercialHtml(html){
 const blocks={OFFER_INTRO:commercial.publishPrices?'Ofertas de entrada para escopos básicos. O valor final depende da proposta.':null,FAQ_PRICE:commercial.publishPrices?'As ofertas de entrada têm valores de referência. O investimento final depende dos requisitos.':null,PRICE_landing:commercial.publishPrices?'<small>A partir de</small><strong>R$ 390</strong>':null,PRICE_creative:commercial.publishPrices?'<small>A partir de</small><strong>R$ 25</strong>':null,PRICE_format:commercial.publishPrices?'<small>A partir de</small><strong>R$ 75</strong>':null};
 for(const [key,value] of Object.entries(blocks)){
  const re=new RegExp('<!--WIBEIT_'+key+'_START-->([\\s\\S]*?)<!--WIBEIT_'+key+'_END-->');
  if(!re.test(html))throw new Error('Marcador comercial ausente: '+key);
  html=html.replace(re,(_,previous)=>value??previous);
 }
 return html;
}
for(const [file,info] of Object.entries(pages)){
 let html=await fs.readFile(path.join(root,file),'utf8');
 if(file==='index.html')html=commercialHtml(html);
 html=contactMarkup(html);
 // Use directory links in dist. Keep source paths usable when opened directly.
 html=html.replace(/href="((?:[.a-z0-9-]+\/)*?)index\.html([?#][^"]*)?"/gi,
  (_,dir,suffix='')=>'href="'+(dir||'./')+suffix+'"');
 if(html.split('<!--WIBEIT_SEO_BUILD-->').length!==2 ||
    html.split('<meta content="noindex, follow" name="robots"/>').length!==2){
  throw new Error('Revise os marcadores de SEO em '+file);
 }
 let tags='';
 if(indexable){
  const url=origin+canonical(file), logo=origin+'/assets/logo.webp', share=origin+'/assets/social-wibeit.jpg';
  const org={'@type':'Organization','@id':origin+'/#organization',name:'WibeIT',url:origin+'/',logo,description:pages['index.html'].description};
  const site={'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'WibeIT',inLanguage:'pt-BR',publisher:{'@id':org['@id']}};
  const webpage={'@type':'WebPage','@id':url+'#webpage',url,name:info.title,description:info.description,inLanguage:'pt-BR',isPartOf:{'@id':site['@id']},publisher:{'@id':org['@id']}};
  const graph=[org,site,webpage];
  if(file==='index.html'){
   org.hasOfferCatalog={'@type':'OfferCatalog',name:'Serviços WibeIT',itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s.name,description:s.description,url:origin+'/#'+s.fragment,provider:{'@id':org['@id']}}}))};
  }else if(file.startsWith('portfolio/')){
   graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:origin+'/'},{'@type':'ListItem',position:2,name:'Portfólio',item:origin+'/#portfolio'},{'@type':'ListItem',position:3,name:info.name,item:url}]});
   webpage.breadcrumb={'@id':url+'#breadcrumb'};
  }
  tags=[`<link rel="canonical" href="${esc(url)}">`,`<meta property="og:url" content="${esc(url)}">`,`<meta property="og:image" content="${esc(share)}">`,`<meta property="og:image:width" content="1200">`,`<meta property="og:image:height" content="630">`,`<meta property="og:image:alt" content="WibeIT — Tecnologia para ir além">`,`<meta name="twitter:image" content="${esc(share)}">`,`<meta name="twitter:image:alt" content="WibeIT — Tecnologia para ir além">`,`<script type="application/ld+json">${json({'@context':'https://schema.org','@graph':graph})}</script>`].join('\n');
  html=html.replace('<meta content="noindex, follow" name="robots"/>','<meta name="robots" content="index, follow">');
  if(html.includes('noindex, follow'))throw new Error('Falha ao habilitar indexação '+file);
 }
 html=html.replace('<!--WIBEIT_SEO_BUILD-->',tags);
 const target=path.join(out,file);await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,html);
}
await fs.copyFile(path.join(root,'404.html'),path.join(out,'404.html'));
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+(indexable?Object.keys(pages).map(p=>`  <url><loc>${esc(origin+canonical(p))}</loc></url>`).join('\n')+'\n':'')+'</urlset>\n';
await fs.writeFile(path.join(out,'sitemap.xml'),sitemap);
await fs.writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\n'+(indexable?`Sitemap: ${origin}/sitemap.xml\n`: '# Prévia: páginas com meta noindex; não anunciar sitemap vazio.\n'));
console.log(indexable?`SEO de produção: ${origin} (${Object.keys(pages).length} URLs)`:'Prévia não indexável: apenas VERCEL_ENV=production com origem válida habilita SEO.');
console.log('Build estático concluído em dist/.');
