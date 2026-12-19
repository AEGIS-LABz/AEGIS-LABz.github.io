/* Diplomash online rooms outside Claude: the same small room API the game uses
   (join(name) -> {presence(state), onPeers(fn), leave()}), carried by Supabase Realtime.
   Presence tracks who is in the room; each player's game state travels as broadcast messages. */
(function(){
 const SB_URL='https://nkfxtjrpdjvkhqaifaiw.supabase.co',SB_KEY='sb_publishable_OOTRiyFJscnPvkEWbSjldw_VTqCXFrA';
 const SELF=document.currentScript?document.currentScript.src:'';
 async function makeBase(){const lib=window.supabase&&window.supabase.createClient?window.supabase:await new Promise((res,rej)=>{const s=document.createElement('script');s.src=new URL('supabase.js',SELF||location.href).href;s.async=true;s.onload=()=>window.supabase&&window.supabase.createClient?res(window.supabase):rej(new Error('no lib'));s.onerror=()=>rej(new Error('load failed'));document.head.appendChild(s)});
  const sb=lib.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false},realtime:{params:{eventsPerSecond:25}}});
  return{join:name=>join(sb,String(name).slice(0,60))}}
 function join(sb,name){return new Promise((resolve,reject)=>{
  const me='p'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-5);
  const ch=sb.channel('dm-'+name,{config:{presence:{key:me},broadcast:{self:false,ack:false}}});
  const peers={};let cb=null,state={},last=0,pend=null,closed=false,done=false;
  const list=()=>{const ps=ch.presenceState()||{};const out=[{peer:me,isMe:true,kind:'user',presence:state}];
   for(const k in ps){if(k===me)continue;const p=peers[k];out.push({peer:k,isMe:false,kind:'user',presence:p?p.st:{}})}return out};
  const fire=()=>{if(!cb||closed)return;try{cb({peers:list()})}catch(e){try{console.warn(e)}catch(_){}}};
  const send=force=>{if(closed)return;const now=Date.now(),gap=now-last;
   if(!force&&gap<60){if(!pend)pend=setTimeout(()=>{pend=null;send(true)},60-gap);return}
   last=now;try{ch.send({type:'broadcast',event:'st',payload:{k:me,s:state}})}catch(e){}};
  ch.on('broadcast',{event:'st'},m=>{const p=m&&m.payload;if(!p||typeof p.k!=='string'||p.k===me||p.k.length>40)return;const s=p.s;if(!s||typeof s!=='object'||Array.isArray(s))return;peers[p.k]={st:s};fire()});
  ch.on('presence',{event:'sync'},()=>{const ps=ch.presenceState()||{};for(const k in peers)if(!ps[k])delete peers[k];fire()});
  ch.on('presence',{event:'join'},e=>{if(e&&e.key!==me)setTimeout(()=>send(true),150)});
  const hb=setInterval(()=>send(true),1500);
  const api={presence(p){state=p&&typeof p==='object'?p:{};send(false);fire()},onPeers(f){cb=typeof f==='function'?f:null;fire()},
   leave(){if(closed)return;send(true);closed=true;clearInterval(hb);if(pend)clearTimeout(pend);setTimeout(()=>{try{ch.untrack()}catch(e){}try{sb.removeChannel(ch)}catch(e){}},250)}};
  const to=setTimeout(()=>{if(!done){done=true;closed=true;clearInterval(hb);try{sb.removeChannel(ch)}catch(e){}reject(new Error('timeout'))}},20000);
  ch.subscribe(st=>{if(st==='SUBSCRIBED'){ch.track({t:Date.now()}).catch(()=>{});if(!done){done=true;clearTimeout(to);resolve(api)}}
   else if((st==='CHANNEL_ERROR'||st==='TIMED_OUT')&&!done){done=true;clearTimeout(to);closed=true;clearInterval(hb);reject(new Error(st))}});
 })}
 window.lobSbRoom=makeBase;
})();
