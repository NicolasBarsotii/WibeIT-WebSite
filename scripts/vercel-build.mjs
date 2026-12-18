// A Vercel deve informar o ambiente. Não permita que produção caia silenciosamente em preview.
const env=process.env.VERCEL_ENV;
if(!['production','preview','development'].includes(env)){
 console.error('Build Vercel bloqueado: VERCEL_ENV ausente ou inválido. Ative Automatically expose System Environment Variables nas configurações do projeto.');
 process.exitCode=1;
}else{
 await import('./build.mjs');
}
