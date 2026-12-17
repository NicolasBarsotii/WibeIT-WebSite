// Prévia sem domínio continua disponível. Produção indexável exige canal oficial.
import {fileURLToPath} from 'node:url';
import {parseOrigin,readCommercial,assertLaunch} from './release-config.mjs';
const origin=parseOrigin(process.env.WIBEIT_SITE_URL);
if(process.env.VERCEL_ENV==='production' && origin){
 assertLaunch(origin,await readCommercial(fileURLToPath(new URL('../',import.meta.url))));
}
await import('./build.mjs');
