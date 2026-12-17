/* app3.js — add-on module: pitch themes, day/night mode, team kit editor,
   tactic files, cleaner pitch markings and player-label overflow fixes.
   Loads after app1.js/app2.js; overrides lines(), mlines(), mlinesH(), clampP(). */

/* ---------- 1) Pitch markings: FIFA proportions, penalty spots, corner arcs, goals ---------- */
function lines(){if(isH())return mlinesH();
 return '<svg viewBox="0 0 68 88" preserveAspectRatio="none" fill="none" stroke="#ffffffb3" stroke-width=".5">'
 +'<rect x="2" y="2" width="64" height="84"/>'
 +'<line x1="2" y1="44" x2="66" y2="44"/>'
 +'<circle cx="34" cy="44" r="8.5"/>'
 +'<rect x="13.85" y="2" width="40.3" height="13.8"/>'
 +'<rect x="24.85" y="2" width="18.3" height="4.6"/>'
 +'<rect x="13.85" y="72.2" width="40.3" height="13.8"/>'
 +'<rect x="24.85" y="81.4" width="18.3" height="4.6"/>'
 +'<circle class="sp" cx="34" cy="11.2" r=".7"/>'
 +'<circle class="sp" cx="34" cy="76.8" r=".7"/>'
 +'<path d="M26.84 15.8A8.5 8.5 0 0 0 41.16 15.8"/>'
 +'<path d="M26.84 72.2A8.5 8.5 0 0 1 41.16 72.2"/>'
 +'<path d="M3 2A1 .84 0 0 1 2 3M66 3A1 .84 0 0 1 65 2M65 86A1 .84 0 0 1 66 85M2 85A1 .84 0 0 1 3 86"/>'
 +'<rect x=".4" y="29.8" width="1.6" height="8.4"/>'
 +'<rect x="66" y="29.8" width="1.6" height="8.4"/>'
 +'</svg>'}
function mlinesH(){
 return '<svg viewBox="0 0 176 68" preserveAspectRatio="none" fill="none" stroke="#ffffffb3" stroke-width=".6">'
 +'<rect x="2" y="2" width="172" height="64"/>'
 +'<line x1="88" y1="2" x2="88" y2="66"/>'
 +'<ellipse cx="88" cy="34" rx="15.3" ry="9.15"/>'
 +'<rect x="2" y="13.85" width="27.66" height="40.3"/>'
 +'<rect x="2" y="24.85" width="9.22" height="18.3"/>'
 +'<rect x="146.34" y="13.85" width="27.66" height="40.3"/>'
 +'<rect x="164.78" y="24.85" width="9.22" height="18.3"/>'
 +'<circle class="sp" cx="20.44" cy="34" r="1.1"/>'
 +'<circle class="sp" cx="155.56" cy="34" r="1.1"/>'
 +'<path d="M29.66 26.71A15.3 9.15 0 0 1 29.66 41.29"/>'
 +'<path d="M146.34 41.29A15.3 9.15 0 0 1 146.34 26.71"/>'
 +'<path d="M3.68 2A1.68 1 0 0 1 2 3M174 3A1.68 1 0 0 1 172.32 2M172.32 66A1.68 1 0 0 1 174 65M2 65A1.68 1 0 0 1 3.68 66"/>'
 +'<rect x=".3" y="30.34" width="1.7" height="7.32"/>'
 +'<rect x="174" y="30.34" width="1.7" height="7.32"/>'
 +'</svg>'}
function mlines(){
 return '<svg viewBox="0 0 68 176" preserveAspectRatio="none" fill="none" stroke="#ffffffb3" stroke-width=".45">'
 +'<rect x="2" y="2" width="64" height="172"/>'
 +'<line x1="2" y1="88" x2="66" y2="88"/>'
 +'<circle cx="34" cy="88" r="9"/>'
 +'<rect x="14" y="2" width="40" height="24"/>'
 +'<rect x="25" y="2" width="18" height="8"/>'
 +'<rect x="14" y="150" width="40" height="24"/>'
 +'<rect x="25" y="166" width="18" height="8"/>'
 +'<circle class="sp" cx="34" cy="18" r=".7"/>'
 +'<circle class="sp" cx="34" cy="158" r=".7"/>'
 +'<path d="M26.45 26A11 11 0 0 0 41.55 26"/>'
 +'<path d="M26.45 150A11 11 0 0 1 41.55 150"/>'
 +'<path d="M3 2A1 1.45 0 0 1 2 3.45M66 3.45A1 1.45 0 0 1 65 2M65 174A1 1.45 0 0 1 66 172.55M2 172.55A1 1.45 0 0 1 3 174"/>'
 +'<rect x=".3" y="84.34" width="1.7" height="7.32"/>'
 +'<rect x="66" y="84.34" width="1.7" height="7.32"/>'
 +'</svg>'}

/* ---------- 2) Keep every player chip + name + number inside the pitch lines ---------- */
function clampP(q,pe,k,hw){var W=pe.clientWidth,H=pe.clientHeight;if(!W||!H)return q;
 var ls=pe.classList.contains('ls'),ix=(ls?1.2:3)+1.4,iy=(ls?3:2.3)+1.4;
 var mx=hw/W*100+ix,my=(20*k+13)/H*100+iy;
 return{x:Math.max(mx,Math.min(100-mx,q.x)),y:Math.max(my,Math.min(100-my,q.y))}}

/* ---------- 2b) True FIFA 105:68 ratio for horizontal pitches ----------
   With max-height alone the pitch box stretches wide (aspect breaks, circle becomes
   an ellipse). Compute the width cap from the available height instead. ---------- */
function tbCapW(z){var vh=window.innerHeight||document.documentElement.clientHeight;
 var mh=Math.max(180,vh-64),cap=Math.round(mh*105/68);
 if(!z)z=1;return Math.round(Math.min(8192,cap)*z)}
function hzS(){ksS();var H=isH();$('pitch').className='pitch'+(H?' ls':'');
 $('pitch').style.maxHeight='';
 if(H){var w=$('pitch').parentElement.clientWidth||800;
  $('pitch').style.width=Math.min(Math.max(w,780),tbCapW(1))+'px'}
 else $('pitch').style.width='';
 $('mt').classList.toggle('hz',H);$('so').textContent=H?'↕ Vertical':'↔ Horizontal'}
function zoomApply(){var ks=A.ks||4;$('mp').style.setProperty('--ks',1+(ks-4)*0.15);$('msz').value=ks;
 var H=isH();$('mp').className='pitch mp'+(H?' ls':'');$('mv').classList.toggle('hz',H);
 $('mo').textContent=H?'↕ Vertical':'↔ Horizontal';
 if(H){var w=$('mp').parentElement.clientWidth||800;
  $('mp').style.width=Math.round(Math.min(Math.max(w,780),tbCapW(1))*ZL[Zv])+'px';
  $('mp').style.maxHeight=ZL[Zv]>1?'none':''}
 else{$('mp').style.width=ZL[Zv]*100+'%';$('mp').style.maxHeight=''}
 $('mz').textContent='🔍 Zoom '+ZL[Zv]+'×'}
window.addEventListener('resize',function(){if(isH()){try{hzS()}catch(e){}try{if(V==='m')zoomApply()}catch(e){}}},{passive:true});

/* ---------- 3) Pitch themes ---------- */
var TBPT=[
 {id:'grass',n:'🌱 Grass',g1:'#2e8b57',g2:'#2a8250',ln:'#ffffffb3'},
 {id:'dark',n:'🖤 Dark',g1:'#17191d',g2:'#20242b',ln:'#98a2ad'},
 {id:'night',n:'🌃 Night',g1:'#0e2233',g2:'#132b40',ln:'#9ecbff'},
 {id:'neon',n:'⚡ Neon',g1:'#111713',g2:'#161e18',ln:'#b8ff2e'},
 {id:'ice',n:'❄️ Ice',g1:'#e3eaf1',g2:'#d6e1ea',ln:'#44586a'},
 {id:'retro',n:'🔥 Retro',g1:'#8a4a32',g2:'#7e422c',ln:'#ffe9d0'},
 {id:'ucl',n:'⭐ UCL',g1:'#1b1230',g2:'#24173c',ln:'#e3c33c'}];
function tbPitch(){try{return localStorage.getItem('tbPitch')||'grass'}catch(e){return'grass'}}
function applyPitch(id){var ok=false,i;for(i=0;i<TBPT.length;i++)if(TBPT[i].id===id)ok=true;if(!ok)id='grass';
 ['pitch','mp'].forEach(function(x){var e=$(x);if(e)e.setAttribute('data-pt',id)});
 try{localStorage.setItem('tbPitch',id)}catch(e){}}
function panelPitch(){var cur=tbPitch(),h='<h3>Pitch theme</h3><div class="thg">';
 TBPT.forEach(function(t){h+='<button class="thb'+(t.id===cur?' on':'')+'" data-ptb="'+t.id+'"><span class="thv" style="background:linear-gradient(90deg,'+t.g1+' 0 50%,'+t.g2+' 50%);border-color:'+t.ln+'"></span>'+t.n+'</button>'});
 h+='</div><div class="hint" style="margin:6px 0 0">Tap a theme to apply it to both pitches.</div><div class="act"><button id="ptx">Close</button></div>';
 tbPanel(h);
 [].forEach.call($('ovlc').querySelectorAll('[data-ptb]'),function(b){b.onclick=function(){
  applyPitch(b.dataset.ptb);[].forEach.call($('ovlc').querySelectorAll('[data-ptb]'),function(x){x.className='thb'});
  b.className='thb on'}});
 $('ptx').onclick=tbClose}

/* ---------- 4) Day / night mode ---------- */
var TBM=[{id:'',t:'🌓 Auto'},{id:'dark',t:'🌙 Dark'},{id:'light',t:'☀️ Light'}];
function modeEff(){var t=document.documentElement.dataset.theme;if(t)return t;
 return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
function applyMode(m){if(m!=='dark'&&m!=='light')m='';
 if(m)document.documentElement.dataset.theme=m;else delete document.documentElement.dataset.theme;
 try{if(m)localStorage.setItem('tbTheme',m);else localStorage.removeItem('tbTheme')}catch(e){}
 var t='🌓 Auto',i;for(i=0;i<TBM.length;i++)if(TBM[i].id===m)t=TBM[i].t;
 $('bMode').textContent=t;
 var mt=document.querySelector('meta[name=theme-color]');
 if(mt)mt.setAttribute('content',modeEff()==='light'?'#f1f3ee':'#0e1a14')}

/* ---------- 4b) App theme: Classic + 3 R'MiM styles (each has light and dark) ----------
   <html data-style> = theme (none = Classic), <html data-theme> = mode (Auto/Dark/Light, section 4).
   The look itself lives in themes.css. Fonts of a style load from Google Fonts the first time
   that style is used (offline they fall back to the system font). */
var TBS=[{id:'',n:'Classic',d:'Original look'},{id:'nocturne',n:'Nocturne Bento',d:'Dark tiles, pastel accents'},
 {id:'terra',n:'Terra Retro',d:'Warm paper, flat retro tiles'},{id:'velvet',n:'Velvet Soft',d:'Soft purple, raised pills'}];
var TBSF={nocturne:'family=Space+Grotesk:wght@500;700',terra:'family=Outfit:wght@500;700;800&family=Nunito:wght@500;700',velvet:'family=Plus+Jakarta+Sans:wght@500;600;700'};
function tbStyle(){try{var v=localStorage.getItem('tbStyle');return TBSF[v]?v:''}catch(e){return''}}
function tbMeta(){var mt=document.querySelector('meta[name=theme-color]'),b=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
 if(mt&&b)mt.setAttribute('content',b)}
function applyStyle(id){if(!TBSF[id])id='';var r=document.documentElement;
 if(id)r.dataset.style=id;else delete r.dataset.style;
 try{if(id)localStorage.setItem('tbStyle',id);else localStorage.removeItem('tbStyle')}catch(e){}
 if(id&&!document.getElementById('tbf-'+id)){var l=document.createElement('link');l.id='tbf-'+id;l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?'+TBSF[id]+'&family=Vazirmatn:wght@400;500;700&display=swap';document.head.appendChild(l)}
 tbMeta()}
var tbApplyMode=applyMode;applyMode=function(m){tbApplyMode(m);tbMeta()};
function panelStyle(){var cur=tbStyle(),m0='';try{m0=localStorage.getItem('tbTheme')||''}catch(e){}
 var h='<h3>App theme</h3><div class="thg" style="grid-template-columns:1fr 1fr">';
 TBS.forEach(function(t){h+='<button class="thb'+(t.id===cur?' on':'')+'" data-stb="'+t.id+'"><span class="tpv" data-style="'+(t.id||'classic')+'" data-theme="'+modeEff()+'"><i></i><i></i><i></i><i></i></span>'+t.n+'<small>'+t.d+'</small></button>'});
 h+='</div><h3 style="margin:12px 0 6px">Mode</h3><div class="ptg" id="stm">';
 TBM.forEach(function(t){h+='<button data-stm="'+t.id+'" class="'+(t.id===m0?'on':'')+'">'+t.t+'</button>'});
 h+='</div><div class="hint" style="margin:6px 0 0">Every theme has a light and a dark mode. Auto follows your device.</div><div class="act"><button id="stx">Close</button></div>';
 tbPanel(h);
 [].forEach.call($('ovlc').querySelectorAll('[data-stb]'),function(b){b.onclick=function(){
  applyStyle(b.dataset.stb);[].forEach.call($('ovlc').querySelectorAll('[data-stb]'),function(x){x.className='thb'});b.className='thb on'}});
 [].forEach.call($('ovlc').querySelectorAll('[data-stm]'),function(b){b.onclick=function(){
  applyMode(b.dataset.stm);[].forEach.call($('ovlc').querySelectorAll('[data-stm]'),function(x){x.className=''});b.className='on';
  [].forEach.call($('ovlc').querySelectorAll('.tpv'),function(x){x.setAttribute('data-theme',modeEff())})}});
 $('stx').onclick=tbClose}

/* ---------- 5) Kit editor for every team (built-in or your own) ---------- */
var KITS0=null,KT={};
function tbKits(){try{return JSON.parse(localStorage.getItem('tbKits')||'{}')}catch(e){return{}}}
function mergeKits(){if(!KITS0)KITS0=JSON.parse(JSON.stringify(KITS));var k=tbKits(),n;for(n in k)KITS[n]=k[n]}
function kitOptions(sel){var g={club:'',nat:''};
 A.teams.forEach(function(t,i){g[t.kind==='nat'?'nat':'club']+='<option value="'+i+'"'+((t.team||'')===sel?' selected':'')+'>'+esc(t.team||'Team '+(i+1))+'</option>'});
 return '<optgroup label="Clubs">'+g.club+'</optgroup><optgroup label="National teams">'+g.nat+'</optgroup>'}
function kName(ix){var t=A.teams[ix];return t?(t.team||'Team '+(ix+1)):''}
function kitPrev(id,k){$(id).innerHTML='<svg viewBox="0 0 60 56" width="76" height="71">'+shirt(k[0],k[1],k[2]||'','10',19)+'</svg>'}
function kPat(id,k){[].forEach.call($(id).children,function(b){b.className=b.dataset.p===(k[2]||'')?'on':''})}
function panelKits(){var nm=(typeof MM==='function'&&V==='m')?MM().h.team:(s&&s.team)||'';
 var h='<h3>Team kits</h3><div class="hint" style="margin:0 0 8px">Set kit colors for any team — including teams you create yourself. The away kit is used automatically when colors clash.</div>'
 +'<select id="ktSel" class="ksel">'+kitOptions(nm)+'</select>'
 +'<div class="krow">'
 +'<div class="kcol"><h4>🏠 Home kit</h4><div class="kp" id="kph"></div><div class="crow"><span>Shirt</span><input type="color" id="kh1"><span>Trim</span><input type="color" id="kh2"></div><div class="ptg" id="khp"><button data-p="">Plain</button><button data-p="s">Stripes</button></div></div>'
 +'<div class="kcol"><h4>✈️ Away kit</h4><div class="kp" id="kpa"></div><div class="crow"><span>Shirt</span><input type="color" id="ka1"><span>Trim</span><input type="color" id="ka2"></div><div class="ptg" id="kap"><button data-p="">Plain</button><button data-p="s">Stripes</button></div></div>'
 +'</div><div class="act"><button class="pr" id="ktOk">Apply kits</button><button id="ktRst">Reset team</button><button id="ktx">Close</button></div>';
 tbPanel(h);
 KT={h:['#2563eb','#ffffff',''],a:['#f5f5f5','#2563eb','']};
 function fill(){var n=kName(+$('ktSel').value),ks=KITS[n]||kc(n);
  KT.h=ks[0].slice();KT.a=ks[1].slice();
  $('kh1').value=KT.h[0];$('kh2').value=KT.h[1];$('ka1').value=KT.a[0];$('ka2').value=KT.a[1];
  kPat('khp',KT.h);kPat('kap',KT.a);kitPrev('kph',KT.h);kitPrev('kpa',KT.a)}
 $('kh1').oninput=function(){KT.h[0]=this.value;kitPrev('kph',KT.h)};
 $('kh2').oninput=function(){KT.h[1]=this.value;kitPrev('kph',KT.h)};
 $('ka1').oninput=function(){KT.a[0]=this.value;kitPrev('kpa',KT.a)};
 $('ka2').oninput=function(){KT.a[1]=this.value;kitPrev('kpa',KT.a)};
 [].forEach.call($('khp').children,function(b){b.onclick=function(){KT.h[2]=b.dataset.p;kPat('khp',KT.h);kitPrev('kph',KT.h)}});
 [].forEach.call($('kap').children,function(b){b.onclick=function(){KT.a[2]=b.dataset.p;kPat('kap',KT.a);kitPrev('kpa',KT.a)}});
 $('ktSel').onchange=fill;
 $('ktOk').onclick=function(){var n=kName(+$('ktSel').value),ks=tbKits();ks[n]=[KT.h.slice(),KT.a.slice()];
  try{localStorage.setItem('tbKits',JSON.stringify(ks))}catch(e){}
  mergeKits();if(V==='m')rmAll();else renderPitch();toast('Kits saved for '+n+' ✓');tbClose()};
 $('ktRst').onclick=function(){var n=kName(+$('ktSel').value),ks=tbKits();delete ks[n];
  try{localStorage.setItem('tbKits',JSON.stringify(ks))}catch(e){}
  if(KITS0&&KITS0[n])KITS[n]=KITS0[n];else delete KITS[n];
  if(V==='m')rmAll();else renderPitch();toast('Kit reset to default');fill()};
 $('ktx').onclick=tbClose;
 fill()}

/* ---------- 6) Tactic files ---------- */
function tbFiles(){try{return JSON.parse(localStorage.getItem('tbFiles')||'[]')}catch(e){return[]}}
function tbFilesSave(fs){try{localStorage.setItem('tbFiles',JSON.stringify(fs));return true}catch(e){toast('Storage is full — delete a file');return false}}
function fdate(ts){var d=new Date(ts||Date.now());
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
function defFName(){var n=(typeof MM==='function'&&V==='m')?(MM().h.team||''):(s&&s.team)||'';return (n?n+' — ':'')+'tactics'}
function panelFiles(){var fs=tbFiles(),h='<h3>Tactic files</h3>'
 +'<div class="hint" style="margin:0 0 8px">Save your whole workspace (all teams and saved matches) as a file, and load it back any time.</div>'
 +'<div class="ed" style="margin-bottom:8px"><input id="fName" placeholder="File name" value="'+esc(defFName())+'"><button class="pr" id="fSave" style="flex:none">💾 Save</button></div>'
 +'<div class="flist">';
 if(!fs.length)h+='<div class="hint" style="margin:0">No saved files yet — save your current tactics first.</div>';
 fs.forEach(function(f,i){h+='<div class="frow"><div class="sp"><b>'+esc(f.n)+'</b><small>'+esc(f.d)+(f.tc?' · '+esc(f.tc):'')+'</small></div><button class="pr" data-fo="'+i+'">Open</button><button data-fr="'+i+'" aria-label="Rename">✎</button><button data-fx="'+i+'" aria-label="Delete">✕</button></div>'});
 h+='</div><div class="act"><button id="fNew">📄 New blank</button><button id="fExp">⬇ Export</button><button id="fImp">⬆ Import</button></div>'
 +'<input type="file" id="fImpF" accept="application/json,.json" hidden>';
 tbPanel(h);
 $('fSave').onclick=function(){var nm=($('fName').value||'').trim()||defFName(),fs=tbFiles();
  fs.unshift({id:'f'+Date.now(),n:nm,d:fdate(),tc:(A.teams||[]).length+' teams',j:JSON.stringify(A)});
  fs=fs.slice(0,12);
  if(tbFilesSave(fs)){toast('Saved “'+nm+'” ✓');panelFiles()}};
 [].forEach.call($('ovlc').querySelectorAll('[data-fo]'),function(b){b.onclick=function(){var f=tbFiles()[+b.dataset.fo];if(!f)return;
  if(!confirm('Open “'+f.n+'”? Your current unsaved work will be replaced.'))return;
  loadJson(f.j,'“'+f.n+'” loaded ✓')}});
 [].forEach.call($('ovlc').querySelectorAll('[data-fr]'),function(b){b.onclick=function(){var fs=tbFiles(),f=fs[+b.dataset.fr];if(!f)return;
  var nm=prompt('Rename file:',f.n);if(!nm)return;f.n=nm.slice(0,40);if(tbFilesSave(fs))panelFiles()}});
 [].forEach.call($('ovlc').querySelectorAll('[data-fx]'),function(b){b.onclick=function(){var fs=tbFiles(),i=+b.dataset.fx;if(!fs[i])return;
  if(!confirm('Delete “'+fs[i].n+'”?'))return;fs.splice(i,1);if(tbFilesSave(fs))panelFiles()}});
 $('fNew').onclick=function(){if(!confirm('Start a new blank file? Save your current work first if you need it.'))return;newBlank()};
 $('fExp').onclick=function(){var nm=(($('fName')&&$('fName').value)||defFName()||'tactics').replace(/[^a-z0-9]+/gi,'-').replace(/^-+|-+$/g,'')||'tactics';
  try{var b=new Blob([JSON.stringify(A)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');
   a.href=u;a.download=nm+'.json';document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(u);a.remove()},500);toast('Exported '+nm+'.json')}catch(e){toast('Could not export')}};
 $('fImp').onclick=function(){$('fImpF').click()};
 $('fImpF').onchange=function(){var fl=this.files&&this.files[0];if(!fl)return;var r=new FileReader();
  r.onload=function(){loadJson(r.result,'File imported ✓')};r.readAsText(fl);this.value=''}}
function loadJson(j,msg){var o;try{o=JSON.parse(j)}catch(e){o=null}
 if(!o||!o.teams){toast('This is not a valid tactic file');return}
 A=wrap(o);A.cur=Math.max(0,Math.min(A.cur||0,A.teams.length-1));A.ts=Date.now();
 s=A.teams[A.cur];sel=null;Sx=null;
 $('coach').value=s.coach||'';$('team').value=s.team||'';
 save();all();toast(msg||'Loaded');tbClose()}
function newBlank(){var xs=(A&&A.xs)?A.xs.slice():[];
 A=wrap({cur:0,ts:Date.now(),teams:[def()],seeded:1,sv:4,xs:xs});
 A.cur=0;A.ts=Date.now();s=A.teams[0];sel=null;Sx=null;
 $('coach').value='';$('team').value='';
 save();all();toast('New blank file started');tbClose()}

/* ---------- 7) Overlay panel helper ---------- */
function tbPanel(html){$('ovlc').innerHTML=html;$('ovl').hidden=false}
function tbClose(){$('ovl').hidden=true}

/* ---------- 8) Wire up + init ---------- */
$('bFiles').onclick=panelFiles;
$('bPitch').onclick=panelPitch;
$('bKits').onclick=panelKits;
$('bStyle').onclick=panelStyle;
$('bMode').onclick=function(){var cur='';try{var v=localStorage.getItem('tbTheme');if(v)cur=v}catch(e){}
 var i=-1,j;for(j=0;j<TBM.length;j++)if(TBM[j].id===cur)i=j;
 applyMode(TBM[(i+1)%TBM.length].id)};
$('ovl').onclick=function(e){if(e.target===this)tbClose()};
applyPitch(tbPitch());
applyStyle(tbStyle());
var tbInitMode='';try{tbInitMode=localStorage.getItem('tbTheme')||''}catch(e){}
applyMode(tbInitMode);
mergeKits();
renderPitch();
if(V==='m')rmAll();
