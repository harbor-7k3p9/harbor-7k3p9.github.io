import {connect} from 'cloudflare:sockets';
const UUID='c9d8f744-7f39-49c3-b49a-9d8bb65c12ee';
export default{async fetch(req){if(req.headers.get('Upgrade')!=='websocket')return new Response('ok');
const [client,ws]=Object.values(new WebSocketPair());ws.accept();
ws.addEventListener('message',async e=>{try{
const d=new Uint8Array(e.data);let i=17;const al=d[i];i+=1+al;const cmd=d[i];i++;const port=(d[i]<<8)|d[i+1];i+=2;const at=d[i];i++;let host='';
if(at===1){host=d.slice(i,i+4).join('.');i+=4}else if(at===2){const l=d[i];i++;host=new TextDecoder().decode(d.slice(i,i+l));i+=l}else{host='['+Array.from({length:8},(_,k)=>((d[i+2*k]<<8)|d[i+2*k+1]).toString(16)).join(':')+']';i+=16}
const sock=connect({hostname:host,port});const w=sock.writable.getWriter();
ws.send(new Uint8Array([d[0],0]));
if(d.length>i)await w.write(d.slice(i));
sock.readable.pipeTo(new WritableStream({write(c){ws.send(c)}})).catch(()=>{});
ws.addEventListener('message',async e2=>{try{await w.write(new Uint8Array(e2.data))}catch{}});
}catch{try{ws.close()}catch{}}},{once:true});
return new Response(null,{status:101,webSocket:client})}}
