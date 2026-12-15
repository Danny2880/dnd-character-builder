import {getStore} from '@netlify/blobs';
import {randomBytes,createHmac,timingSafeEqual} from 'node:crypto';
import {newState,apply,view} from '../lib/engine.mjs';
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const equal=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)};
const validRoom=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
export default async function handler(req){
 const pin=process.env.DM_PIN;if(!pin)return json({error:'Configura DM_PIN en las variables de entorno de Netlify y vuelve a desplegar.'},503);
 try{
 const store=getStore({name:'forja-aventura-v1',consistency:'strong'});
 const key=room=>'room-'+room;
 const sign=(room,secret)=>createHmac('sha256',secret).update(room+'|dm').digest('hex');
  if(req.method==='POST'){
   const raw=await req.text();if(raw.length>14000)return json({error:'Solicitud demasiado grande.'},413);
   let p;try{p=JSON.parse(raw)}catch{return json({error:'JSON inválido.'},400)}
   if(p.op==='create'||p.op==='login'){
    if(!equal(p.pin??'',pin)){await new Promise(r=>setTimeout(r,900));return json({error:'PIN del DM incorrecto.'},401)}
    if(p.op==='create'){
     let room=randomBytes(16).toString('hex'),secret=randomBytes(32).toString('hex'),state=newState();
     let result=await store.setJSON(key(room),{secret,state},{onlyIfNew:true});if(!result.modified)return json({error:'Intenta crear la mesa otra vez.'},409);
     return json({room,token:sign(room,secret),state:view(state,true)});
    }
    if(!validRoom(p.room))return json({error:'Código de mesa inválido.'},400);
    let row=await store.get(key(p.room),{type:'json'});if(!row)return json({error:'No existe esa mesa.'},404);
    return json({room:p.room,token:sign(p.room,row.secret),state:view(row.state,true)});
   }
   if(!validRoom(p.room)||!p.action)return json({error:'Solicitud inválida.'},400);
   let row=await store.getWithMetadata(key(p.room),{type:'json'});if(!row?.data)return json({error:'Mesa no encontrada.'},404);
   let {secret}=row.data,state=structuredClone(row.data.state),dm=equal(req.headers.get('authorization')||'','Bearer '+sign(p.room,secret));
   if(req.headers.has('authorization')&&!dm)return json({error:'Sesión del DM inválida.'},401);
   if(p.rev!==state.rev)return json({error:'La mesa cambió. Revisa el estado y vuelve a intentarlo.',state:view(state,dm)},409);
   try{if(p.action.type==='reset'){if(!dm)throw Error('Solo el DM puede reiniciar.');let fresh=newState();fresh.rev=state.rev+1;state=fresh}else apply(state,p.action,dm?'dm':'player')}catch(e){return json({error:e.message,state:view(row.data.state,dm)},400)}
   const write=await store.setJSON(key(p.room),{secret,state},{onlyIfMatch:row.etag});if(!write.modified)return json({error:'Otra acción llegó antes. Actualiza e inténtalo de nuevo.'},409);
   return json({state:view(state,dm)});
  }
  if(req.method==='GET'){
   const url=new URL(req.url),room=url.searchParams.get('room');if(!validRoom(room))return json({error:'Código de mesa inválido.'},400);
   const row=await store.get(key(room),{type:'json'});if(!row)return json({error:'Mesa no encontrada.'},404);
   const dm=equal(req.headers.get('authorization')||'','Bearer '+sign(room,row.secret));if(req.headers.has('authorization')&&!dm)return json({error:'Sesión del DM inválida.'},401);
   if(url.searchParams.get('rev')===String(row.state.rev))return json({unchanged:true,rev:row.state.rev});
   return json({state:view(row.state,dm)});
  }
  return json({error:'Método no permitido.'},405)
 }catch(e){console.error('Mesa:',e.message);return json({error:'No se pudo conectar con el almacenamiento de la mesa. Revisa la configuración de Netlify.'},500)}
}
