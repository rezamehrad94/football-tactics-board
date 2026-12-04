/* === Football Tactics Board - App Logic === */
/* Updated: Dec 3, 2026 */

(function(){
  'use strict';
  const { I18N, FORMATIONS, TEAMS } = window.FTB_DATA;

  // === State ===
  const state = {
    lang: localStorage.getItem('ftb-lang') || 'fa',
    theme: localStorage.getItem('ftb-theme') || 'dark',
    teamId: localStorage.getItem('ftb-team') || 'arg',
    kit: 'home',
    formation: null,  // set from team default on init
    orientation: localStorage.getItem('ftb-orient') || 'vertical',
    selected: null
  };

  // === DOM helpers ===
  const $ = id => document.getElementById(id);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if(cls) e.className = cls;
    if(html != null) e.innerHTML = html;
    return e;
  };

  // === i18n ===
  function t(key){
    const dict = I18N[state.lang] || I18N.fa;
    return dict[key] || key;
  }
  function applyI18n(){
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-lang', state.lang);
    document.querySelectorAll('[data-i18n]').forEach(n => {
      n.textContent = t(n.dataset.i18n);
    });
  }

  // === Theme ===
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  // === Shirt SVG generator (modern kits) ===
  // kit = { shirt, shorts, socks, pattern, secondary, accent }
  // pattern: solid | stripes-v | stripes-h | sash | halves | checker | gradient
  function shirtSVG(kit){
    if(!kit) kit = { shirt:'#888', secondary:'#fff', pattern:'solid', accent:'#fff' };
    const s = kit.shirt, sec = kit.secondary, acc = kit.accent;
    let body = '';
    const W = 60, H = 56;

    // Base shirt shape
    const shirtPath = 'M20 4 L8 10 L1 22 L10 27 L14 21 V52 H46 V21 L50 27 L59 22 L52 10 L40 4 Q30 12 20 4 Z';
    const rid = Math.random().toString(36).slice(2,8);

    if(kit.pattern === 'stripes-v'){
      body = `
        <defs><clipPath id="shclip-${rid}"><path d="${shirtPath}"/></clipPath></defs>
        <g clip-path="url(#shclip-${rid})"><path d="${shirtPath}" fill="${s}"/>
        <rect x="0" y="0" width="6" height="56" fill="${sec}" opacity=".85"/>
        <rect x="12" y="0" width="6" height="56" fill="${sec}" opacity=".85"/>
        <rect x="24" y="0" width="6" height="56" fill="${sec}" opacity=".85"/>
        <rect x="36" y="0" width="6" height="56" fill="${sec}" opacity=".85"/>
        <rect x="48" y="0" width="6" height="56" fill="${sec}" opacity=".85"/>
        </g>
      `;
    } else if(kit.pattern === 'stripes-h'){
      body = `
        <path d="${shirtPath}" fill="${s}"/>
        <path d="${shirtPath}" fill="${sec}" opacity=".7"/>
        <rect x="0" y="14" width="60" height="6" fill="${s}"/>
        <rect x="0" y="28" width="60" height="6" fill="${s}"/>
        <rect x="0" y="42" width="60" height="6" fill="${s}"/>
      `;
    } else if(kit.pattern === 'sash'){
      body = `
        <path d="${shirtPath}" fill="${s}"/>
        <path d="M5 50 L48 6 L55 13 L12 57 Z" fill="${sec}" opacity=".85"/>
      `;
    } else if(kit.pattern === 'halves'){
      body = `
        <defs><clipPath id="shh-${rid}"><path d="${shirtPath}"/></clipPath></defs>
        <g clip-path="url(#shh-${rid})">
          <path d="${shirtPath}" fill="${s}"/>
          <rect x="30" y="0" width="30" height="56" fill="${sec}"/>
        </g>
      `;
    } else if(kit.pattern === 'checker'){
      body = `
        <defs><clipPath id="shc-${rid}"><path d="${shirtPath}"/></clipPath></defs>
        <g clip-path="url(#shc-${rid})">
          <rect x="0" y="0" width="60" height="56" fill="${s}"/>
          ${[0,1,2,3,4,5,6].map(y =>
            [0,1,2,3,4,5].map(x =>
              (x+y)%2===0 ? `<rect x="${x*10}" y="${y*8}" width="10" height="8" fill="${sec}"/>` : ''
            ).join('')
          ).join('')}
        </g>
      `;
    } else if(kit.pattern === 'gradient'){
      body = `
        <defs><linearGradient id="shg-${rid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s}"/>
          <stop offset="100%" stop-color="${sec}"/>
        </linearGradient></defs>
        <path d="${shirtPath}" fill="url(#shg-${rid})"/>
      `;
    } else {
      body = `<path d="${shirtPath}" fill="${s}"/>`;
    }

    // Collar / accent trim
    const collar = `<path d="M20 4 Q30 12 40 4" fill="none" stroke="${acc}" stroke-width="1.5"/>`;
    // Sleeve accents
    const sleeves = `
      <path d="M8 10 L1 22 L10 27 L14 21 Z" fill="${acc}" opacity=".25"/>
      <path d="M52 10 L59 22 L50 27 L46 21 Z" fill="${acc}" opacity=".25"/>
    `;

    return `<svg viewBox="0 0 60 56" xmlns="http://www.w3.org/2000/svg" class="kit-svg">
      ${body}${sleeves}${collar}
    </svg>`;
  }

  // === Field lines ===
  function fieldLinesSVG(orientation){
    // Vertical: pitch is 68 wide × 105 tall (in field units)
    // Horizontal: pitch is 105 wide × 68 tall
    if(orientation === 'horizontal'){
      return `<svg viewBox="0 0 105 68" preserveAspectRatio="none" class="lines" fill="none" stroke="${cssVar('--pitch-line')}" stroke-width=".25">
        <rect x="2" y="2" width="101" height="64"/>
        <line x1="52.5" y1="2" x2="52.5" y2="66"/>
        <circle cx="52.5" cy="34" r="9.15"/>
        <circle cx="52.5" cy="34" r=".4" fill="${cssVar('--pitch-line')}"/>
        <rect x="2" y="20.5" width="16.5" height="27"/>
        <rect x="2" y="27.5" width="5.5" height="13"/>
        <rect x="86.5" y="20.5" width="16.5" height="27"/>
        <rect x="97.5" y="27.5" width="5.5" height="13"/>
        <path d="M18.5 24 a 9.15 9.15 0 0 1 0 20"/>
        <path d="M86.5 24 a 9.15 9.15 0 0 0 0 20"/>
        <path d="M2 18 h 5.5 v 32 h -5.5"/>
        <path d="M103 18 h -5.5 v 32 h 5.5"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 68 105" preserveAspectRatio="none" class="lines" fill="none" stroke="${cssVar('--pitch-line')}" stroke-width=".3">
      <rect x="2" y="2" width="64" height="101"/>
      <line x1="2" y1="52.5" x2="66" y2="52.5"/>
      <circle cx="34" cy="52.5" r="9.15"/>
      <circle cx="34" cy="52.5" r=".5" fill="${cssVar('--pitch-line')}"/>
      <rect x="20.5" y="2" width="27" height="16.5"/>
      <rect x="27.5" y="2" width="13" height="5.5"/>
      <rect x="20.5" y="86.5" width="27" height="16.5"/>
      <rect x="27.5" y="97.5" width="13" height="5.5"/>
      <path d="M44 18.5 a 9.15 9.15 0 0 0 -20 0"/>
      <path d="M44 86.5 a 9.15 9.15 0 0 1 -20 0"/>
      <path d="M18 2 v 5.5 h 32 v -5.5"/>
      <path d="M18 103 v -5.5 h 32 v 5.5"/>
    </svg>`;
  }

  function cssVar(name){
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#fff';
  }

  // === Render: team selector ===
  function renderTeamSelect(){
    const sel = $('teamSelect');
    sel.innerHTML = '';
    Object.keys(TEAMS).forEach(id => {
      const tm = TEAMS[id];
      const o = el('option');
      o.value = id;
      o.textContent = `${tm.flag} ${tm.name[state.lang]} · ${tm.short}`;
      if(id === state.teamId) o.selected = true;
      sel.appendChild(o);
    });
  }

  // === Render: kit selector swatches ===
  function renderKitSwatches(){
    const team = TEAMS[state.teamId];
    ['home','away','third'].forEach(k => {
      const sw = $('kit' + k.charAt(0).toUpperCase() + k.slice(1));
      if(sw && team.kits[k]){
        const kt = team.kits[k];
        sw.style.background = `linear-gradient(135deg, ${kt.shirt} 50%, ${kt.secondary} 50%)`;
      }
    });
  }

  // === Render: formation buttons ===
  function renderFormationButtons(){
    const cont = $('formationButtons');
    cont.innerHTML = '';
    Object.keys(FORMATIONS).forEach(f => {
      const b = el('button');
      b.textContent = f;
      b.dataset.formation = f;
      if(f === state.formation) b.classList.add('on');
      b.onclick = () => {
        state.formation = f;
        renderFormationButtons();
        renderPitch();
        renderBench();
      };
      cont.appendChild(b);
    });
  }

  // === Render: coach ===
  function renderCoach(){
    const team = TEAMS[state.teamId];
    $('coachName').textContent = team.coach[state.lang];
  }

  // === Render: pitch with players ===
  function renderPitch(){
    const team = TEAMS[state.teamId];
    const formation = FORMATIONS[state.formation];
    const pitch = $('pitch');
    pitch.setAttribute('data-orientation', state.orientation);

    let html = fieldLinesSVG(state.orientation);
    html += `<div class="field-tag">${state.formation} · ${team.short}</div>`;

    const dims = state.orientation === 'horizontal' ? '105 × 68 m' : '68 × 105 m';
    $('fieldMeta').textContent = `${t(state.orientation === 'horizontal' ? 'horizontal' : 'vertical')} · ${dims}`;

    const starters = team.starters;
    const kit = team.kits[state.kit];

    starters.forEach((p, i) => {
      const pos = formation[i];
      if(!pos) return;

      let xPct, yPct;
      if(state.orientation === 'horizontal'){
        // Rotate 90°: vertical (x, y) → horizontal (100-y, x)
        xPct = (100 - pos.y);
        yPct = pos.x;
      } else {
        xPct = pos.x;
        yPct = pos.y;
      }

      const sel = state.selected && state.selected.type === 'starter' && state.selected.idx === i;
      html += `
        <div class="player ${i===0?'gk':''} ${sel?'sel':''}" data-starter="${i}" style="left:${xPct}%;top:${yPct}%">
          ${shirtSVG(kit)}
          <span class="num">${p.num}</span>
          <span class="name">${p.name[state.lang]}</span>
        </div>
      `;
    });

    pitch.innerHTML = html;

    pitch.querySelectorAll('[data-starter]').forEach(node => {
      node.addEventListener('click', () => {
        const idx = +node.dataset.starter;
        state.selected = state.selected && state.selected.type === 'starter' && state.selected.idx === idx
          ? null : { type:'starter', idx };
        renderPitch();
        renderBench();
      });
    });
  }

  // === Render: bench ===
  function renderBench(){
    const team = TEAMS[state.teamId];
    const grid = $('benchGrid');
    grid.innerHTML = '';

    const groups = {
      GK: { items:[], title: t('benchGK') },
      DEF: { items:[], title: t('benchDEF') },
      MID: { items:[], title: t('benchMID') },
      FWD: { items:[], title: t('benchFWD') }
    };

    const roleToGroup = role => {
      if(role === 'GK') return 'GK';
      if(['CB','LB','RB','LWB','RWB'].includes(role)) return 'DEF';
      if(['DM','CM','CAM','LM','RM'].includes(role)) return 'MID';
      if(['LW','RW','ST','CF'].includes(role)) return 'FWD';
      return 'MID';
    };

    team.bench.forEach((p, i) => {
      const g = roleToGroup(p.role);
      groups[g].items.push({ player:p, idx:i });
    });

    const order = ['GK','DEF','MID','FWD'];
    const kit = team.kits[state.kit];

    order.forEach(key => {
      const g = groups[key];
      if(!g.items.length) return;
      const title = el('div', 'bench-section-title', g.title);
      grid.appendChild(title);
      g.items.forEach(({player, idx}) => {
        const sel = state.selected && state.selected.type === 'bench' && state.selected.idx === idx;
        const card = el('div', `bench-card ${sel?'sel':''}`);
        card.innerHTML = `
          <span class="num">${player.num}</span>
          <span class="kit-mini">${shirtSVG(kit)}</span>
          <span class="name">${player.name[state.lang]}</span>
          <span class="role">${player.role}</span>
        `;
        card.onclick = () => {
          state.selected = state.selected && state.selected.type === 'bench' && state.selected.idx === idx
            ? null : { type:'bench', idx };
          renderBench();
          renderPitch();
        };
        grid.appendChild(card);
      });
    });
  }

  // === Render: tactics notes ===
  function renderNotes(){
    const team = TEAMS[state.teamId];
    $('tacticsNotes').textContent = team.notes[state.lang];
  }

  // === Render: all ===
  function renderAll(){
    applyI18n();
    applyTheme();
    renderTeamSelect();
    renderKitSwatches();
    renderCoach();
    renderFormationButtons();
    renderPitch();
    renderBench();
    renderNotes();
  }

  // === Switch team ===
  function switchTeam(id){
    state.teamId = id;
    state.formation = TEAMS[id].formation;
    state.selected = null;
    localStorage.setItem('ftb-team', id);
    renderAll();
  }

  // === Wire up events ===
  function wire(){
    $('langToggle').onclick = () => {
      state.lang = state.lang === 'fa' ? 'en' : 'fa';
      localStorage.setItem('ftb-lang', state.lang);
      renderAll();
    };

    $('themeToggle').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ftb-theme', state.theme);
      applyTheme();
      renderPitch();
    };

    $('teamSelect').onchange = e => switchTeam(e.target.value);

    document.querySelectorAll('.kit-btn').forEach(b => {
      b.onclick = () => {
        state.kit = b.dataset.kit;
        document.querySelectorAll('.kit-btn').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        renderPitch();
        renderBench();
      };
    });

    $('orientationToggle').onclick = () => {
      state.orientation = state.orientation === 'vertical' ? 'horizontal' : 'vertical';
      localStorage.setItem('ftb-orient', state.orientation);
      document.querySelectorAll('[data-i18n="vertical"], [data-i18n="horizontal"]').forEach(n => {
        n.hidden = n.dataset.i18n !== state.orientation;
      });
      renderPitch();
    };
    document.querySelectorAll('[data-i18n="vertical"], [data-i18n="horizontal"]').forEach(n => {
      n.hidden = n.dataset.i18n !== state.orientation;
    });
  }

  // === Init ===
  function init(){
    state.formation = TEAMS[state.teamId].formation;
    wire();
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
