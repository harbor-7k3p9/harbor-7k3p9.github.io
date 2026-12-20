import {connect} from 'cloudflare:sockets';
export default{async fetch(req){if(req.headers.get('Upgrade')!=='websocket')return new Response('ok');
const [client,ws]=Object.values(new WebSocketPair());ws.accept();
let w=null,first=true;
const handle=async d=>{let i=17;const al=d[i];i+=1+al;i++;const port=(d[i]<<8)|d[i+1];i+=2;const at=d[i];i++;let host='';
if(at===1){host=d.slice(i,i+4).join('.');i+=4}else if(at===2){const l=d[i];i++;host=new TextDecoder().decode(d.slice(i,i+l));i+=l}else{host=Array.from({length:8},(_,k)=>((d[i+2*k]<<8)|d[i+2*k+1]).toString(16)).join(':');i+=16}
const sock=connect({hostname:host,port});w=sock.writable.getWriter();ws.send(new Uint8Array([d[0],0]));
if(d.length>i)await w.write(d.slice(i));
sock.readable.pipeTo(new WritableStream({write(c){try{ws.send(c)}catch{}}})).catch(()=>{})};
const ed=req.headers.get('sec-websocket-protocol');
if(ed){try{const b=Uint8Array.from(atob(ed.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));first=false;await handle(b)}catch{}}
ws.addEventListener('message',async e=>{const d=new Uint8Array(e.data);if(first){first=false;try{await handle(d)}catch{try{ws.close()}catch{}}}else if(w){try{await w.write(d)}catch{}}});
return new Response(null,{status:101,webSocket:client})}}
