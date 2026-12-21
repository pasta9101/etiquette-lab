import {createServer} from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
const source=await readFile('dist/server/index.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const sqlite=new DatabaseSync(':memory:');
sqlite.exec('PRAGMA foreign_keys=ON');
for(const file of (await readdir('drizzle')).filter(file=>file.endsWith('.sql')).sort())sqlite.exec(await readFile('drizzle/'+file,'utf8'));
const publicRoot=resolve('public');
const ASSETS={async fetch(request){
 const path=resolve(publicRoot,'.'+decodeURIComponent(new URL(request.url).pathname));
 if(!path.startsWith(publicRoot+sep))return new Response('Not found',{status:404});
 try{
  const bytes=await readFile(path);
  const type={'.js':'application/javascript; charset=utf-8','.jpg':'image/jpeg','.svg':'image/svg+xml'}[extname(path)]||'application/octet-stream';
  return new Response(request.method==='HEAD'?null:bytes,{headers:{'Content-Type':type}});
 }catch{return new Response('Not found',{status:404});}
}};
const DB={prepare(sql){let args=[];const st=sqlite.prepare(sql);return {bind(...a){args=a;return this},async run(){return st.run(...args)},async all(){return {results:st.all(...args)}},async first(){return st.get(...args)||null}}}};
createServer(async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const init={method:req.method,headers:req.headers};if(chunks.length)init.body=Buffer.concat(chunks);const response=await worker.fetch(new Request('http://127.0.0.1:4173'+req.url,init),{DB,ASSETS});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch(e){res.writeHead(500);res.end('Preview error')}}).listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173 (local test data only)'));
