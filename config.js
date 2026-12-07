module.exports = {
  htmlTemplate: `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google-site-verification" content="FFXtlm00m9ggbAgL3WI5095TRmBy3iVXtEBPKZwrW2U" />
<title>WithoutMask AI — Чат-рулетка для общения и знакомств с онлайн-переводом | AI Voice & Video Chat</title>
<meta name="description" content="Бесплатная анонимная чат-рулетка для общения и знакомств с онлайн-переводом речи и видеокружочков на 6 языков и проверкой искренности ИИ. Без регистрации. Free anonymous chat roulette with live AI translation.">
<meta name="keywords" content="общение, онлайн-перевод, знакомство, чат для знакомства, чат для общения, чат рулетка без регистрации, голосовой чат с переводом, анонимный чат, anonymous chat roulette, online voice translator, chat to meet people, language exchange chat">
<meta name="robots" content="index, follow">
<meta property="og:title" content="WithoutMask AI — Чат для общения и знакомств с онлайн-переводом">
<meta property="og:description" content="Анонимное общение, знакомства и мгновенный онлайн-перевод голоса и видео на 6 языков без регистрации.">
<meta property="og:url" content="https://withoutmask-app.onrender.com">
<style>
body{font-family:sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:12px}
.card{background:#1e293b;padding:14px;border-radius:12px;margin-bottom:10px;border:1px solid #334155}
button{background:#3b82f6;color:#fff;border:none;padding:10px;border-radius:8px;width:100%;font-size:14px;margin-top:6px;cursor:pointer;font-weight:bold}
button.red{background:#ef4444} button.green{background:#10b981} button.gold{background:#eab308;color:#000}
input,select{width:100%;padding:10px;margin-top:6px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;box-sizing:border-box}
.row{display:flex;gap:6px;align-items:center}
.wbox{background:#0f172a;padding:10px;border-radius:8px;border:1px dashed #eab308;margin-top:8px;word-break:break-all;font-size:12px}
.fav{display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:8px;border-radius:6px;margin-top:6px;font-size:13px}
video.vnote{width:130px;height:130px;border-radius:50%;object-fit:cover;border:2px solid #38bdf8;margin:6px 0;display:block}
</style></head><body>
<div class="card row" style="justify-content:space-between">
  <div><b>🎭 WithoutMask</b> | <span id="t_bal">Credits</span>: <b id="bal">5</b><br><small style="color:#94a3b8">ID: <b id="myid" style="color:#38bdf8"></b> • <span style="color:#10b981">🟢 Online: <b id="onl">1</b></span></small></div>
  <select id="lang" onchange="setLang(this.value)" style="width:auto;padding:6px;margin:0">
    <option value="en">🇺🇸 EN</option><option value="zh">🇨🇳 ZH</option><option value="es">🇪🇸 ES</option><option value="ar">🇦🇪 AR</option><option value="ko">🇰🇷 KO</option><option value="ja">🇯🇵 JA</option>
  </select>
</div>
<div class="card">
  <div class="row">
    <select id="gender"><option value="any" id="t_g0">Any</option><option value="m" id="t_g1">Male</option><option value="f" id="t_g2">Female</option></select>
    <input id="callid" placeholder="Friend ID #WM-...">
  </div>
  <button class="green" onclick="find()" id="t_find">🚀 Find / Call Partner</button>
  <div id="status" style="color:#eab308;font-size:13px;margin-top:8px"></div>
  <div id="box" style="margin-top:10px;display:none">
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
<div class="card">
  <b>📋 Live Lobby Board (No Signup):</b>
  <div class="row">
    <input id="note" placeholder="Topic / @tg (e.g. Practice EN, @alex)">
    <button onclick="postBoard()" style="width:auto;padding:10px 12px;background:#6366f1">📢 Post</button>
  </div>
  <div id="blist"></div>
</div>
<div class="card"><b id="t_flist">⭐ Saved Contacts (Free):</b><div id="flist"></div></div>
<div class="card">
  <button class="gold" onclick="usdt()" id="t_usdt" style="margin:0">💎 +1 AI Sincerity & Voice Check (0.75 USDT)</button>
<div id="wbox" class="wbox" style="display:none">
    <div>Send <b>0.75 USDT (TRC20)</b> to:<br><b style="color:#eab308">TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT</b></div>
    <button onclick="navigator.clipboard.writeText('TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT');this.innerText='✅ Copied!';this.style.background='#10b981'" style="padding:6px">📋 Copy Wallet</button>
    <input id="txid" placeholder="Paste TxID (Transaction Hash)...">
    <button class="green" onclick="verifyTx()" id="t_vtx">✅ Verify Payment (Auto +1)</button>
  </div>
</div>
<div style="color:#64748b;font-size:11px;text-align:center;margin-top:8px;line-height:1.4">
  <b>WithoutMask AI</b> — бесплатный анонимный <b>чат для общения</b> и <b>знакомства</b> без регистрации. Мгновенный <b>онлайн-перевод</b> голосовых сообщений и видео на 6 языков (EN, ZH, ES, AR, KO, JA) с проверкой искренности.<br>
  Free anonymous voice &amp; video chat roulette for meeting new people, live online translation, and language exchange.
</div>
<script>
const tg=window.Telegram?.WebApp; if(tg)tg.expand();
const uid=String(tg?.initDataUnsafe?.user?.id||localStorage.getItem('wm_u')||(localStorage.setItem('wm_u',Math.floor(1000+Math.random()*9000)),localStorage.getItem('wm_u')));
document.getElementById('myid').innerText='#WM-'+uid.slice(-4);
let curPeer='', roomId='', lastMsg=0, mr=null, chunks=[], searchTimer=null;
const D={
  en:{bal:'Credits',g0:'Any',g1:'Male',g2:'Female',find:'🚀 Find / Call Partner',fav:'⭐ Save Contact',flist:'⭐ Saved Contacts (Free):',usdt:'💎 +1 AI Sincerity & Voice Check (0.75 USDT)',vtx:'✅ Verify Payment (Auto +1)'},
  zh:{bal:'余额',g0:'不限',g1:'男',g2:'女',find:'🚀 匹配 / 呼叫好友',fav:'⭐ 保存联系人',flist:'⭐ 已保存联系人 (免费):',usdt:'💎 +1 次AI真诚度与语音翻译 (0.75 USDT)',vtx:'✅ 验证支付 (自动 +1)'},
  es:{bal:'Créditos',g0:'Todos',g1:'Hombre',g2:'Mujer',find:'🚀 Buscar / Llamar',fav:'⭐ Guardar Contacto',flist:'⭐ Contactos Guardados (Gratis):',usdt:'💎 +1 Análisis IA de Sinceridad y Voz (0.75 USDT)',vtx:'✅ Verificar Pago (Auto +1)'},
  ar:{bal:'الرصيد',g0:'الكل',g1:'ذكر',g2:'أنثى',find:'🚀 بحث / اتصال',fav:'⭐ حفظ جهة الاتصال',flist:'⭐ جهات الاتصال المحفوظة (مجاني):',usdt:'💎 +1 فحص الصدق والترجمة بالذكاء الاصطناعي (0.75 USDT)',vtx:'✅ التحقق من الدفع (تلقائي +1)'},
  ko:{bal:'크레딧',g0:'전체',g1:'남성',g2:'여성',find:'🚀 파트너 찾기 / 호출',fav:'⭐ 연락처 저장',flist:'⭐ 저장된 연락처 (무료):',usdt:'💎 +1 AI 진실성 및 음성 번역 (0.75 USDT)',vtx:'✅ 결제 확인 (자동 +1)'},
  ja:{bal:'クレジット',g0:'指定なし',g1:'男性',g2:'女性',find:'🚀 パートナー検索 / 通話',fav:'⭐ 連絡先を保存',flist:'⭐ 保存済み連絡先 (無料):',usdt:'💎 +1 AI誠実度・音声翻訳チェック (0.75 USDT)',vtx:'✅ 支払い確認 (自動 +1)'}
};

function setLang(l){const t=D[l]||D.en;for(let k in t){const e=document.getElementById('t_'+k);if(e)e.innerText=t[k];}}
const ul=(tg?.initDataUnsafe?.user?.language_code||navigator.language||'en').slice(0,2);
const initL=D[ul]?ul:'en'; document.getElementById('lang').value=initL; setLang(initL);
async function postBoard(){
  const note=document.getElementById('note').value.trim()||'Ready to chat!';
  const lang=document.getElementById('lang').value.toUpperCase();
  const r=await fetch('/api/board',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,lang,note})});
  const d=await r.json(); renderBoard(d.board||[]);
}
function renderBoard(arr){
  const el=document.getElementById('blist'); el.innerHTML='';
  arr.forEach(x=>{
    const r=document.createElement('div'); r.className='fav';
    r.innerHTML='<span><b>#'+x.code+'</b> ['+x.lang+'] '+x.note+'</span>';
    const b=document.createElement('button'); b.innerText='💬'; b.style.cssText='width:auto;margin:0;padding:4px 10px';
    b.onclick=()=>find(x.uid); r.appendChild(b); el.appendChild(r);
  });
}
async function find(c){
  if(searchTimer)clearInterval(searchTimer);
  const target=c||document.getElementById('callid').value.trim();
  document.getElementById('status').innerText='⏳ Searching for a live partner...';
  const check=async()=>{
    const r=await fetch('/api/match',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,target})});
    const d=await r.json();
    if(d.status==='connected'){
      clearInterval(searchTimer); roomId=d.roomId; curPeer=d.peer; lastMsg=0;
      document.getElementById('status').innerText='';
      document.getElementById('box').style.display='block';
      const m=document.getElementById('msgs'); m.innerHTML='';
      const info=document.createElement('div'); info.style.color='#10b981'; info.innerText='Connected with #'+curPeer+'! Live chat & AI Translate ON.'; m.appendChild(info);
    }
  };
  await check();
  if(!roomId)searchTimer=setInterval(check,2500);
}
async function send(){
  const v=document.getElementById('in').value.trim(); if(!v||!roomId)return;
  document.getElementById('in').value='';
  await fetch('/api/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,roomId,text:v})});
}
setInterval(async()=>{
  const r=await fetch('/api/poll?uid='+uid+'&roomId='+roomId+'&after='+lastMsg);
  const d=await r.json();
  document.getElementById('onl').innerText=d.online||1;
  document.getElementById('bal').innerText=d.credits;
  renderBoard(d.board||[]);
  const m=document.getElementById('msgs');
  (d.msgs||[]).forEach(x=>{
    lastMsg=x.id;
    const div=document.createElement('div');
    div.innerText=(x.from===uid?'You: ':'Partner: ')+x.text;
    if(x.text.startsWith('🎙️'))div.style.color='#38bdf8';
    m.appendChild(div); m.scrollTop=m.scrollHeight;
  });
},2500);
function blk(){roomId='';document.getElementById('box').style.display='none';document.getElementById('status').innerText='Chat ended.';}
function saveFav(){if(!curPeer)return;let f=JSON.parse(localStorage.getItem('wm_f')||'[]');if(!f.includes(curPeer)){f.push(curPeer);localStorage.setItem('wm_f',JSON.stringify(f));}renderFav();}
function renderFav(){
  let f=JSON.parse(localStorage.getItem('wm_f')||'[]'); const el=document.getElementById('flist'); el.innerHTML='';
  f.forEach(x=>{const r=document.createElement('div');r.className='fav';r.innerHTML='<span>👤 #'+x+'</span>';const b=document.createElement('button');b.innerText='💬';b.style.cssText='width:auto;margin:0;padding:4px 10px';b.onclick=()=>find(x);r.appendChild(b);el.appendChild(r);});
}
renderFav();
async function rec(vid){
  const b=document.getElementById(vid?'cam':'mic');
  if(!mr||mr.state==='inactive'){
    const s=await navigator.mediaDevices.getUserMedia(vid?{audio:true,video:{width:240,height:240,facingMode:'user'}}:{audio:true});
    mr=new MediaRecorder(s); chunks=[]; mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=async()=>{
      s.getTracks().forEach(t=>t.stop()); b.innerText='⏳';
      const blob=new Blob(chunks,{type:vid?'video/webm':'audio/webm'});
      if(vid){const v=document.createElement('video');v.className='vnote';v.src=URL.createObjectURL(blob);v.autoplay=true;v.loop=true;v.muted=true;v.playsInline=true;document.getElementById('msgs').appendChild(v);}
      const fd=new FormData(); fd.append('audio',blob,'v.webm'); fd.append('uid',uid); fd.append('roomId',roomId); fd.append('lang',document.getElementById('lang').value);
      const r=await fetch('/api/voice',{method:'POST',body:fd}); const d=await r.json(); b.innerText=vid?'📹':'🎤';
      if(d.error)alert(d.error);
      if(d.credits!==undefined)document.getElementById('bal').innerText=d.credits;
    };
    mr.start(); b.innerText='⏹️'; setTimeout(()=>{if(mr.state==='recording')mr.stop();},vid?7000:15000);
  }else{mr.stop();}
}
function usdt(){const w=document.getElementById('wbox');w.style.display=w.style.display==='none'?'block':'none';}
async function verifyTx(){
  const tx=document.getElementById('txid').value.trim(); if(!tx)return; const b=document.getElementById('t_vtx'); b.innerText='⏳ Checking...';
  const r=await fetch('/api/verify-usdt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,tx})});
  const d=await r.json(); b.innerText='✅ Verify Payment (Auto +1)';
  if(d.credits!==undefined){document.getElementById('bal').innerText=d.credits;document.getElementById('txid').value='';b.innerText='✅ +1 Credit Added!';}else{alert(d.error);}
}
</script></body></html>`
};
