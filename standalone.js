// Eigenständige App: Speicher auf dem Gerät, Sicherung, Installation und Spotify.
{
/* ---------- Speicher im Browser, gleiche Schnittstelle wie in Claude ---------- */
const PRE='mt:',L=[];
const rd=c=>{try{return JSON.parse(localStorage.getItem(PRE+c))||{}}catch{return{}}},wr=(c,d)=>localStorage.setItem(PRE+c,JSON.stringify(d));
const snap=c=>{const d=rd(c);return{docs:Object.entries(d).map(([id,v])=>({id,exists:true,data:()=>v})),metadata:{fromCache:false}}};
const fire=c=>L.filter(l=>l[0]===c).forEach(l=>setTimeout(()=>l[1](snap(c)),0));
const doc=p=>{const[c,i]=p.split('/');return{set:async v=>{const d=rd(c);d[i]=v;wr(c,d);fire(c)},delete:async()=>{const d=rd(c);delete d[i];wr(c,d);fire(c)}}};
const collection=c=>{const q={orderBy:()=>q,limit:()=>q,onSnapshot:f=>{L.push([c,f]);setTimeout(()=>f(snap(c)),0)}};return q};
addEventListener('storage',e=>{if(e.key?.startsWith(PRE))fire(e.key.slice(PRE.length))});
self.claude={use:async n=>n==='db'?{doc,collection}:null};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- Sicherung und Installation ---------- */
const COLS=['plans','history','workouts','days','body','foods','meals','state','exercises','recipes'];
let inst=null,pend=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e});
const valid=o=>o&&typeof o==='object'&&o.app==='mein-training'&&o.data&&typeof o.data==='object';
async function unpack(s){const b=Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())}
self.Eigen={
html:()=>`<h3>App und Daten</h3>${inst?'<button class="b w" data-a="eigen" data-v="install">Auf dem Handy installieren</button>':''}<div class="row"><button class="b s g" data-a="eigen" data-v="save">Sicherung speichern</button><button class="b s g" data-a="eigen" data-v="load">Sicherung laden</button></div><small>Deine Daten liegen nur auf diesem Gerät. Speichere ab und zu eine Sicherung.</small>`,
info(){const d=pend?.data||{},n=c=>Object.keys(d[c]||{}).length;return`Enthalten sind ${n('plans')} Pläne, Werte zu ${n('history')} Übungen, ${n('workouts')} Trainings und ${n('days')} Ernährungstage. Einträge mit gleicher Kennung werden ersetzt, alles andere bleibt.`},
async start({toast,sheet}){const m=/^#import=([\w-]+)$/.exec(location.hash);if(m)history.replaceState(null,'',location.pathname+'#heute');
  Eigen.offer=o=>{if(!valid(o)){toast('Diese Datei ist keine Sicherung aus „Mein Training“.');return}pend=o;sheet('import')};
  const h=Eigen.hash;if(h){Eigen.hash=null;try{Eigen.offer(await unpack(h))}catch{toast('Der Link mit deinen Daten ist unvollständig.')}}},
act(v,{toast,close}){
  if(v==='install'){inst?.prompt();inst=null;close()}
  if(v==='save'){const o={app:'mein-training',v:1,date:new Date().toISOString(),data:Object.fromEntries(COLS.map(c=>[c,rd(c)]))},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='mein-training-sicherung.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Sicherung gespeichert.')}
  if(v==='load'){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{Eigen.offer(JSON.parse(await i.files[0].text()))}catch{toast('Die Datei lässt sich nicht lesen.')}};i.click()}
  if(v==='import'&&pend){try{for(const c of COLS){const n=pend.data[c];if(n&&typeof n==='object'&&!Array.isArray(n)){wr(c,{...rd(c),...n});fire(c)}}pend=null;close();toast('Daten übernommen.')}catch{toast('Der Speicher ist voll. Es wurde nicht alles übernommen.')}}}};
{const m=/^#import=([\w-]+)$/.exec(location.hash);if(m){Eigen.hash=m[1];history.replaceState(null,'',location.pathname+location.search+'#heute')}}
addEventListener('hashchange',()=>{const m=/^#import=([\w-]+)$/.exec(location.hash);if(m){Eigen.hash=m[1];location.replace('#heute');setTimeout(()=>unpack(m[1]).then(o=>Eigen.offer?.(o)).catch(()=>{}),100)}});

/* ---------- Spotify ---------- */
const g=k=>{try{return JSON.parse(localStorage.getItem('sp:'+k))}catch{return null}},p=(k,v)=>v==null?localStorage.removeItem('sp:'+k):localStorage.setItem('sp:'+k,JSON.stringify(v));
const RED=location.origin+location.pathname.replace(/index\.html$/,''),SCOPE='user-read-playback-state user-modify-playback-state user-read-currently-playing playlist-read-private playlist-read-collaborative';
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let now=null,pl=null,msg='',draw=()=>{},say=()=>{},want=()=>false,busy=null;
async function login(){const v=b64(crypto.getRandomValues(new Uint8Array(48))),st=b64(crypto.getRandomValues(new Uint8Array(12))),ch=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));p('pkce',{v,st,h:location.hash});location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:g('cid'),response_type:'code',redirect_uri:RED,scope:SCOPE,state:st,code_challenge_method:'S256',code_challenge:ch})}
async function token(body){const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:g('cid'),...body})});const j=await r.json().catch(()=>({}));if(!r.ok){const e=Error(j.error||r.status);e.status=r.status;throw e}p('tok',{a:j.access_token,r:j.refresh_token||g('tok')?.r,x:Date.now()+(j.expires_in-60)*1000});return j.access_token}
const access=()=>{const t=g('tok');if(!t)throw Error('login');if(t.x>Date.now())return t.a;return busy??=token({grant_type:'refresh_token',refresh_token:t.r}).catch(e=>{if(e.status===400){p('tok',null);now=pl=null}throw e}).finally(()=>busy=null)};
async function api(path,method='GET',body){const r=await fetch('https://api.spotify.com/v1'+path,{method,headers:{Authorization:'Bearer '+await access(),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});
  if(r.status===204||r.status===202)return null;const t=await r.text();let j=null;try{j=JSON.parse(t)}catch{}if(!r.ok){const e=Error(j?.error?.message||r.status);e.status=r.status;e.reason=j?.error?.reason;throw e}return j}
const why=e=>e.status===404?'Kein aktives Gerät. Öffne Spotify kurz und starte ein Lied.':e.status===403?'Spotify lehnt das ab. Nötig sind Premium und ein freigeschaltetes Konto.':e.status===429?'Zu viele Anfragen. Warte kurz.':g('tok')?'Spotify ist gerade nicht erreichbar.':'Bitte verbinde Spotify noch einmal.';
async function refresh(){if(!g('tok'))return;try{const s=await api('/me/player');now=s&&s.item?{t:s.item.name,a:(s.item.artists||[]).map(x=>x.name).join(', ')||s.item.show?.name||'',on:s.is_playing,ctx:s.context?.uri}:null;msg=''}catch(e){msg=why(e)}draw()}
async function device(){const d=(await api('/me/player/devices'))?.devices||[];return(d.find(x=>x.is_active)||d.find(x=>x.type==='Smartphone')||d[0])?.id}
async function cmd(path,method,body){try{await api(path,method,body)}catch(e){if(e.status!==404)throw e;const id=await device();if(!id)throw e;await api(path+(path.includes('?')?'&':'?')+'device_id='+encodeURIComponent(id),method,body)}}
const ctl=IC=>`<button class="ib" data-a="sp" data-v="prev" aria-label="Voriges Lied">${IC.prev}</button><button class="ib" data-a="sp" data-v="toggle" aria-label="${now?.on?'Pause':'Abspielen'}">${now?.on?IC.pause:IC.play}</button><button class="ib" data-a="sp" data-v="next" aria-label="Nächstes Lied">${IC.nxt}</button>`;
self.Musik={
start(d,s,w){draw=d;say=s;want=w;const q=new URLSearchParams(location.search);if(q.has('code')||q.has('error')){const k=g('pkce');history.replaceState(null,'',location.pathname);if(/^#[a-z0-9-]+$/.test(k?.h||''))location.hash=k.h;p('pkce',null);if(q.get('code')&&k&&k.st===q.get('state'))token({grant_type:'authorization_code',code:q.get('code'),redirect_uri:RED,code_verifier:k.v}).then(()=>{say('Spotify ist verbunden.');refresh()}).catch(()=>say('Die Anmeldung bei Spotify hat nicht geklappt.'));else say('Die Anmeldung bei Spotify wurde abgebrochen.')}
  setInterval(()=>{if(!document.hidden&&want()&&g('tok'))refresh()},5000);if(g('tok'))refresh()},
lists(){if(!g('tok'))return;refresh();if(!pl)api('/me/playlists?limit=50').then(j=>{pl=(j?.items||[]).filter(Boolean).map(x=>({n:x.name,u:x.uri}));draw()}).catch(e=>{msg=why(e);draw()})},
mini:({esc,IC})=>g('tok')?`<div class="card row" style="padding:4px 4px 4px 16px;gap:0;margin-top:8px"><button class="g" data-a="sheet" data-v="music" style="min-height:44px"><span style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${now?esc(now.t):'Spotify'}</span><small style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${now?esc(now.a):'Playlist auswählen'}</small></button>${ctl(IC)}</div>`:'',
html({esc,IC}){if(!g('cid'))return`<div class="stack"><p class="m">Einmal einrichten: Leg im <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">Spotify-Dashboard</a> eine App an, wähl „Web API“ und trag diese Redirect URI ein:</p><p class="note" style="overflow-wrap:anywhere;user-select:all">${esc(RED)}</p><label>Client ID<input id="sp-cid" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="b w" data-a="sp" data-v="cid">Speichern und verbinden</button></div>`;
  if(!g('tok'))return`<div class="stack"><button class="b w" data-a="sp" data-v="login">Mit Spotify verbinden</button><button class="b" data-a="sp" data-v="reset">Andere Client ID eintragen</button></div>`;
  return`<div class="row"><div class="g"><h3>${now?esc(now.t):'Gerade läuft nichts'}</h3><small>${now?esc(now.a):'Wähl eine Playlist'}</small></div>${ctl(IC)}</div>${msg?`<p class="note" style="margin-top:12px">${esc(msg)} <a href="https://open.spotify.com/" target="_blank" rel="noopener">Spotify öffnen</a></p>`:''}<h3 style="margin-top:20px">Deine Playlists</h3>${pl?pl.map((x,i)=>`<button class="li" data-a="sp" data-v="play:${i}"><span class="g ${now?.ctx===x.u?'ac':''}">${esc(x.n)}</span>${IC.play}</button>`).join('')||'<p class="m">Keine Playlists gefunden.</p>':'<p class="m">Playlists werden geladen …</p>'}<button class="b s full" style="margin-top:16px" data-a="sp" data-v="logout">Spotify trennen</button>`},
async act(v,{val,toast,redraw}){try{
  if(v==='cid'){const c=val('sp-cid');if(!/^[0-9a-f]{32}$/i.test(c)){toast('Die Client ID besteht aus 32 Zeichen.');return}p('cid',c);await login();return}
  if(v==='login'){await login();return}if(v==='reset'){p('cid',null);redraw();return}if(v==='logout'){p('tok',null);now=pl=null;msg='';draw();return}
  if(v==='next'||v==='prev')await cmd('/me/player/'+(v==='next'?'next':'previous'),'POST');
  if(v==='toggle'){await cmd('/me/player/'+(now?.on?'pause':'play'),'PUT');if(now)now={...now,on:!now.on};draw()}
  if(v.startsWith('play:')){const x=pl?.[+v.slice(5)];if(!x)return;await cmd('/me/player/play','PUT',{context_uri:x.u});toast(x.n+' läuft.')}
  setTimeout(refresh,600)}catch(e){msg=why(e);toast(msg);draw()}}};
}
