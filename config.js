# WithoutMask AI Config (Clean Video Circles)

module.exports = {
  htmlTemplate: `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WithoutMask AI</title><script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
body{font-family:sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:12px}
.card{background:#1e293b;padding:14px;border-radius:12px;margin-bottom:10px;border:1px solid #334155}
button{background:#3b82f6;color:#fff;border:none;padding:10px;border-radius:8px;width:100%;font-size:14px;margin-top:6px;cursor:pointer;font-weight:bold}
button.red{background:#ef4444} button.green{background:#10b981} button.gold{background:#eab308;color:#000}
input,select{width:100%;padding:10px;margin-top:6px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;box-sizing:border-box}
.row{display:flex;gap:6px;align-items:center}
.wbox{background:#0f172a;padding:10px;border-radius:8px;border:1px dashed #eab308;margin-top:8px;word-break:break-all;font-size:12px}
.fav{display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:8px;border-radius:6px;margin-top:6px}
video.vnote{width:140px;height:140px;border-radius:50%;object-fit:cover;border:2px solid #38bdf8;margin:6px 0;display:block}
</style></head><body>
<div class="card row" style="justify-content:space-between">
  <div><b>🎭 WithoutMask</b> | <span id="t_bal">Credits</span>: <b id="bal">1</b><br><small style="color:#94a3b8">ID: <b id="myid" style="color:#38bdf8"></b></small></div>
  <select id="lang" onchange="setLang(this.value)" style="width:auto;padding:6px;margin:0">
    <option value="en">🇺🇸 EN</option><option value="zh">🇨🇳 ZH</option><option value="es">🇪🇸 ES</option><option value="ar">🇦🇪 AR</option>
  </select>
</div>
<div class="card">
  <div class="row">
    <select id="gender"><option value="any" id="t_g0">Any</option><option value="m" id="t_g1">Male</option><option value="f" id="t_g2">Female</option></select>
    <input id="callid" placeholder="Friend ID #WM-...">
  </div>
  <button class="green" onclick="find()" id="t_find">🚀 Find / Call Partner</button>
  <div id="box" style="margin-top:12px;display:none">
    <div class="row" style="margin-bottom:6px">
      <button onclick="saveFav()" id="t_fav" style="margin:0;background:#6366f1">⭐ Save Contact</button>
      <button class="red" onclick="blk()" style="margin:0;width:auto;padding:10px 14px">🚫</button>
    </div>
    <div id="msgs" style="height:180px;overflow-y:auto;background:#0f172a;padding:10px;border-radius:8px;border:1px solid #334155;font-size:14px"></div>
    <div class="row">
      <input id="in" placeholder="Message...">
      <button onclick="send()" style="width:auto;padding:10px 12px">➤</button>
      <button id="mic" onclick="rec(false)" class="gold" style="width:auto;padding:10px 12px">🎤</button>
      <button id="cam" onclick="rec(true)" style="width:auto;padding:10px 12px;background:#ec4899">📹</button>
    </div>
  </div>
</div>
<div class="card"><b id="t_flist">⭐ Saved Contacts (Free):</b><div id="flist"></div></div>
<div class="card">
  <div class="row">
    <button class="green" onclick="stars()" id="t_stars" style="margin:0">⭐ 35 Stars</button>
    <button class="gold" onclick="usdt()" id="t_usdt" style="margin:0">💎 0.75 USDT</button>
  </div>
  <div id="wbox" class="wbox" style="display:none">
    <div>USDT (TRC20) — 0.75 USDT: <b style="color:#eab308">TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT</b></div>
    <button onclick="navigator.clipboard.writeText('TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT');alert('Copied!')" style="padding:6px">📋 Copy Wallet</button>
    <input id="txid" placeholder="Paste TxID (Transaction Hash)...">
    <button class="green" onclick="verifyTx()" id="t_vtx">✅ Verify Payment (Auto +1)</button>
  </div>
</div>
<script>
const tg=window.Telegram?.WebApp; if(tg)tg.expand();
const uid=tg?.initDataUnsafe?.user?.id||localStorage.getItem('wm_u')||(localStorage.setItem('wm_u',Math.floor(1000+Math.random()*9000)),localStorage.getItem('wm_u'));
document.getElementById('myid').innerText='#WM-'+String(uid).slice(-4);
let curPeer='', mr=null, chunks=[];
const D={
  en:{bal:'Credits',g0:'Any',g1:'Male',g2:'Female',find:'🚀 Find / Call Partner',fav:'⭐ Save Contact',flist:'⭐ Saved Contacts (Free):',stars:'⭐ 35 Stars',usdt:'💎 0.75 USDT',vtx:'✅ Verify Payment (Auto +1)'},
  zh:{bal:'余额',g0:'不限',g1:'男',g2:'女',find:'🚀 匹配 / 呼叫好友',fav:'⭐ 保存联系人',flist:'⭐ 已保存联系人 (免费):',stars:'⭐ 35 Stars',usdt:'💎 0.75 USDT',vtx:'✅ 验证支付 (自动 +1)'},
  es:{bal:'Créditos',g0:'Todos',g1:'Hombre',g2:'Mujer',find:'🚀 Buscar / Llamar',fav:'⭐ Guardar Contacto',flist:'⭐ Contactos Guardados (Gratis):',stars:'⭐ 35 Stars',usdt:'💎 0.75 USDT',vtx:'✅ Verificar Pago (Auto +1)'},
  ar:{bal:'الرصيد',g0:'الكل',g1:'ذكر',g2:'أنثى',find:'🚀 بحث / اتصال',fav:'⭐ حفظ جهة الاتصال',flist:'⭐ جهات الاتصال المحفوظة (مجاني):',stars:'⭐ 35 Stars',usdt:'💎 0.75 USDT',vtx:'✅ التحقق من الدفع (تلقائي +1)'}
};
function setLang(l){const t=D[l]||D.en;for(let k in t){const e=document.getElementById('t_'+k);if(e)e.innerText=t[k];}}
const ul=(tg?.initDataUnsafe?.user?.language_code||navigator.language||'en').slice(0,2);
const initL=D[ul]?ul:'en'; document.getElementById('lang').value=initL; setLang(initL);
function find(c){
  const v=c||document.getElementById('callid').value.replace('#','').trim();
  curPeer=v||'WM-'+Math.floor(1000+Math.random()*9000);
  document.getElementById('box').style.display='block';
  const m=document.getElementById('msgs'); m.innerHTML='';
  const d=document.createElement('div'); d.innerText='Connected with #'+curPeer+'! AI Auto-Translate ON.'; m.appendChild(d);
}
function send(){const v=document.getElementById('in').value;if(!v)return;const d=document.createElement('div');d.innerText='You: '+v;document.getElementById('msgs').appendChild(d);document.getElementById('in').value='';}
function blk(){alert('Blocked!');document.getElementById('box').style.display='none';}
function saveFav(){
  if(!curPeer)return; let f=JSON.parse(localStorage.getItem('wm_f')||'[]');
  if(!f.includes(curPeer)){f.push(curPeer);localStorage.setItem('wm_f',JSON.stringify(f));} renderFav();
}
function renderFav(){
  let f=JSON.parse(localStorage.getItem('wm_f')||'[]');
  const el=document.getElementById('flist'); el.innerHTML='';
  f.forEach(x=>{
    const row=document.createElement('div'); row.className='fav';
    row.innerHTML='<span>👤 #'+x+'</span>';
    const b=document.createElement('button'); b.innerText='💬'; b.style.cssText='width:auto;margin:0;padding:4px 10px';
    b.onclick=()=>find(x); row.appendChild(b); el.appendChild(row);
  });
}
renderFav();
async function rec(vid){
  const b=document.getElementById(vid?'cam':'mic');
  if(!mr||mr.state==='inactive'){
    const s=await navigator.mediaDevices.getUserMedia(vid?{audio:true,video:{width:240,height:240,facingMode:'user'}}:{audio:true});
    mr=new MediaRecorder(s); chunks=[];
    mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=async()=>{
      s.getTracks().forEach(t=>t.stop()); b.innerText='⏳';
      const blob=new Blob(chunks,{type:vid?'video/webm':'audio/webm'});
      const m=document.getElementById('msgs');
      if(vid){const v=document.createElement('video');v.className='vnote';v.src=URL.createObjectURL(blob);v.autoplay=true;v.loop=true;v.muted=true;v.playsInline=true;m.appendChild(v);}
      const fd=new FormData(); fd.append('audio',blob,'v.webm'); fd.append('uid',uid); fd.append('lang',document.getElementById('lang').value);
      const r=await fetch('/api/voice',{method:'POST',body:fd}); const d=await r.json(); b.innerText=vid?'📹':'🎤';
      const res=document.createElement('div'); res.style.color='#38bdf8'; res.innerText=(vid?'📹':'🎤')+' AI: '+(d.result||d.error); m.appendChild(res);
      if(d.credits!==undefined)document.getElementById('bal').innerText=d.credits;
    };
    mr.start(); b.innerText='⏹️'; setTimeout(()=>{if(mr.state==='recording')mr.stop();},vid?7000:15000);
  }else{mr.stop();}
}
async function stars(){const r=await fetch('/api/invoice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid})});const d=await r.json();if(d.link&&tg)tg.openInvoice(d.link);}
function usdt(){const w=document.getElementById('wbox');w.style.display=w.style.display==='none'?'block':'none';}
async function verifyTx(){
  const tx=document.getElementById('txid').value.trim(); if(!tx)return;
  const b=document.getElementById('t_vtx'); b.innerText='⏳ Checking...';
  const r=await fetch('/api/verify-usdt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,tx})});
  const d=await r.json(); b.innerText='✅ Verify Payment (Auto +1)';
  if(d.credits!==undefined){document.getElementById('bal').innerText=d.credits;document.getElementById('txid').value='';alert('✅ +1 Credit added!');}else{alert(d.error);}
}
</script></body></html>`
};


