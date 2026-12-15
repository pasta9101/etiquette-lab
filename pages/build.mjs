import {readFile,mkdir,writeFile,cp} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));
let source=await readFile(resolve(here,'../worker/index.js'),'utf8');
for(const [binding,file] of [['polls','content-en.mjs'],['guides','guides.mjs']]){
 const content=await readFile(resolve(here,'..',file),'utf8');
 const marker=`import { ${binding} } from '../${file}';`;
 if(!source.includes(marker))throw Error('Missing expected import: '+file);
 source=source.replace(marker,content.replace(`export const ${binding}`,`const ${binding}`));
}
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const homepage=await worker.fetch(new Request('https://etiquettea.com/'),{});
if(homepage.status!==200)throw Error('Homepage render check failed');
const html=await homepage.text();
if(!html.includes('Etiquettea')||!html.includes('/poll/left-lane')||!html.includes('/images/highway-night-photo.jpg'))throw Error('Homepage content check failed');
const output=resolve(here,'dist');await mkdir(output,{recursive:true});
await writeFile(resolve(output,'_worker.js'),source);
await writeFile(resolve(output,'index.html'),html);
await writeFile(resolve(output,'_routes.json'),JSON.stringify({version:1,include:['/*'],exclude:[]}));
await cp(resolve(here,'../public'),output,{recursive:true});
console.log('Pages build ready: shared Etiquettea source, all routes handled by the Worker.');
