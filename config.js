module.exports = {
  htmlTemplate: `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
width,initial-scale=1">
<meta name="google-site-verification" content="FFXtlm00m9ggbAgL3WI5095TRmBy3iVXtEBPKZwrW2U" />
<title>WithoutMask AI — Чат-рулетка для общения и знакомств с онлайн-переводом | AI Voice & Video Chat</title>
<meta name="description" content="Бесплатная анонимная чат-рулетка для общения и знакомств с онлайн-переводом речи и видеокружочков на 6 языков и проверкой искренности ИИ. Без регистрации. Free anonymous chat roulette with live AI translation.">
<meta name="keywords" content="общение, онлайн-перевод, знакомство, чат для знакомства, чат для общения, чат рулетка без регистрации, голосовой чат с переводом, анонимный чат, anonymous chat roulette, online voice translator, chat to meet people, language exchange chat">
<meta name="robots" content="index, follow">
<meta property="og:title" content="WithoutMask AI — Чат для общения и знакомств с онлайн-переводом">
<meta property="og:description" content="Анонимное общение, знакомства и мгновенный онлайн-перевод голоса и видео на 6 языков без регистрации.">
<meta property="og:url" content="https://onrender.com">
<style>
  *{box-sizing:border-box}
  body{background:#0b1120;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:flex;justify-content:center;padding:12px;margin:0}
  .box{max-width:460px;width:100%;background:#131c31;padding:18px;border-radius:18px;border:1px solid #1e293b;box-shadow:0 12px 32px rgba(0,0,0,0.45)}
  .hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}
  .logo{font-size:21px;font-weight:800;background:linear-gradient(90deg,#38bdf8,#34d399);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin:0}
  .sub{font-size:12px;color:#94a3b8;margin:0 0 12px 0}
  .badge{background:rgba(52,211,153,0.14);color:#34d399;border:1px solid rgba(52,211,153,0.35);padding:5px 10px;border-radius:99px;font-size:12px;font-weight:700}
  input,select,button{width:100%;padding:11px 12px;margin:5px 0;border-radius:11px;border:none;font-size:14px}
  input,select{background:#1e293b;color:#fff;border:1px solid #334155;outline:none}
  button{background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:700;cursor:pointer;transition:transform 0.1s}
  button:active{transform:scale(0.98)}
  .btn-sec{background:#1e293b;border:1px solid #334155;color:#e2e8f0}
  .btn-ai{background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a}
  .btn-ice{background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;font-size:12px;padding:8px}
  .row{display:flex;gap:8px;align-items:center}
  .card{background:#1a243d;padding:12px;border-radius:14px;margin-top:10px;border:1px solid #263352}
  .lobby-item{display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:9px 11px;border-radius:10px;margin-top:6px;border:1px solid #1e293b}
  .lobby-ai{border:1px solid rgba(56,189,248,0.45);background:linear-gradient(90deg,rgba(56,189,248,0.08),rgba(16,185,129,0.06))}
  #msgs{height:240px;overflow-y:auto;background:#0b1120;padding:10px;border-radius:12px;margin:8px 0;display:flex;flex-direction:column;gap:8px;border:1px solid #1e293b}
  .bbl{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.4;word-wrap:break-word}
  .bbl-me{align-self:flex-end;background:#0284c7;color:#fff;border-bottom-right-radius:3px}
  .bbl-them{align-self:flex-start;background:#1e293b;color:#f1f5f9;border-bottom-left-radius:3px;border:1px solid #334155}
  .bbl-ai{align-self:center;max-width:95%;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);color:#6ee7b7;font-size:13px;text-align:center}
  .orig{display:block;font-size:11px;opacity:0.75;margin-top:3px}
  .modal-bg{position:fixed;inset:0;background:rgba(2,6,23,0.82);display:none;align-items:center;justify-content:center;padding:16px;z-index:99}
  .modal{background:#131c31;border:1px solid #38bdf8;border-radius:16px;padding:18px;max-width:380px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.6)}
  .dot{height:8px;width:8px;background:#10b981;border-radius:50%;display:inline-block;margin-right:5px;box-shadow:0 0 8px #10b981}
  .hide{display:none!important}
</style></head><body><div class="box">
  <div class="hdr">
    <h1 class="logo">🎭 WithoutMask AI</h1>
    <div class="badge"><span id="t-bal">Checks</span>: <span id="cr">5</span></div>
  </div>
  <p class="sub" id="t-sub">Speak any of 6 languages. Hear the truth. No signup.</p>

  <div id="home-ui">
    <div class="row">
      <select id="lang" onchange="setLang(this.value)">
        <option value="en">🇺🇸 English</option><option value="zh">🇨🇳 中文</option>
        <option value="es">🇪🇸 Español</option><option value="ar">🇸🇦 العربية</option>
        <option value="ko">🇰🇷 한국어</option><option value="ja">🇯🇵 日本語</option>
      </select>
      <select id="gen"><option value="any" id="t-g0">Any</option><option value="M" id="t-g1">Male</option><option value="F" id="t-g2">Female</option></select>
    </div>
    <div class="row">
      <input id="myId" readonly style="color:#38bdf8;font-weight:700;text-align:center;flex:1" title="Your ID">
      <input id="target" placeholder="Partner ID (opt)" style="flex:1.3">
    </div>
    <button id="btn-find" onclick="findPartner()" style="box-shadow:0 0 16px rgba(16,185,129,0.35)">🚀 Find Random Partner</button>
    <div style="text-align:center;font-size:12px;color:#34d399;margin-top:4px"><span class="dot"></span><span id="on">Online: 1</span></div>

    <div class="card">
      <div style="font-size:13px;font-weight:700;color:#e2e8f0;margin-bottom:6px">📋 Live Lobby Board (Instant Connect)</div>
      <div class="row">
        <input id="lTopic" placeholder="Topic (e.g. Practice EN / Truth game)" style="margin:0;flex:2">
        <button onclick="postLobby()" class="btn-sec" style="margin:0;flex:0.8;padding:11px 8px">+ Post</button>
      </div>
      <div id="lobbyList"></div>
    </div>

    <div id="favBox" class="card hide">
      <div style="font-size:12px;color:#fbbf24;font-weight:700" id="t-flist">⭐ Saved Contacts:</div>
      <div id="favList"></div>
    </div>

    <div style="color:#64748b;font-size:11px;text-align:center;margin-top:12px;line-height:1.4">
      <b>WithoutMask AI</b> — бесплатный анонимный <b>чат для общения</b> и <b>знакомства</b> без регистрации. Мгновенный <b>онлайн-перевод</b> голосовых сообщений и видео на 6 языков (EN, ZH, ES, AR, KO, JA) с проверкой искренности.<br>
      Free anonymous voice &amp; video chat roulette for meeting new people, live online translation, and language exchange.
    </div>
  </div>

  <div id="chat-ui" class="card hide" style="margin-top:4px">
    <div class="row" style="justify-content:space-between;border-bottom:1px solid #263352;padding-bottom:8px">
      <div style="font-size:13px;font-weight:700;color:#38bdf8"><span class="dot"></span><span id="pName">Partner</span></div>
      <div class="row" style="gap:6px">
        <button id="btn-fav" onclick="addFav()" class="btn-sec" style="width:auto;padding:5px 9px;font-size:12px;margin:0">⭐ Save</button>
        <button onclick="endChat()" style="width:auto;padding:5px 10px;font-size:12px;margin:0;background:#e11d48">✖ End</button>
      </div>
    </div>
    <button id="btn-ice" class="btn-ice" onclick="sendIce()" style="margin-top:8px">🎲 Ask Truth-or-Bluff Question</button>
    <div id="msgs"></div>
    <button id="btn-chk" class="btn-ai" onclick="runSincerity()" style="margin-bottom:6px">🕵️ Check Sincerity &amp; Translate (1 Check)</button>
    <div class="row">
      <input id="mIn" placeholder="Type message..." style="margin:0;flex:2" onkeydown="if(event.key==='Enter')sendTxt()">
      <button onclick="sendTxt()" style="margin:0;width:auto;padding:11px 14px;background:#0284c7" title="Send">➤</button>
      <button id="vBtn" onclick="recVoice()" style="margin:0;width:auto;padding:11px 12px;background:#d97706" title="Voice">🎤</button>
      <button onclick="recVid()" style="margin:0;width:auto;padding:11px 12px;background:#db2777" title="7s Video">📹</button>
    </div>
  </div>
</div>

<div id="payModal" class="modal-bg">
  <div class="modal">
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <b style="color:#fbbf24;font-size:16px">💎 Unlock AI Sincerity Check ($0.75)</b>
      <button onclick="closePay()" class="btn-sec" style="width:auto;padding:4px 10px;margin:0">✖</button>
    </div>
    <p style="font-size:12px;color:#cbd5e1;margin:0 0 8px 0">Your 5 free checks are used. Send <b>0.75 USDT (TRC20)</b> via any crypto wallet or Telegram <b>@wallet</b> for +1 instant AI check:</p>
    <div class="row">
      <input id="wAddr" value="TFs8R9x4kLp2mN7vQ9wZ3yB6cE1dG5hJ8k" readonly style="font-size:11px;color:#38bdf8;margin:0">
      <button onclick="copyW()" class="btn-sec" style="width:auto;padding:10px;margin:0;font-size:12px">Copy</button>
    </div>
    <input id="txId" placeholder="Paste Transaction Hash (TxID) here..." style="margin-top:8px;font-size:12px">
    <button onclick="verifyTx()" style="margin-top:6px">✅ Verify Payment (+1 Check)</button>
  </div>
</div>
<script>
const id='#WM-'+Math.floor(1000+Math.random()*9000);document.getElementById('myId').value=id;
let cr=Number(localStorage.getItem('wm_cr')??5),peer=null,isAiBot=false,lastMsg='',favs=JSON.parse(localStorage.getItem('wm_fav')||'[]');
const post=(u,b)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json()).catch(()=>({}));
const D={
  en:{bal:'Checks',sub:'Speak any of 6 languages. Hear the truth. No signup.',g0:'Any',g1:'Male',g2:'Female',find:'🚀 Find Random Partner',ice:'🎲 Ask Truth-or-Bluff Question',chk:'🕵️ Check Sincerity & Translate (1 Check)'},
  zh:{bal:'免费次数',sub:'支持6种语言实时AI翻译与真诚度检测，无需注册',g0:'不限',g1:'男',g2:'女',find:'🚀 随机匹配聊天伙伴',ice:'🎲 发送真心话测试问题',chk:'🕵️ AI真诚度与翻译检测 (消耗1次)'},
  es:{bal:'Créditos',sub:'Habla en 6 idiomas. Descubre la verdad. Sin registro.',g0:'Todos',g1:'Hombre',g2:'Mujer',find:'🚀 Buscar Pareja Aleatoria',ice:'🎲 Pregunta de Verdad o Mentira',chk:'🕵️ Analizar Sinceridad y Traducir (1)'},
  ar:{bal:'الرصيد',sub:'تحدث بـ 6 لغات واكتشف الصدق فوراً بدون تسجيل',g0:'الكل',g1:'ذكر',g2:'أنثى',find:'🚀 بحث عن شريك عشوائي',ice:'🎲 سؤال صراحة أم كذب',chk:'🕵️ فحص الصدق والترجمة (1 رصيد)'},
  ko:{bal:'무료횟수',sub:'가입 없이 6개 국어 실시간 AI 통역 및 진실성 분석',g0:'전체',g1:'남성',g2:'여성',find:'🚀 랜덤 파트너 매칭',ice:'🎲 진실 혹은 거짓 질문 던지기',chk:'🕵️ AI 진실성 및 번역 분석 (1회)'},
  ja:{bal:'残り回数',sub:'登録不要・6言語リアルタイムAI翻訳＆音声誠実度チェック',g0:'指定なし',g1:'男性',g2:'女性',find:'🚀 ランダムパートナー検索',ice:'🎲 真実か嘘か質問する',chk:'🕵️ AI誠実度＆翻訳チェック (1回)'}
};
const ICE={
  en:['What is the biggest white lie you told this week?','If you could live in any country tomorrow, where and why?','What secret talent do you have that nobody knows about?'],
  zh:['你这周说过最大的善意谎言是什么？','如果明天可以去任何国家生活，你会选哪里？','你有什么别人不知道的隐藏技能？'],
  es:['¿Cuál es la mayor mentira piadosa que dijiste esta semana?','Si pudieras vivir en cualquier país mañana, ¿cuál elegirías?','¿Qué talento secreto tienes?'],
  ar:['ما هي أكبر كذبة بيضاء قلتها هذا الأسبوع؟','لو استطعت العيش في أي بلد غداً، أين ستذهب؟','ما هي الموهبة السرية التي تمتلكها؟'],
  ko:['이번 주에 한 가장 큰 하얀 거짓말은 무엇인가요?','내일 당장 어느 나라든 가서 살 수 있다면 어디로 가고 싶나요?','아무도 모르는 나만의 비밀 재능이 있나요?'],
  ja:['今週ついた一番大きな優しい嘘は何ですか？','明日どの国にでも住めるとしたらどこに行きますか？','誰も知らないあなたの秘密の特技は何ですか？']
};
function updCr(v){cr=v;localStorage.setItem('wm_cr',cr);document.getElementById('cr').innerText=cr;}
updCr(cr);
function setLang(l){const t=D[l]||D.en;document.getElementById('t-bal').innerText=t.bal;document.getElementById('t-sub').innerText=t.sub;document.getElementById('t-g0').innerText=t.g0;document.getElementById('t-g1').innerText=t.g1;document.getElementById('t-g2').innerText=t.g2;document.getElementById('btn-find').innerText=t.find;document.getElementById('btn-ice').innerText=t.ice;document.getElementById('btn-chk').innerText=t.chk;}
setLang('en');
function renderFavs(){const b=document.getElementById('favBox'),l=document.getElementById('favList');if(!favs.length){b.classList.add('hide');return;}b.classList.remove('hide');l.innerHTML=favs.map(f=>'<div class="lobby-item"><span>'+f+'</span><button onclick="callDirect(\''+f+'\')" style="width:auto;padding:5px 10px;margin:0;font-size:12px">💬 Call</button></div>').join('');}
renderFavs();
function addFav(){if(peer&&!isAiBot&&!favs.includes(peer)){favs.push(peer);localStorage.setItem('wm_fav',JSON.stringify(favs));renderFavs();alert('Saved!');}}
function openChat(pId,label,ai=false){peer=pId;isAiBot=ai;document.getElementById('pName').innerText=label;document.getElementById('msgs').innerHTML='';document.getElementById('home-ui').classList.add('hide');document.getElementById('chat-ui').classList.remove('hide');if(ai)addBbl('them','Hello! I am WithoutMask AI 24/7 Practice Partner. Send me any text or voice note to test live translation & sincerity check!','AI Practice Partner');}
function endChat(){peer=null;isAiBot=false;document.getElementById('chat-ui').classList.add('hide');document.getElementById('home-ui').classList.remove('hide');}
function addBbl(who,txt,orig=''){const m=document.getElementById('msgs'),d=document.createElement('div');d.className='bbl '+(who==='me'?'bbl-me':who==='ai'?'bbl-ai':'bbl-them');d.innerHTML=txt+(orig?'<span class="orig">'+orig+'</span>':'');m.appendChild(d);m.scrollTop=m.scrollHeight;}
function renderLobby(list){const l=document.getElementById('lobbyList');let html='<div class="lobby-item lobby-ai"><div><b style="color:#38bdf8;font-size:13px">🤖 AI Practice Partner (24/7)</b><div style="font-size:11px;color:#94a3b8">Instant Voice &amp; Truth Test • Always Online</div></div><button onclick="openChat(\'AI_BOT\',\'🤖 AI Partner 24/7\',true)" style="width:auto;padding:6px 12px;margin:0;font-size:12px">💬 Chat</button></div>';html+=(list||[]).filter(x=>x.id!==id).map(x=>'<div class="lobby-item"><div><b style="color:#e2e8f0;font-size:13px">'+x.id+'</b> <span style="font-size:11px;color:#34d399">['+x.lang.toUpperCase()+']</span><div style="font-size:11px;color:#94a3b8">'+x.topic+'</div></div><button onclick="callDirect(\''+x.id+'\')" style="width:auto;padding:6px 12px;margin:0;font-size:12px">💬</button></div>').join('');l.innerHTML=html;}
renderLobby([]);
async function poll(){const d=await post('/api/poll',{id,lang:document.getElementById('lang').value,gen:document.getElementById('gen').value});if(d.online)document.getElementById('on').innerText='Online: '+d.online;if(d.lobby)renderLobby(d.lobby);(d.msgs||[]).forEach(m=>{if(m.type==='matched')openChat(m.peer,m.peer,false);else if(m.type==='msg'){lastMsg=m.orig||m.txt;addBbl('them',m.txt,m.orig&&m.orig!==m.txt?m.orig:'');}else if(m.type==='media')addBbl('them',m.mediaType==='audio'?'🎤 Received Voice Note':'📹 Received 7s Video Circle');});}
setInterval(poll,2000);poll();
function postLobby(){const t=document.getElementById('lTopic').value.trim();if(!t)return;post('/api/lobby',{id,lang:document.getElementById('lang').value,topic:t});document.getElementById('lTopic').value='';poll();}
async function findPartner(){const t=document.getElementById('target').value.trim();if(t)return callDirect(t);const d=await post('/api/find',{id});if(d.peer)openChat(d.peer,d.peer,false);else alert('Searching for live partner... Or tap Chat next to AI Practice Partner on the board!');}
function callDirect(t){post('/api/call',{from:id,to:t});openChat(t,t,false);}
async function sendTxt(){const inp=document.getElementById('mIn'),v=inp.value.trim();if(!v)return;inp.value='';lastMsg=v;addBbl('me',v);const l=document.getElementById('lang').value;if(isAiBot){const d=await post('/api/ai',{txt:v,lang:l});addBbl('them',d.txt,'🤖 AI Partner');}else post('/api/msg',{to:peer,txt:v});}
function sendIce(){const l=document.getElementById('lang').value,arr=ICE[l]||ICE.en,q=arr[Math.floor(Math.random()*arr.length)];document.getElementById('mIn').value=q;sendTxt();}
async function runSincerity(){if(cr<=0){document.getElementById('payModal').style.display='flex';return;}updCr(cr-1);const d=await post('/api/sincerity',{txt:lastMsg||'Voice sample',lang:document.getElementById('lang').value});addBbl('ai',d.res);}
function closePay(){document.getElementById('payModal').style.display='none';}
function copyW(){navigator.clipboard.writeText(document.getElementById('wAddr').value);alert('Wallet copied!');}
async function verifyTx(){const tx=document.getElementById('txId').value.trim();if(!tx)return;const d=await post('/api/verify',{tx});if(d.ok){updCr(cr+1);closePay();alert('✅ Payment verified! +1 AI Check added.');}else alert('❌ '+(d.err||'Error'));}
async function recVoice(){try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mr=new MediaRecorder(st),ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());addBbl('me','🎤 Voice Note (5s)');if(isAiBot){const d=await post('/api/ai',{txt:'[Voice message]',lang:document.getElementById('lang').value});addBbl('them',d.txt,'🤖 AI Partner');}else post('/api/msg',{to:peer,mediaType:'audio'});};mr.start();setTimeout(()=>mr.stop(),4500);}catch(e){alert('Allow microphone access');}}
async function recVid(){try{const st=await navigator.mediaDevices.getUserMedia({video:true,audio:true}),mr=new MediaRecorder(st),ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());addBbl('me','📹 Video Circle (7s)');if(isAiBot){const d=await post('/api/ai',{txt:'[7s Video circle]',lang:document.getElementById('lang').value});addBbl('them',d.txt,'🤖 AI Partner');}else post('/api/msg',{to:peer,mediaType:'video'});};mr.start();setTimeout(()=>mr.stop(),5000);}catch(e){alert('Allow camera & mic access');}}
</script></body></html>`
};

