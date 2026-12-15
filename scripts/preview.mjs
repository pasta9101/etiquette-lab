import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
const source=await readFile('dist/server/index.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const sqlite=new DatabaseSync(':memory:');sqlite.exec(await readFile('drizzle/0000_votes.sql','utf8'));
const DB={prepare(sql){let args=[];const st=sqlite.prepare(sql);return {bind(...a){args=a;return this},async run(){return st.run(...args)},async all(){return {results:st.all(...args)}},async first(){return st.get(...args)||null}}}};
createServer(async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const init={method:req.method,headers:req.headers};if(chunks.length)init.body=Buffer.concat(chunks);const response=await worker.fetch(new Request('http://localhost:4173'+req.url,init),{DB});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch(e){res.writeHead(500);res.end('Preview error')}}).listen(4173,'127.0.0.1',()=>console.log('Local: http://localhost:4173 (local test data only)'));
