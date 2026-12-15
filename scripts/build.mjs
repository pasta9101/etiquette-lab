import {mkdir,writeFile,readFile} from 'node:fs/promises';
await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
let source=await readFile('worker/index.js','utf8');
const content=await readFile('content-en.mjs','utf8');
source=source.replace("import { polls } from '../content-en.mjs';",content.replace('export const polls','const polls'));
const guides=await readFile('guides.mjs','utf8');
source=source.replace("import { guides } from '../guides.mjs';",guides.replace('export const guides','const guides'));
await writeFile('dist/server/index.js',source);
try{await writeFile('dist/.openai/hosting.json',await readFile('.openai/hosting.json'));}catch(error){if(error.code!=='ENOENT')throw error;}
console.log('Built self-contained Worker');
