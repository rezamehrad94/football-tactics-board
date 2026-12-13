var F={'4-4-2':[4,4,2],'4-3-3':[4,3,3],'4-2-3-1':[4,2,3,1],'3-2-4-1':[3,2,4,1],'2-3-4-1':[2,3,4,1],'4-5-1':[4,5,1],'4-1-4-1':[4,1,4,1],'4-4-1-1':[4,4,1,1],'4-3-2-1':[4,3,2,1],'4-1-2-1-2':[4,1,2,1,2],'4-2-2-2':[4,2,2,2],'3-5-2':[3,5,2],'3-4-3':[3,4,3],'3-4-2-1':[3,4,2,1],'3-4-1-2':[3,4,1,2],'3-1-4-2':[3,1,4,2],'5-3-2':[5,3,2],'5-4-1':[5,4,1],'5-2-3':[5,2,3],'4-6-0':[4,6]};
var M={main:{t:'Starting XI',ic:'⚽',gk:90,top:14,k:'#12301f',nt:'Starting XI notes'},attack:{t:'Possession & Attack',ic:'⚡',gk:84,top:7,k:'#c2410c',nt:'Possession & attack notes'},defense:{t:'Defending',ic:'🛡',gk:93,top:34,k:'#1d4ed8',nt:'Defensive notes'}};
var KEY='tactic-board-v1',s,A,sel=null,DB=null,UID=null,dbt,arrowMode=false;
function mkR(){var r={},i;for(i=0;i<18;i++)r['p'+i]={n:'',u:String(i+1)};return r}
function mk(f){var pl=[],b=[],i;for(i=0;i<11;i++)pl.push('p'+i);for(i=11;i<18;i++)b.push('p'+i);return{f:f,note:'',pl:pl,b:b}}
function def(){
 return{coach:'',team:'',mode:'main',nid:18,r:mkR(),m:{main:mk('4-3-3'),attack:mk('3-4-3'),defense:mk('5-4-1')}}}
function load(){try{var r=localStorage.getItem(KEY);if(r){var o=JSON.parse(r);if(o&&o.teams)return o;if(o&&o.m){if(o.pl){Object.keys(o.m).forEach(function(k){var c=o.m[k];c.pl=JSON.parse(JSON.stringify(o.pl));c.b=JSON.parse(JSON.stringify(o.b||[]))});delete o.pl;delete o.b}return o}}}catch(e){}return def()}
function save(){A.ts=Date.now();var j=JSON.stringify(A);try{localStorage.setItem(KEY,j)}catch(e){}pushDb(j)}
function pushDb(j){if(!DB)return;clearTimeout(dbt);dbt=setTimeout(function(){DB.set({json:j,ts:A.ts}).then(function(){setSv('Saved to your account ✓')},function(){setSv('Saved on this device only')})},600)}
function setSv(t){var e=$('sv');if(e)e.textContent=t}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function $(id){return document.getElementById(id)}
function toast(t){var e=$('toast');e.textContent=t;e.className='toast show';clearTimeout(toast.h);toast.h=setTimeout(function(){e.className='toast'},1800)}
function pos(mode,f){var c=M[mode],rows=F[f],R=rows.length,bot=c.gk-19,a=[{x:50,y:c.gk}],r,i,n,y,x;
 for(r=0;r<R;r++){n=rows[r];y=R>1?bot-r*(bot-c.top)/(R-1):bot;
  for(i=0;i<n;i++){x=n<=3?(i+1)/(n+1)*100:12+i*76/(n-1);a.push({x:x,y:y})}}
 return a}
function lines(){if(isH())return mlinesH();return '<svg viewBox="0 0 68 88" preserveAspectRatio="none" fill="none" stroke="#ffffff99" stroke-width=".45"><rect x="2" y="2" width="64" height="84"/><line x1="2" y1="44" x2="66" y2="44"/><circle cx="34" cy="44" r="8"/><rect x="14" y="2" width="40" height="15"/><rect x="25" y="2" width="18" height="6"/><rect x="14" y="71" width="40" height="15"/><rect x="25" y="80" width="18" height="6"/><path d="M26 17a8 8 0 0 0 16 0M26 71a8 8 0 0 1 16 0"/></svg>'}
function renderTabs(){var h='';Object.keys(M).forEach(function(k){h+='<button data-m="'+k+'" class="'+(s.mode===k?'on':'')+'">'+M[k].ic+' '+M[k].t+'</button>'});$('tabs').innerHTML=h}
function renderFm(ns){var h='',cur=s.m[s.mode].f;Object.keys(F).forEach(function(k){h+='<button data-f="'+k+'" class="'+(cur===k?'on':'')+'">'+k+'</button>'});$('fm').innerHTML=h;
 var on=$('fm').querySelector('.on');if(!ns&&on&&on.scrollIntoView)try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}
/* ===== Pitch players =====
   One persistent <div> per player id. Changing mode only changes left/top (and opacity for
   anyone who is not in that mode's XI) of the SAME elements; the pitch is never rebuilt
   (except when another team is shown). Positions stay percentages of the pitch: defaults
   come from pos(), custom ones are stored per mode in m.cx. renderPitch(true) animates
   (mode change / Play); every other call (drag, orientation, resize...) is instant. */
var MOVE_MS=1000,PD={own:null,els:{}};
function mkEl(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function pitchBuild(p){p.innerHTML='';PD={own:s,els:{},ln:null,arS:null,arEl:null,t:0};
 p.style.setProperty('--mv',MOVE_MS+'ms');
 PD.lnEl=p.appendChild(document.createElement('span'));
 PD.tag=p.appendChild(document.createElement('div'));PD.tag.className='tag'}
function renderPitch(anim){hzS();var p=$('pitch'),m=s.m[s.mode],ps=pos(s.mode,m.f),rl=roles(m.f),
 fresh=PD.own!==s||!PD.lnEl||PD.lnEl.parentNode!==p,list=[],used={},seen={},ent=[],go,ln,ah,n;
 if(fresh)pitchBuild(p);
 go=anim===true&&!fresh;clearTimeout(PD.t);
 if(go){p.classList.add('tmv');void p.offsetWidth}
 /* 1) read: compute every target first (no DOM writes between layout reads) */
 m.pl.forEach(function(id,i){var q=(m.cx&&m.cx[i])||ps[i];if(!q)return;var k=seen[id]?id+'~'+i:id;seen[id]=1;used[k]=1;
  list.push({k:k,i:i,q:cs(q),ro:rl[i]||'',p:s.r[id]||{n:'',u:''},c:s.cap===id})});
 /* 2) write: pitch lines, formation tag, run arrows */
 ln=lines();if(ln!==PD.ln){PD.ln=ln;n=mkEl(ln);p.replaceChild(n,PD.lnEl);PD.lnEl=n}
 if(PD.tag.textContent!==m.f)PD.tag.textContent=m.f;
 /* 3) write: players (same elements, new left/top) */
 list.forEach(function(o){var el=PD.els[o.k],isNew=!el,cls='p'+(o.i===0?' gk':'')+(sel&&sel.t==='p'&&sel.i===o.i?' sel':''),
  h='<i class="kit"><svg viewBox="0 0 60 56" width="40" height="40">'+shirt(rc(o.ro),'#ffffff','',o.ro,14)+'</svg></i><u>'+esc(o.p.u||'')+'</u>'+(o.c?'<s class="cb">C</s>':'')+'<b>'+esc(o.p.n||'—')+'</b>';
  if(isNew){el=PD.els[o.k]=p.appendChild(document.createElement('div'));el.setAttribute('data-id',o.k)}
  if(go&&(isNew||el._out)){el.style.transition='none';cls+=' out';ent.push(el)}  /* arrives: jump while invisible, then fade in */
  el.className=cls;el._out=0;el.setAttribute('data-p',o.i);el.style.setProperty('--c',rc(o.ro));
  el.style.left=o.q.x+'%';el.style.top=o.q.y+'%';
  if(el._h!==h){el._h=h;el.innerHTML=h}});
 Object.keys(PD.els).forEach(function(k){var el=PD.els[k];if(used[k]||el._out)return;el._out=1;el.classList.add('out');el.removeAttribute('data-p')});
 if(ent.length){void p.offsetWidth;ent.forEach(function(el){el.style.transition='';el.classList.remove('out')})}
 ah=arrows(m);if(ah!==PD.arS){PD.arS=ah;if(PD.arEl)p.removeChild(PD.arEl);PD.arEl=ah?mkEl(ah):null;if(PD.arEl)p.insertBefore(PD.arEl,PD.tag.nextSibling)}
 if(go)PD.t=setTimeout(function(){p.classList.remove('tmv')},MOVE_MS+80)}
function renderBench(){var H={G:'',D:'',M:'',A:''};s.m[s.mode].b.forEach(function(id,i){var p=s.r[id]||{n:'',u:''},g=grp(p);H[g]+='<button class="b g'+g+(sel&&sel.t==='b'&&sel.i===i?' sel':'')+'" data-b="'+i+'"><em>'+esc(p.u||'')+'</em><span>'+esc(p.n||'—')+'</span>'+(s.cap===id?'<small class="cbd">C</small>':'')+'</button>'});
 var h='';[['G','Goalkeepers'],['D','Defenders'],['M','Midfielders'],['A','Forwards']].forEach(function(c){h+='<div class="bg"><h4>'+c[1]+'</h4><div class="bench">'+H[c[0]]+'<button class="b add" data-add="'+c[0]+'">+</button></div></div>'});$('bench').innerHTML=h}
function cur(){return sel?s.r[sel.t==='p'?s.m[s.mode].pl[sel.i]:s.m[s.mode].b[sel.i]]:null}
function renderEd(){var p=cur(),c=$('edcard');if(!p){c.hidden=true;return}
 c.hidden=false;$('edt').textContent=sel.t==='p'?(sel.i===0?'Goalkeeper':'Starter'):'Substitute';
 $('edn').value=p.n;$('edu').value=p.u;$('edg').value=grp(p);var cid=sel.t==='p'?s.m[s.mode].pl[sel.i]:s.m[s.mode].b[sel.i];$('ecp').textContent=s.cap===cid?'★ Captain (tap to remove)':'☆ Make captain';$('edx').hidden=sel.t!=='b';$('ea').hidden=sel.t!=='p';$('ea').textContent=arrowMode?'Now tap the pitch…':'Draw run arrow';var ar0=s.m[s.mode].ar;$('eac').hidden=!(sel.t==='p'&&ar0&&ar0[sel.i])}
function renderNote(){$('cm').hidden=s.mode==='main';$('note').value=s.m[s.mode].note;$('nt').textContent=M[s.mode].nt}
function all(){playStop();renderTeams();renderTabs();renderFm();renderPitch();renderBench();renderEd();renderNote()}
function tap(t,i){
 if(!sel){sel={t:t,i:i}}
 else if(sel.t===t&&sel.i===i){sel=null}
 else{swp(s,s.mode,sel.t,sel.i,t,i);sel=null;save();toast('Swapped ✓')}
 renderPitch();renderBench();renderEd()}
function setMode(k,play){var ch=k!==s.mode;s.mode=k;sel=null;save();renderTabs();renderFm(play);renderPitch(ch);renderBench();renderEd();renderNote()}
$('tabs').onclick=function(e){var b=e.target.closest('[data-m]');if(!b)return;playStop();setMode(b.dataset.m)};
/* ===== Play: Starting XI -> attacking/defending states -> Starting XI, one step every PLAY_GAP ms.
   Squads: main > attack > defense > main.  Match: main > home ball (home attacks, away defends)
   > away ball (home defends, away attacks) > main.
   Stops on any manual choice, when a drag starts, when the team changes, when you leave the
   screen or the page. Set PLAY_LOOP=true to repeat instead of stopping on the last step. */
var PLAY=null,PLAY_SEQ={t:['main','attack','defense','main'],m:['main','home','away','main']},PLAY_GAP=1800,PLAY_LOOP=false;
function playBtn(){[['t','bPlay'],['m','mPlay']].forEach(function(x){var b=$(x[1]),on=!!PLAY&&PLAY.v===x[0];if(!b)return;b.textContent=on?'■ Stop':'▶ Play';b.setAttribute('aria-pressed',on?'true':'false')})}
function playStop(){if(!PLAY)return;clearTimeout(PLAY.t);PLAY=null;playBtn()}
function playStep(){if(!PLAY)return;var q=PLAY_SEQ[PLAY.v],i=PLAY.i,last=q.length-1,v=PLAY.v;
 if(q[i]!==(v==='m'?MM().st:s.mode)){if(v==='m')setMatchSt(q[i]);else setMode(q[i],true)}
 if(i===last&&!PLAY_LOOP){playStop();return}
 PLAY.i=i===last?1:i+1;PLAY.t=setTimeout(playStep,PLAY_GAP)}
function playStart(v){playStop();PLAY={v:v,i:0,t:0};playBtn();playStep()}
$('bPlay').onclick=function(){if(PLAY&&PLAY.v==='t')playStop();else playStart('t')};
$('mPlay').onclick=function(){if(PLAY&&PLAY.v==='m')playStop();else playStart('m')};
$('nv').addEventListener('click',playStop);
document.addEventListener('visibilitychange',function(){if(document.hidden)playStop()});
addEventListener('pagehide',playStop);
$('fm').onclick=function(e){var b=e.target.closest('[data-f]');if(!b)return;var mm=s.m[s.mode];mm.f=b.dataset.f;mm.cx={};mm.ar={};save();renderFm();renderPitch()};
var dr=null;
$('pitch').addEventListener('pointerdown',function(e){var b=e.target.closest('[data-p]');if(!b)return;playStop();dr={i:+b.dataset.p,el:b,sx:e.clientX,sy:e.clientY,mv:false};try{b.setPointerCapture(e.pointerId)}catch(x){}});
$('pitch').addEventListener('pointermove',function(e){if(!dr)return;if(!dr.mv&&Math.abs(e.clientX-dr.sx)+Math.abs(e.clientY-dr.sy)<8)return;dr.mv=true;dr.el.classList.add('drag');var r=this.getBoundingClientRect();dr.x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));dr.y=Math.max(4,Math.min(96,(e.clientY-r.top)/r.height*100));dr.el.style.left=dr.x+'%';dr.el.style.top=dr.y+'%'});
$('pitch').addEventListener('pointerup',function(e){var d=dr;dr=null;var m=s.m[s.mode];if(d){d.el.classList.remove('drag');if(d.mv){m.cx=m.cx||{};m.cx[d.i]=sqi(d.x,d.y);save();renderPitch()}else{tap('p',d.i)}return}if(arrowMode&&sel&&sel.t==='p'){var r=this.getBoundingClientRect();m.ar=m.ar||{};m.ar[sel.i]=sqi((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);arrowMode=false;save();renderPitch();renderEd()}});
$('pitch').addEventListener('pointercancel',function(){dr=null;renderPitch()});
$('bench').onclick=function(e){var b=e.target.closest('[data-b]');if(b){tap('b',+b.dataset.b);return}
 if(e.target.closest('[data-add]')){var d=s.m[s.mode];if(Object.keys(s.r).length>=30){toast('Maximum 30 players per team');return}addPlayer(String(Object.keys(s.r).length+1),e.target.closest('[data-add]').dataset.add);save();renderBench()}};
$('edn').oninput=function(){var p=cur();if(!p)return;p.n=this.value;save();renderPitch();renderBench()};
$('edu').oninput=function(){var p=cur();if(!p)return;p.u=this.value.slice(0,3);save();renderPitch();renderBench()};
$('edc').onclick=function(){sel=null;renderPitch();renderBench();renderEd()};
$('edx').onclick=function(){if(sel&&sel.t==='b'){removePlayer(s.m[s.mode].b[sel.i]);sel=null;save();renderBench();renderEd()}};
$('coach').oninput=function(){s.coach=this.value;save()};
$('team').oninput=function(){s.team=this.value;save();renderTeams()};
$('note').oninput=function(){s.m[s.mode].note=this.value;save()};
$('cm').onclick=function(){var d=s.m[s.mode];if(s.mode==='main')return;if(!confirm("Replace this mode's players with the Starting XI?"))return;d.pl=JSON.parse(JSON.stringify(s.m.main.pl));d.b=JSON.parse(JSON.stringify(s.m.main.b));sel=null;save();renderPitch();renderBench();renderEd();toast('Players copied')};
$('cp').onclick=function(){var f=s.m[s.mode].f;Object.keys(s.m).forEach(function(k){s.m[k].f=f;s.m[k].cx={};s.m[k].ar={}});save();renderFm();renderPitch();toast(f+' applied to all modes')};
$('rs').onclick=function(){if(confirm('Clear this team?')){s=def();A.teams[A.cur]=s;sel=null;save();$('coach').value='';$('team').value='';all()}};
function showShare(t){var e=$('sht');e.value=t;$('sh').hidden=false;e.focus();e.select();try{e.setSelectionRange(0,99999)}catch(x){}}
$('shx').onclick=function(){$('sh').hidden=true};
$('shc').onclick=function(){var e=$('sht'),ok=false;e.focus();e.select();try{e.setSelectionRange(0,99999);ok=document.execCommand('copy')}catch(x){}if(ok){toast('Copied')}else if(navigator.clipboard){navigator.clipboard.writeText(e.value).then(function(){toast('Copied')},function(){toast('Select the text and copy it')})}else{toast('Select the text and copy it')}};
$('shs').onclick=function(){if(navigator.share){navigator.share({text:$('sht').value}).catch(function(){toast('Sharing is blocked here, use Copy')})}else{toast('Sharing is not available, use Copy')}};
$('share').onclick=function(){var t='🏟 '+(s.team||'Team')+' | Coach: '+(s.coach||'—')+'\n';
 Object.keys(M).forEach(function(k){var f=s.m[k].f,ps=s.m[k].pl.map(function(id){var q=s.r[id]||{n:'',u:''};return id===s.cap?{n:(q.n||'—')+' (C)',u:q.u}:q});t+='\n'+M[k].ic+' '+M[k].t+' ('+f+')\n';
  t+=ps.map(function(p){return (p.u?p.u+'. ':'')+(p.n||'—')}).join(', ')+'\n';if(s.m[k].note)t+='📝 '+s.m[k].note+'\n'});
 t+='\n🪑 Subs: '+Object.keys(M).map(function(k){return M[k].t+': '+s.m[k].b.map(function(id){return s.r[id]}).filter(function(p){return p&&p.n}).map(function(p){return p.u+'. '+p.n}).join(', ')}).join(' | ');
 showShare(t);if(true){}
 else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast('Copied')},function(){toast('Could not copy')})}};
var PM=null;
function G2(l){return l==='GK'?'G':/^(CB|LB|RB|LWB|RWB|LCB|RCB)$/.test(l)?'D':/^(DM|CM|AM|LM|RM)$/.test(l)?'M':'A'}
function grp(p){if(p.g)return p.g;if(!PM){PM={};[PRE,PRE2].forEach(function(L){L.forEach(function(x){(String(x).split('|')[5]||'').split(';').forEach(function(t){var a=t.split(' '),nm=/^\d+$/.test(a[1])?a.slice(2).join(' '):a.slice(1).join(' ');PM[nm]=G2(a[0])})})})}return PM[p.n]||'M'}
$('edg').onchange=function(){var p=cur();if(!p)return;p.g=this.value;save();renderBench()};
function mig(t){if(!t.r){t.r={};t.nid=1;var by={};Object.keys(t.m).forEach(function(k){var c=t.m[k];function f(p){var key=p.n?'n:'+p.n:'u:'+p.u;if(by[key])return by[key];var id='p'+(t.nid++);t.r[id]={n:p.n||'',u:p.u||''};by[key]=id;return id}c.pl=c.pl.map(f);c.b=c.b.map(f)})}
 Object.keys(t.r).forEach(function(id){Object.keys(t.m).forEach(function(k){var c=t.m[k];if(c.pl.indexOf(id)<0&&c.b.indexOf(id)<0)c.b.push(id)})})}
function addPlayer(u,g){var id='p'+(s.nid++);s.r[id]={n:'',u:u,g:g||'M'};Object.keys(s.m).forEach(function(k){s.m[k].b.push(id)})}
function removePlayer(id){Object.keys(s.m).forEach(function(k){var c=s.m[k],bi=c.b.indexOf(id),pi=c.pl.indexOf(id);if(bi>-1)c.b.splice(bi,1);if(pi>-1){var nd='p'+(s.nid++);s.r[nd]={n:'',u:''};c.pl[pi]=nd}});delete s.r[id]}
function roles(f){var rows=F[f],R=rows.length,a=['GK'],r,n,i,L=R>1&&rows[R-1]<=3,mc=L?R-2:R-1;
for(r=0;r<R;r++){n=rows[r];var l=[];
 if(r===0){l={2:['CB','CB'],3:['LCB','CB','RCB'],4:['LB','LCB','RCB','RB'],5:['LWB','LCB','CB','RCB','RWB']}[n]||[]}
 else if(r===R-1&&L){l={1:['ST'],2:['ST','ST'],3:['LW','ST','RW']}[n]}
 else{var k=mc<2?'C':(r===1?'D':(r===mc?'A':'C'));
  if(n<=2){for(i=0;i<n;i++)l.push({D:'DM',C:'CM',A:'AM'}[k])}
  else if(n===3){l=k==='A'?['LW','AM','RW']:k==='D'?['CM','DM','CM']:['CM','CM','CM']}
  else{for(i=0;i<n;i++)l.push(i===0?(k==='A'?'LW':'LM'):i===n-1?(k==='A'?'RW':'RM'):(k==='A'?'AM':'CM'))}}
 a=a.concat(l)}
return a}
function fam(r){return{LCB:'CB',RCB:'CB',LWB:'LB',RWB:'RB',LM:'LW',RM:'RW'}[r]||r}
function rc(r){return r==='GK'?'#facc15':/B$/.test(r)?'#2563eb':/^(LW|RW|ST)$/.test(r)?'#dc2626':'#16a34a'}
var RL={'CB-LB':4,'CB-RB':4,'LB-RB':5,'DM-CM':7,'CM-AM':7,'DM-AM':4,'AM-LW':5,'AM-RW':5,'AM-ST':5,'LW-RW':6,'LW-ST':5,'RW-ST':5,'CM-LW':3,'CM-RW':3,'LB-DM':3,'RB-DM':3,'LB-LW':3,'RB-RW':3,'CB-DM':3};
function score(a,b){if(a==='GK'||b==='GK')return a===b?100:-100;if(a===b)return 10;return RL[a+'-'+b]||RL[b+'-'+a]||1}
var PRE=[
'Manchester United||4-2-3-1|3-2-4-1|5-4-1|GK Lammens;RB Dalot;CB Yoro;CB L. Martínez;LB Shaw;DM Casemiro;DM Ugarte;RW Mbeumo;AM B. Fernandes;LW Cunha;ST Sesko;GK Bayındır;CB Maguire;CB Heaven;RB Mazraoui;LB Dorgu;CM Mainoo;RW Amad',
'Manchester City|Pep Guardiola|4-3-3|3-2-4-1|4-4-2|GK Donnarumma;RB Nunes;CB Dias;CB Gvardiol;LB Aït-Nouri;CM Rodri;CM Reijnders;CM B. Silva;RW Semenyo;ST Haaland;LW Doku;GK Trafford;CB Guéhi;CB Aké;RB Lewis;CM Foden;AM Cherki;ST Marmoush',
'Chelsea|Liam Rosenior|4-2-3-1|3-2-4-1|4-5-1|GK Sánchez;RB Gusto;CB Colwill;CB Chalobah;LB Cucurella;DM Caicedo;DM Enzo Fernández;RW Estêvão;AM Palmer;LW Pedro Neto;ST João Pedro;GK Jørgensen;CB Fofana;CB Badiashile;RB James;CM Lavia;LW Garnacho;ST Delap',
'Arsenal|Mikel Arteta|4-3-3|3-2-4-1|4-4-2|GK Raya;RB Timber;CB Saliba;CB Gabriel;LB Calafiori;CM Zubimendi;CM Rice;CM Ødegaard;RW Saka;ST Gyökeres;LW Martinelli;GK Kepa;CB Mosquera;RB White;LB Hincapié;CM Merino;AM Eze;ST Havertz',
'Liverpool|Arne Slot|4-2-3-1|3-2-4-1|4-5-1|GK Alisson;RB Frimpong;CB Konaté;CB Van Dijk;LB Kerkez;DM Gravenberch;DM Mac Allister;RW Salah;AM Wirtz;LW Gakpo;ST Ekitike;GK Mamardashvili;CB Gomez;RB Bradley;LB Robertson;CM Szoboszlai;CM Jones;ST Isak',
'Tottenham||4-2-3-1|2-3-4-1|4-5-1|GK Vicario;RB Porro;CB Romero;CB Van de Ven;LB Udogie;DM Palhinha;DM Bentancur;RW Kudus;AM Simons;LW Tel;ST Solanke;GK Kinský;CB Danso;RB Spence;LB Davies;CM Sarr;AM Maddison;ST Richarlison',
'Bayern Munich|Vincent Kompany|4-2-3-1|3-2-4-1|4-4-2|GK Neuer;RB Laimer;CB Upamecano;CB Tah;LB Davies;DM Kimmich;DM Pavlović;RW Olise;AM Musiala;LW Díaz;ST Kane;GK Urbig;CB Kim;RB Stanišić;LB Guerreiro;CM Goretzka;RW Gnabry;ST Jackson',
'Borussia Dortmund|Niko Kovač|4-2-3-1|3-2-4-1|4-4-2|GK Kobel;RB Ryerson;CB Schlotterbeck;CB Anton;LB Bensebaini;DM Nmecha;DM Sabitzer;RW Adeyemi;AM Brandt;LW Gittens;ST Guirassy;GK Meyer;CB Süle;RB Couto;LB Svensson;CM Can;AM Beier;ST Silva',
'AC Milan|Massimiliano Allegri|3-5-2|3-4-3|5-3-2|GK Maignan;CB Tomori;CB Pavlović;CB Gabbia;LW Leão;CM Fofana;CM Modrić;CM Rabiot;RW Saelemaekers;ST Pulisic;ST Giménez;GK Terracciano;LB Estupiñán;CM Ricci;CM Loftus-Cheek;RB Athekame;ST Nkunku;CB De Winter',
'Inter|Cristian Chivu|3-5-2|3-4-3|5-3-2|GK Sommer;CB Akanji;CB Pavard;CB Bastoni;LW Dimarco;CM Barella;CM Çalhanoğlu;CM Mkhitaryan;RW Dumfries;ST Lautaro;ST Thuram;GK J. Martínez;CB Acerbi;CB Bisseck;RB Darmian;CM Zielinski;CM Frattesi;ST Esposito',
'Juventus|Luciano Spalletti|4-2-3-1|3-4-2-1|5-4-1|GK Di Gregorio;RB Kalulu;CB Bremer;CB Kelly;LB Cambiaso;DM Locatelli;DM K. Thuram;RW Conceição;AM Koopmeiners;LW Yildiz;ST Vlahović;GK Perin;CB Gatti;LB Cabal;CM McKennie;CM Miretti;ST David;ST Openda',
'Napoli|Antonio Conte|4-1-4-1|3-4-3|4-5-1|GK Milinković-Savić;RB Di Lorenzo;CB Rrahmani;CB Buongiorno;LB Olivera;DM Lobotka;LW Neres;AM McTominay;AM De Bruyne;RW Politano;ST Højlund;GK Meret;CB Beukema;LB Spinazzola;RB Mazzocchi;CM Anguissa;LW Lang;ST Lucca',
'Roma|Gian Piero Gasperani|3-4-2-1|3-4-3|5-4-1|GK Svilar;CB Mancini;CB Ndicka;CB Hermoso;LW Wesley;CM Cristante;CM Koné;RW Çelik;AM Soulé;AM Dybala;ST Ferguson;GK Gollini;CB Ziółkowski;RB Rensch;LB Angeliño;CM Pisilli;LW El Shaarawy;ST Dovbyk',
'Como|Cesc Fàbregas|4-2-3-1|3-2-4-1|4-4-2|GK Butez;RB Vojvoda;CB Diego Carlos;CB Kempf;LB Valle;DM Perrone;DM Da Cunha;RW Strefezza;AM Nico Paz;LW J. Rodríguez;ST Douvikas;GK Reina;CB Smolčić;LB Moreno;AM Baturina;CM Caqueret;RW Fadera;ST Morata',
'Real Madrid|Álvaro Arbeloa|4-3-3|2-3-4-1|4-4-2|GK Courtois;RB Carvajal;CB Rüdiger;CB Militão;LB Carreras;CM Tchouaméni;CM Valverde;CM Bellingham;RW Mastantuono;ST Mbappé;LW Vinícius Jr;GK Lunin;CB Huijsen;CB Asencio;RB Alexander-Arnold;LB Mendy;CM Camavinga;AM Güler',
'Barcelona|Hansi Flick|4-2-3-1|2-3-4-1|4-4-2|GK J. García;RB Koundé;CB Cubarsí;CB Araújo;LB Balde;DM De Jong;DM Pedri;RW Yamal;AM Olmo;LW Raphinha;ST Lewandowski;GK Szczęsny;CB E. García;LB G. Martín;CM Casadó;AM Fermín;LW Rashford;ST Ferran',
'Atlético Madrid|Diego Simeone|4-4-2|3-5-2|5-4-1|GK Oblak;RB Molina;CB Giménez;CB Le Normand;LB Ruggeri;LW Almada;CM Koke;CM De Paul;RW G. Simeone;ST Álvarez;ST Griezmann;GK Musso;CB Hancko;RB Llorente;CM Barrios;CM Gallagher;LW Baena;ST Sørloth'];
