import {fileURLToPath} from 'node:url';
import {parseOrigin,readCommercial,assertLaunch} from './release-config.mjs';
try {
 const origin=parseOrigin(process.env.WIBEIT_SITE_URL);
 const commercial=await readCommercial(fileURLToPath(new URL('../',import.meta.url)));
 assertLaunch(origin,commercial);
 console.log('Configuração mínima de lançamento válida. Confirme a titularidade do domínio, o recebimento real, o catálogo, os escopos, a privacidade e a homologação no navegador.');
 console.log(commercial.publishPrices?'Preços habilitados: confirme os valores antes da publicação.':'Preços públicos: sob consulta.');
} catch(e){console.error(e.message);process.exitCode=1;}
