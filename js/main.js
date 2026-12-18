'use strict';
const $=s=>document.querySelector(s),menu=$('.menu'),nav=$('#navlinks');
if(menu&&nav) menu.closest('.nav')?.classList.add('nav-ready');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu.focus();}});
matchMedia('(min-width:851px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
const filters=[...document.querySelectorAll('[data-filter]')];
const search=$('#catalog-search'),reset=$('#catalog-reset'),catalogStatus=$('#catalog-status'),empty=$('#catalog-empty');
const normalizeCatalog=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
let activeDivision='all';
function applyCatalog(){const terms=normalizeCatalog(search?.value||'').split(/\s+/).filter(Boolean);let count=0;document.querySelectorAll('[data-division]').forEach(section=>{let visible=0;section.querySelectorAll('[data-catalog-card]').forEach(card=>{const haystack=normalizeCatalog(card.textContent+' '+card.dataset.keywords);const show=(activeDivision==='all'||section.dataset.division===activeDivision)&&terms.every(term=>haystack.includes(term));card.hidden=!show;if(show)visible++;});section.hidden=visible===0;count+=visible;const label=section.querySelector('.division-count');if(label)label.textContent=visible+' '+(visible===1?'solução':'soluções');});filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===activeDivision)));if(catalogStatus)catalogStatus.textContent=count+' '+(count===1?'solução encontrada':'soluções encontradas');if(empty)empty.hidden=count!==0;}
if(search){$('#catalog-tools').hidden=false;document.querySelector('.catalog-filters').hidden=false;search.addEventListener('input',applyCatalog);reset.addEventListener('click',()=>{activeDivision='all';search.value='';applyCatalog();search.focus()});filters.forEach(b=>b.addEventListener('click',()=>{activeDivision=b.dataset.filter;applyCatalog()}));applyCatalog();}
