import fs from 'node:fs/promises';
import vm from 'node:vm';
import {isIP} from 'node:net';
import path from 'node:path';

export function parseOrigin(value='') {
 const input=String(value).trim(); if(!input)return '';
 let u;try{u=new URL(input)}catch{throw new Error('WIBEIT_SITE_URL inválida. Informe uma origem HTTPS pública.');}
 const host=u.hostname;
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.port||isIP(host)||!host.includes('.')||!host.split('.').every(label=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))||/\.(test|invalid|localhost|local|example)$/.test(host)||/(^|\.)example\.(com|org|net)$/.test(host))throw new Error('WIBEIT_SITE_URL deve ser uma origem HTTPS pública, sem caminho, porta, parâmetros ou domínio reservado.');
 return u.origin;
}
export const validPhone=v=>typeof v==='string'&&/^[1-9]\d{9,14}$/.test(v);
export const validEmail=v=>typeof v==='string'&&/^[a-z0-9.!#$%&'*+/=_-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v);
export async function readCommercial(root,env=process.env){
 const box={window:{}};
 vm.runInNewContext(await fs.readFile(path.join(root,'js/config.js'),'utf8'),box,{timeout:1000});
 const source=box.window.WIBEIT_CONFIG||{};
 const whatsapp=String(env.WIBEIT_WHATSAPP??source.whatsapp??'').trim();
 const email=String(env.WIBEIT_EMAIL??source.email??'').trim();
 if(whatsapp&&!validPhone(whatsapp))throw new Error('WhatsApp inválido: use 10 a 15 dígitos, incluindo código do país.');
 if(email&&!validEmail(email))throw new Error('E-mail comercial inválido.');
 const instagram=String(env.WIBEIT_INSTAGRAM??source.instagram??'').trim();
 if(instagram&&!/^https:\/\/(?:www\.)?instagram\.com\/[a-zA-Z0-9._]{1,30}\/?$/.test(instagram))throw new Error('Instagram inválido: informe a URL HTTPS do perfil.');
 const flag=env.WIBEIT_PUBLISH_PRICES??'false';
 if(!['true','false'].includes(flag))throw new Error('WIBEIT_PUBLISH_PRICES deve ser true ou false.');
 return {whatsapp,email,instagram,analyticsEnabled:source.analyticsEnabled===true,publishPrices:flag==='true'};
}
export function assertLaunch(origin,commercial){
 const missing=[];
 if(!origin)missing.push('Defina WIBEIT_SITE_URL com o endereço oficial.');
 if(!commercial.whatsapp&&!commercial.email)missing.push('Configure pelo menos um canal oficial de atendimento (WhatsApp ou e-mail).');
 if(missing.length)throw new Error('Lançamento bloqueado:\n- '+missing.join('\n- '));
}
export const publicConfig=({whatsapp,email,instagram,analyticsEnabled})=>({whatsapp,email,instagram,analyticsEnabled});
