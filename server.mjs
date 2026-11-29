import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const types = {'html':'text/html; charset=utf-8','css':'text/css; charset=utf-8','js':'text/javascript; charset=utf-8','webmanifest':'application/manifest+json','png':'image/png'};
const port = Number(process.env.TUTOR_PORT || 4173);
createServer(async (req,res)=>{
  const path = new URL(req.url,'http://localhost').pathname;
  const name = path==='/'?'index.html':path.slice(1);
  const type = types[name.split('.').at(-1)];
  if (!type || !/^[a-z0-9.-]+$/i.test(name)) {
    res.writeHead(404).end('Arquivo indisponível');
    return;
  }
  try {
    const body=await readFile(new URL('./dist/'+name,import.meta.url));
    res.writeHead(200,{'Content-Type':type,'X-Content-Type-Options':'nosniff'}).end(body);
  } catch {
    res.writeHead(404).end('Arquivo indisponível');
  }
}).listen(port,'127.0.0.1',()=>console.log(`http://localhost:${port}`));
