/* Revision app — static, hash-routed, localStorage-backed.
   Same shell as AMC. All content comes from data.js (window.APP_DATA);
   with an empty chapters list the app shows its empty state. */
(function () {
  'use strict';

  var D = window.APP_DATA || {};
  var APP = D.app || { id: 'app', name: 'App', subtitle: '' };
  var NS = (APP.id || 'app') + '.v1.';
  var RATES = [1, 1.25, 1.5, 1.57, 2];
  var CHAPTERS = D.chapters || [];

  var app = document.getElementById('app');
  var barTitle = document.getElementById('barTitle');
  var barBack = document.getElementById('barBack');
  var barHome = document.getElementById('barHome');
  var dock = document.getElementById('dock');
  var dockOpen = document.getElementById('dockOpen');
  var dockToggle = document.getElementById('dockToggle');
  var dockTitle = dock.querySelector('.docktitle');
  var dockTime = dock.querySelector('.docktime');

  /* ---------------- storage ---------------- */
  function get(k, d) {
    try {
      var v = localStorage.getItem(NS + k);
      return v === null ? d : JSON.parse(v);
    } catch (e) { return d; }
  }
  function set(k, v) {
    try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {}
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtDur(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.round(t % 60);
    if (s === 60) { m += 1; s = 0; }
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function content(id) {
    var c = D[id];
    return (c && typeof c === 'object' && c.id) ? c : null;
  }

  var ICONS = {
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h9a2 2 0 0 1 2 2v9"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.4l2.4 2.4 4.6-5"/></svg>',
    audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4" height="6.5" rx="1.6"/><rect x="17" y="13.5" width="4" height="6.5" rx="1.6"/></svg>'
  };

  /* ---------------- audio players (persist across routes) ---------------- */
  var rate = get('rate', 1);
  if (RATES.indexOf(rate) < 0) rate = 1;

  var mediaHost = document.getElementById('mediaHost');
  var sets = {};        // chapter id -> players
  var order = [];       // every player ever created, in creation order

  function makePlayer(chId, l) {
    var el = new Audio();
    el.preload = 'metadata';
    el.src = l.src;
    el.playbackRate = rate;
    el.setAttribute('playsinline', '');
    if (mediaHost) mediaHost.appendChild(el);   // stays in the document across routes
    var p = { id: l.id, chId: chId, lesson: l, el: el, ui: null, resumeAt: null, lastSave: 0,
      hash: l.hash || null };   // the route its own player lives on
    wire(p);
    return p;
  }

  function playersFor(chId) {
    if (sets[chId]) return sets[chId];
    var C = content(chId);
    var lessons = (C && C.lessons) || [];
    var list = lessons.map(function (l) { return makePlayer(chId, l); });
    sets[chId] = list;
    order = order.concat(list);
    return list;
  }

  function allPlayers() { return order; }

  window.addEventListener('pagehide', function () {
    allPlayers().forEach(function (p) { p.lastSave = 0; savePos(p); });
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) allPlayers().forEach(function (p) { p.lastSave = 0; savePos(p); });
  });

  function savePos(p) {
    var now = Date.now();
    if (now - p.lastSave < 3000) return;
    p.lastSave = now;
    set('audio.' + p.chId + '.' + p.id, Math.floor(p.el.currentTime || 0));
  }

  function wire(p) {
    var el = p.el;

    el.addEventListener('loadedmetadata', function () {
      if (p.resumeAt === null) {
        var saved = get('audio.' + p.chId + '.' + p.id, 0);
        if (saved > 5 && (!el.duration || saved < el.duration - 8)) {
          try { el.currentTime = saved; } catch (e) {}
          p.resumeAt = saved;
        }
      }
      paint(p);
    });

    el.addEventListener('timeupdate', function () { savePos(p); paint(p); paintDock(); sessionPos(p); });

    el.addEventListener('play', function () {
      allPlayers().forEach(function (o) { if (o !== p) o.el.pause(); });
      paint(p); paintDock(); sessionOn(p);
    });

    el.addEventListener('pause', function () {
      p.lastSave = 0; savePos(p);
      paint(p); paintDock(); sessionState();
    });

    el.addEventListener('ended', function () {
      set('audio.' + p.chId + '.' + p.id, 0);
      p.resumeAt = null;
      paint(p); paintDock(); sessionNone();
    });

    el.addEventListener('error', function () { paint(p); });
  }

  /* ---------------- lock screen and headphones (Media Session) ----------------
     The <audio> elements live in #mediaHost for the life of the page, so a
     lecture keeps playing when the route changes. Safari keeps an <audio>
     element playing when the screen locks (video and Web Audio do not), and
     the session below puts the lecture on the lock screen and wires its
     buttons to this player. */
  var lastActive = null;   // the lecture the lock screen and headset act on
  var lastPosAt = 0;

  function lectureMeta(p) {
    var C = content(p.chId) || {};
    var mod = '';
    var mods = (C.learning && C.learning.modules) || [];
    for (var i = 0; i < mods.length && !mod; i++) {
      var ls = mods[i].lectures || [];
      for (var j = 0; j < ls.length; j++) {
        if (ls[j].id === p.id) { mod = mods[i].name || ''; break; }
      }
    }
    var part = '';
    var parts = C.parts || [];
    for (var k = 0; k < parts.length; k++) {
      if ((p.hash || '').indexOf('#/' + p.chId + '/' + parts[k].id) === 0) { part = parts[k].en || ''; break; }
    }
    return {
      title: p.lesson.title || p.lesson.topic || '',
      artist: [C.en || APP.name, mod].filter(Boolean).join(' · '),
      album: [part, C.ar || ''].filter(Boolean).join(' · ') || APP.name
    };
  }

  function sessionOn(p) {
    lastActive = p;
    if (!('mediaSession' in navigator)) return;
    try {
      if (window.MediaMetadata) {
        var m = lectureMeta(p);
        navigator.mediaSession.metadata = new MediaMetadata({
          title: m.title,
          artist: m.artist,
          album: m.album,
          artwork: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
          ]
        });
      }
      navigator.mediaSession.playbackState = 'playing';
    } catch (e) {}
    sessionPos(p, true);
  }

  function sessionState() {
    if (!('mediaSession' in navigator)) return;
    var cur = playing();
    try { navigator.mediaSession.playbackState = cur ? 'playing' : 'paused'; } catch (e) {}
    if (cur) sessionPos(cur, true);
  }

  function sessionNone() {
    if (!('mediaSession' in navigator)) return;
    if (playing()) return;
    try { navigator.mediaSession.playbackState = 'none'; } catch (e) {}
  }

  function sessionPos(p, force) {
    if (!('mediaSession' in navigator)) return;
    var ms = navigator.mediaSession;
    if (!ms.setPositionState) return;
    var now = Date.now();
    if (!force && now - lastPosAt < 1000) return;
    var el = p.el;
    var dur = el.duration;
    if (!isFinite(dur) || dur <= 0) return;
    lastPosAt = now;
    try {
      ms.setPositionState({
        duration: dur,
        position: clamp(el.currentTime || 0, 0, dur),
        playbackRate: el.playbackRate || 1
      });
    } catch (e) {}
  }

  function sessionTarget() { return playing() || lastActive; }

  (function wireSession() {
    if (!('mediaSession' in navigator)) return;
    var ms = navigator.mediaSession;
    function on(a, fn) { try { ms.setActionHandler(a, fn); } catch (e) {} }
    on('play', function () {
      var p = sessionTarget();
      if (!p) return;
      var r = p.el.play();
      if (r && r.catch) r.catch(function () {});
      sessionState();
    });
    on('pause', function () {
      var p = sessionTarget();
      if (p) p.el.pause();
      sessionState();
    });
    on('stop', function () {
      var p = sessionTarget();
      if (p) p.el.pause();
      sessionState();
    });
    on('seekbackward', function (d) {
      var p = sessionTarget();
      if (!p) return;
      seekBy(p, -((d && d.seekOffset) || 20));
      sessionPos(p, true);
    });
    on('seekforward', function (d) {
      var p = sessionTarget();
      if (!p) return;
      seekBy(p, ((d && d.seekOffset) || 20));
      sessionPos(p, true);
    });
    on('seekto', function (d) {
      var p = sessionTarget();
      if (!p || !d || typeof d.seekTime !== 'number') return;
      try { p.el.currentTime = d.seekTime; } catch (e) {}
      set('audio.' + p.chId + '.' + p.id, Math.floor(d.seekTime));
      paint(p);
      sessionPos(p, true);
    });
  })();

  function paint(p) {
    var ui = p.ui;
    if (!ui) return;
    var el = p.el;
    var dur = (isFinite(el.duration) && el.duration > 0) ? el.duration : 0;
    var t = el.currentTime || 0;
    var pct = dur ? clamp((t / dur) * 100, 0, 100) : 0;
    ui.fill.style.width = pct + '%';
    ui.knob.style.left = pct + '%';
    ui.cur.textContent = fmt(t);
    ui.dur.textContent = dur ? fmtDur(dur) : p.lesson.dur;
    if (dur && ui.durChip) ui.durChip.textContent = fmtDur(dur);
    ui.play.textContent = el.paused ? '▶' : '❚❚';
    ui.play.setAttribute('aria-label', el.paused ? 'تشغيل' : 'إيقاف مؤقت');
    ui.seek.setAttribute('aria-valuenow', String(Math.round(pct)));
    ui.seek.setAttribute('aria-valuetext', fmt(t) + ' من ' + (dur ? fmtDur(dur) : p.lesson.dur));
    ui.chips.forEach(function (c) {
      c.setAttribute('aria-pressed', parseFloat(c.getAttribute('data-rate')) === el.playbackRate ? 'true' : 'false');
    });
    if (p.resumeAt !== null && !el.paused) {
      ui.resume.hidden = true;
    } else if (p.resumeAt !== null) {
      ui.resume.hidden = false;
      ui.rtext.textContent = 'رجّعتك لـ ' + fmt(p.resumeAt);
    } else {
      ui.resume.hidden = true;
    }
  }

  function toggle(p) {
    if (p.el.paused) {
      var r = p.el.play();
      if (r && r.catch) r.catch(function () {});
    } else {
      p.el.pause();
    }
  }

  function seekBy(p, d) {
    var el = p.el;
    var dur = (isFinite(el.duration) && el.duration > 0) ? el.duration : 0;
    var t = (el.currentTime || 0) + d;
    if (t < 0) t = 0;
    if (dur && t > dur) t = dur;
    try { el.currentTime = t; } catch (e) {}
    set('audio.' + p.chId + '.' + p.id, Math.floor(t));
    if (p.resumeAt !== null && t < p.resumeAt - 2) p.resumeAt = null;
    paint(p);
  }

  function setRatio(p, ratio) {
    var el = p.el;
    var dur = (isFinite(el.duration) && el.duration > 0) ? el.duration : 0;
    if (!dur) return;
    var t = clamp(ratio, 0, 1) * dur;
    try { el.currentTime = t; } catch (e) {}
    set('audio.' + p.chId + '.' + p.id, Math.floor(t));
    paint(p);
  }

  function setRate(r) {
    rate = r;
    set('rate', r);
    allPlayers().forEach(function (p) {
      try { p.el.playbackRate = r; } catch (e) {}
      paint(p);
    });
  }

  /* ---------------- dock ---------------- */
  function playing() {
    var all = allPlayers();
    for (var i = 0; i < all.length; i++) if (!all[i].el.paused) return all[i];
    return null;
  }

  function paintDock() {
    var cur = playing();
    var parts = route();
    // the dock shows only when the lecture is playing away from its own page
    var onOwn = cur && (cur.hash ? location.hash === cur.hash
      : (parts[0] === cur.chId && (parts.length === 1 || parts[1] === 'lesson')));
    if (cur && !onOwn) {
      dock.hidden = false;
      document.body.classList.add('has-dock');
      dockTitle.textContent = cur.lesson.title;
      dockTime.textContent = fmt(cur.el.currentTime || 0);
      dockToggle.textContent = '❚❚';
      dockToggle.setAttribute('aria-label', 'إيقاف مؤقت');
    } else {
      dock.hidden = true;
      document.body.classList.remove('has-dock');
    }
  }

  dockToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    var cur = playing();
    if (cur) { cur.el.pause(); }
    paintDock();
  });

  dockOpen.addEventListener('click', function () {
    var cur = playing();
    if (cur && cur.hash) location.hash = cur.hash;
    else if (cur && cur.chId) location.hash = '#/' + cur.chId;
    else location.hash = '#/';
  });

  /* ---------------- router ---------------- */
  function route() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var q = raw.split('?')[0];
    return q.split('/').filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
  }

  function setBar(title, showBack) {
    barTitle.textContent = title;
    barBack.hidden = !showBack;
    barHome.hidden = !showBack;
  }

  function nav(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function parentHash() {
    var p = route();
    if (!p.length) return '#/';
    if (p.length > 1) return '#/' + p.slice(0, p.length - 1).join('/');   // one level back
    return '#/';
  }

  // The in-app back does exactly what the phone's back gesture does.
  var navCount = 0;
  barBack.addEventListener('click', function () {
    if (navCount > 0) history.back();
    else nav(parentHash());
  });
  barHome.addEventListener('click', function () { nav('#/'); });

  window.addEventListener('hashchange', function () { navCount++; render(); });

  /* ---------------- shared fragments ---------------- */
  function chapterHead(ch) {
    return '<div class="chead"><h1>' + esc(ch.en) + '</h1>' +
      '<span class="ar">' + esc(ch.ar) + '</span>' +
      (ch.pages ? '<span class="pages">' + ch.pages + ' صفحة</span>' : '') + '</div>';
  }

  function tabsHtml(chId, active) {
    var items = [
      ['lesson', 'الدرس', '#/' + chId],
      ['cards', 'الكروت', '#/' + chId + '/cards'],
      ['exam', 'الامتحان', '#/' + chId + '/exam'],
      ['summary', 'الملخص', '#/' + chId + '/summary']
    ];
    return '<nav class="tabs">' + items.map(function (it) {
      return '<a class="tab" href="' + it[2] + '"' + (it[0] === active ? ' aria-current="page"' : '') + '>' + it[1] + '</a>';
    }).join('') + '</nav>';
  }

  function soonRow(icon, label) {
    return '<div class="soon-row"><span class="ic">' + icon + '</span><span>' + label + '</span>' +
      '<span class="tag">قريبًا</span></div>';
  }

  function emptyBox(cap, big) {
    return '<div class="soon-box">' +
      '<div class="big">' + esc(big) + '</div>' +
      '<div class="cap">' + cap + '</div>' +
      '<div style="margin-top:14px">' +
      soonRow(ICONS.audio, 'الدروس الصوتية') +
      soonRow(ICONS.doc, 'ملخص الفصل') +
      soonRow(ICONS.cards, 'الكروت') +
      soonRow(ICONS.check, 'الامتحان') +
      '</div></div>';
  }


  /* ---------------- home ---------------- */
  function homeSub(ch) {
    if (ch.sub) return ch.sub;
    var C = content(ch.id);
    if (!C) return '';
    if (C.parts && C.parts.length) {
      var n = C.parts.length;
      var head = n === 2 ? 'جزئين' : (n === 3 ? 'تلات أجزاء' : n + ' أجزاء');
      return head + ': ' + C.parts.map(function (p) { return p.en; }).join(' و ');
    }
    var ex = get('exam.' + ch.id, null);
    var pos = get('cards.' + ch.id + '.pos', 0);
    if (ex && ex.finished && C.exam && C.exam.length) {
      return 'امتحانك: ' + scoreOf(C.exam, ex) + ' من ' + C.exam.length;
    }
    if (pos > 0 && C.cards && C.cards.length) {
      return 'واقف عند كارت ' + (pos + 1) + ' من ' + C.cards.length;
    }
    return '';
  }

  function renderHome() {
    setBar(APP.name, false);
    var html = '<div class="hero"><h1>' + esc(APP.name) + '</h1></div>';

    if (!CHAPTERS.length) {
      html += emptyBox('', '0');
    } else {
      var ready = CHAPTERS.filter(function (c) { return c.ready; }).length;
      html += '<ul class="chapters">';

      CHAPTERS.forEach(function (ch) {
        var sub = homeSub(ch);
        html += '<li><a class="chap ' + (ch.ready ? 'ready' : 'soon') + '" href="#/' + ch.id + '">' +
          '<div class="body"><div class="nm">' + esc(ch.en) + '</div>' +
          '<div class="ar">' + esc(ch.ar) + '</div>' +
          (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') +
          '</div>' +
          '<div class="meta">' + (ch.pages ? '<span class="pages">' + ch.pages + ' صفحة</span>' : '') +
          '<span class="badge">' + esc(ch.badge || (ch.ready ? 'جاهز' : 'قريبًا')) + '</span></div>' +
          '</a></li>';
      });

      html += '</ul>';
    }

    app.innerHTML = html;
  }

  /* ---------------- chapter: lesson ---------------- */
  function playerHtml(l) {
    var chips = RATES.map(function (r) {
      return '<button class="spd" type="button" data-rate="' + r + '" aria-pressed="' + (r === rate) + '">' + r + '×</button>';
    }).join('');
    return '<section class="player" data-pid="' + l.id + '">' +
      '<div class="phead"><div><div class="ptitle">' + esc(l.title) + '</div>' +
      '<div class="psub">' + esc(l.desc) + '</div></div>' +
      '<div class="pdur">' + esc(l.dur) + '</div></div>' +
      '<div class="seek" role="slider" tabindex="0" aria-label="مقدّم التشغيل — ' + esc(l.title) + '" ' +
      'aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
      '<div class="track"><div class="fill"></div><div class="knob"></div></div></div>' +
      '<div class="times"><span class="tcur">0:00</span><span class="tdur">' + esc(l.dur) + '</span></div>' +
      '<div class="controls">' +
      '<button class="cbtn" type="button" data-act="back" aria-label="ارجع 20 ثانية">−20</button>' +
      '<button class="cbtn play" type="button" data-act="toggle" aria-label="تشغيل">▶</button>' +
      '<button class="cbtn" type="button" data-act="fwd" aria-label="قدّم 20 ثانية">+20</button>' +
      '</div>' +
      '<div class="speeds"><span class="lbl">السرعة</span>' + chips + '</div>' +
      '<div class="resume" hidden><span class="rtext"></span>' +
      '<button class="rbtn" type="button" data-act="zero">من الأول</button></div>' +
      '</section>';
  }

  function sixHtml(C) {
    if (!C.six || !C.six.length) return '';
    return '<h2 class="sec">الأسئلة الستة اللي الدرس خلص بيها</h2>' +
      '<p class="hint">نفس الأسئلة اللي في آخر الصوت. جاوبهم قبل ما تسمع الجزء التاني.</p>' +
      '<ol class="six">' + C.six.map(function (q, i) {
        return '<li><span class="n">' + (i + 1) + '</span><span class="t">' + esc(q) + '</span></li>';
      }).join('') + '</ol>';
  }

  function continueHtml(ch, C) {
    var ex = get('exam.' + ch.id, null);
    var qs = C.exam || [];
    var cards = C.cards || [];
    var examSub = (ex && ex.finished && qs.length)
      ? ('نتيجتك ' + scoreOf(qs, ex) + ' من ' + qs.length)
      : (qs.length + ' سؤال، تصحيح فوري');
    var pos = get('cards.' + ch.id + '.pos', 0);
    var cardsSub = pos > 0 ? ('واقف عند كارت ' + (pos + 1) + ' من ' + cards.length) : (cards.length + ' كارت');
    var base = '#/' + ch.id;
    return '<h2 class="sec">كمّل الفصل</h2>' +
      '<div class="rows">' +
      '<a class="row" href="' + base + '/summary"><span class="ic">' + ICONS.doc + '</span><span class="rt"><b>ملخص الفصل</b>' +
      '<span>' + (C.summary ? C.summary.pages + ' صفحات PDF، عربي' : 'لسه بينزل') + '</span></span><span class="go">›</span></a>' +
      '<a class="row" href="' + base + '/cards"><span class="ic">' + ICONS.cards + '</span><span class="rt"><b>الكروت</b>' +
      '<span>' + esc(cardsSub) + '</span></span><span class="go">›</span></a>' +
      '<a class="row" href="' + base + '/exam"><span class="ic">' + ICONS.check + '</span><span class="rt"><b>الامتحان</b>' +
      '<span>' + esc(examSub) + '</span></span><span class="go">›</span></a>' +
      '</div>';
  }

  function renderLesson(ch, C) {
    setBar('الدرس · ' + ch.en, true);
    var lessons = C.lessons || [];
    var html = tabsHtml(ch.id, 'lesson') + chapterHead(ch);

    if (!lessons.length) {
      html += '<h2 class="sec">الدرس الصوتي</h2>' +
        '<p class="hint">لسه مفيش دروس صوتية في الشابتر ده.</p>' +
        emptyBox('أول ما ينزل الصوت، هتلاقيه هنا.', '0');
    } else {
      html += '<h2 class="sec">الدرس الصوتي</h2>' +
        '<p class="hint">' + (lessons.length > 1
          ? 'جزئين، بالمصري. أول ما تشغّل واحد، التاني بيقف لوحده.'
          : 'بالمصري. أول ما تشغّل جزء، التاني بيقف لوحده.') + '</p>' +
        lessons.map(playerHtml).join('') +
        sixHtml(C) + continueHtml(ch, C);
    }

    app.innerHTML = html;
    if (lessons.length) mountPlayers(ch.id);
  }

  function mountPlayers(chId, explicit) {
    var list = explicit || playersFor(chId);
    list.forEach(function (p) { p.ui = null; });
    var secs = app.querySelectorAll('.player');
    Array.prototype.forEach.call(secs, function (sec) {
      var p = byId(list, sec.getAttribute('data-pid'));
      if (!p) return;
      var ui = {
        root: sec,
        fill: sec.querySelector('.fill'),
        knob: sec.querySelector('.knob'),
        cur: sec.querySelector('.tcur'),
        dur: sec.querySelector('.tdur'),
        durChip: sec.querySelector('.pdur'),
        play: sec.querySelector('[data-act="toggle"]'),
        seek: sec.querySelector('.seek'),
        chips: Array.prototype.slice.call(sec.querySelectorAll('.spd')),
        resume: sec.querySelector('.resume'),
        rtext: sec.querySelector('.rtext')
      };
      p.ui = ui;

      sec.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('button') : null;
        if (!b) return;
        var act = b.getAttribute('data-act');
        var r = b.getAttribute('data-rate');
        if (r) { setRate(parseFloat(r)); return; }
        if (act === 'toggle') toggle(p);
        else if (act === 'back') seekBy(p, -20);
        else if (act === 'fwd') seekBy(p, 20);
        else if (act === 'zero') {
          try { p.el.currentTime = 0; } catch (e) {}
          p.resumeAt = null;
          set('audio.' + p.chId + '.' + p.id, 0);
          paint(p);
        }
      });

      var dragging = false;
      function ratioAt(clientX) {
        var r = sec.querySelector('.track').getBoundingClientRect();
        if (!r.width) return 0;
        return (clientX - r.left) / r.width;
      }
      ui.seek.addEventListener('pointerdown', function (ev) {
        dragging = true;
        try { ui.seek.setPointerCapture(ev.pointerId); } catch (e) {}
        setRatio(p, ratioAt(ev.clientX));
      });
      ui.seek.addEventListener('pointermove', function (ev) {
        if (dragging) setRatio(p, ratioAt(ev.clientX));
      });
      ui.seek.addEventListener('pointerup', function (ev) {
        dragging = false;
        try { ui.seek.releasePointerCapture(ev.pointerId); } catch (e) {}
      });
      ui.seek.addEventListener('pointercancel', function () { dragging = false; });
      ui.seek.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
          ev.preventDefault();
          seekBy(p, ev.key === 'ArrowLeft' ? -5 : 5);
        }
      });

      paint(p);
    });
  }

  /* ---------------- cards ---------------- */
  function renderCards(ch, C) {
    setBar('الكروت · ' + ch.en, true);
    var CARDS = C.cards || [];
    var n = CARDS.length;

    if (!n) {
      app.innerHTML = tabsHtml(ch.id, 'cards') + chapterHead(ch) +
        emptyBox('لسه مفيش كروت في الشابتر ده.', '0');
      return;
    }

    var i = clamp(get('cards.' + ch.id + '.pos', 0) | 0, 0, n - 1);
    var revealed = false;

    app.innerHTML = tabsHtml(ch.id, 'cards') +
      '<div class="cbar"><span id="pos"></span><b id="pct"></b></div>' +
      '<div class="cprog"><i id="cprogfill"></i></div>' +
      '<div class="flash" id="flash" role="button" tabindex="0" aria-live="polite"></div>' +
      '<p class="hint center" id="chint">دوس على الكارت تشوف الإجابة</p>' +
      '<div class="nav2"><button class="navbtn" id="prev" type="button">السابق</button>' +
      '<button class="navbtn gold" id="next" type="button">التالي</button></div>' +
      '<p class="hint center small" id="ctail">مكانك محفوظ: لو قفلت التطبيق وفتحته تاني هتكمل من نفس الكارت.</p>';

    var flash = document.getElementById('flash');
    var pos = document.getElementById('pos');
    var pct = document.getElementById('pct');
    var fill = document.getElementById('cprogfill');
    var prev = document.getElementById('prev');
    var next = document.getElementById('next');
    var chint = document.getElementById('chint');
    var ctail = document.getElementById('ctail');

    function draw() {
      var c = CARDS[i];
      flash.innerHTML = '<div class="fq">' + esc(c.front) + '</div>' +
        (revealed
          ? '<div class="fa">' + esc(c.back) + '</div>'
          : '<div class="tap">اضغط على الكارت للإجابة</div>');
      pos.textContent = 'كارت ' + (i + 1) + ' من ' + n;
      pct.textContent = Math.round(((i + 1) / n) * 100) + '%';
      fill.style.width = ((i + 1) / n * 100) + '%';
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      chint.textContent = revealed ? 'دوس تاني تقلب الكارت' : 'دوس على الكارت تشوف الإجابة';
      if (i === n - 1) {
        chint.innerHTML = 'دي آخر كارت. <a href="#/' + ch.id + '/exam">افتح الامتحان</a> واختبر نفسك.';
      }
      set('cards.' + ch.id + '.pos', i);
    }

    function flip() { revealed = !revealed; draw(); }

    flash.addEventListener('click', flip);
    flash.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); flip(); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); step(1); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); step(-1); }
    });
    function step(d) {
      var nx = clamp(i + d, 0, n - 1);
      if (nx !== i) { i = nx; revealed = false; draw(); }
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });

    draw();
    ctail.hidden = false;
  }

  /* ---------------- exam ---------------- */
  function loadExam(chId) {
    var s = get('exam.' + chId, null);
    if (!s || typeof s !== 'object') s = {};
    if (!s.answers || typeof s.answers !== 'object') s.answers = {};
    if (typeof s.index !== 'number') s.index = 0;
    s.finished = !!s.finished;
    return s;
  }
  function saveExam(chId, s) { set('exam.' + chId, s); }
  function scoreOf(qs, s) {
    var c = 0;
    qs.forEach(function (q) { if (s.answers[q.id] === q.correct) c++; });
    return c;
  }

  function renderExam(ch, C) {
    setBar('الامتحان · ' + ch.en, true);
    var QS = C.exam || [];

    if (!QS.length) {
      app.innerHTML = tabsHtml(ch.id, 'exam') + chapterHead(ch) +
        emptyBox('لسه مفيش امتحان في الشابتر ده.', '0');
      return;
    }

    var s = loadExam(ch.id);
    if (s.finished) return renderResults(ch, C, s);

    var n = QS.length;
    s.index = clamp(s.index, 0, n - 1);
    app.innerHTML = tabsHtml(ch.id, 'exam') +
      '<div class="cbar"><span id="qpos"></span><b id="qscore"></b></div>' +
      '<div class="cprog"><i id="eprog"></i></div>' +
      '<div id="qbody"></div>' +
      '<div class="nav2"><button class="navbtn" id="prev" type="button">السابق</button>' +
      '<button class="navbtn gold" id="next" type="button">التالي</button></div>';

    var body = document.getElementById('qbody');
    var qpos = document.getElementById('qpos');
    var qscore = document.getElementById('qscore');
    var eprog = document.getElementById('eprog');
    var prev = document.getElementById('prev');
    var next = document.getElementById('next');

    function draw() {
      var q = QS[s.index];
      var answered = Object.prototype.hasOwnProperty.call(s.answers, String(q.id));
      var picked = answered ? s.answers[q.id] : -1;
      var opts = q.options.map(function (o, k) {
        var cls = 'opt', mark = '';
        if (answered) {
          if (k === q.correct) { cls += ' ok'; mark = ' ✓'; }
          else if (k === picked) { cls += ' bad'; mark = ' ✕'; }
        }
        return '<button class="' + cls + '" type="button" data-k="' + k + '"' +
          (answered ? ' disabled' : '') + '>' + esc(o) + '<span class="mk">' + mark + '</span></button>';
      }).join('');

      var why = '';
      if (answered) {
        var right = picked === q.correct;
        why = '<div class="why ' + (right ? 'good' : 'bad') + '">' +
          '<span class="verdict">' + (right ? 'صح' : 'غلط — الصح: ' + esc(q.options[q.correct])) + '</span>' +
          esc(q.why) + '</div>';
      }

      body.innerHTML = '<div class="qtext">' + esc(q.question) + '</div>' + opts + why;
      qpos.textContent = 'سؤال ' + (s.index + 1) + ' من ' + n;
      qscore.textContent = 'نتيجتك: ' + scoreOf(QS, s);
      eprog.style.width = (((s.index + (answered ? 1 : 0)) / n) * 100) + '%';
      prev.disabled = s.index === 0;
      next.disabled = !answered;
      next.textContent = (s.index === n - 1) ? 'النتيجة' : 'التالي';

      Array.prototype.forEach.call(body.querySelectorAll('.opt'), function (b) {
        b.addEventListener('click', function () {
          var k = parseInt(b.getAttribute('data-k'), 10);
          if (Object.prototype.hasOwnProperty.call(s.answers, String(q.id))) return;
          s.answers[q.id] = k;
          saveExam(ch.id, s);
          draw();
        });
      });
    }

    prev.addEventListener('click', function () {
      if (s.index > 0) { s.index--; saveExam(ch.id, s); draw(); }
    });
    next.addEventListener('click', function () {
      var q = QS[s.index];
      if (!Object.prototype.hasOwnProperty.call(s.answers, String(q.id))) return;
      if (s.index === n - 1) { s.finished = true; saveExam(ch.id, s); renderResults(ch, C, s); }
      else { s.index++; saveExam(ch.id, s); draw(); }
    });

    draw();
  }

  function renderResults(ch, C, s) {
    setBar('النتيجة · ' + ch.en, true);
    var QS = C.exam || [];
    var n = QS.length;
    var correct = scoreOf(QS, s);
    var pct = Math.round((correct / n) * 100);
    var missed = QS.filter(function (q) { return s.answers[q.id] !== q.correct; });

    var msg = pct === 100 ? 'كلهم صح. الشابتر ده تمام.'
      : pct >= 85 ? 'ممتاز. راجع اللي فاتك بس.'
      : pct >= 60 ? 'كويس. اللي فاتك محتاج مراجعة سريعة.'
      : 'راجع الكروت تاني، وبعدها أعيد الامتحان.';

    var html = tabsHtml(ch.id, 'exam') +
      '<div class="scorebig">' + correct + ' <span>من ' + n + '</span></div>' +
      '<div class="scoreline">' + pct + '% · ' + (n - missed.length) + ' صح، ' + missed.length + ' غلط</div>' +
      '<div class="verdictmsg">' + esc(msg) + '</div>';

    if (missed.length) {
      html += '<div class="missed"><h3>اللي فاتك</h3>';
      missed.forEach(function (q) {
        var picked = s.answers[q.id];
        html += '<div class="mcard">' +
          '<div class="mq">' + esc(q.question) + '</div>' +
          '<div class="ma you">إجابتك: ' + esc(q.options[picked] || '—') + '</div>' +
          '<div class="ma right">الصح: ' + esc(q.options[q.correct]) + '</div>' +
          '<div class="mw">' + esc(q.why) + '</div>' +
          '</div>';
      });
      html += '</div>';
    }

    html += '<button class="primary" id="restart" type="button">أعد الامتحان</button>' +
      '<a class="ghost" href="#/' + ch.id + '/cards">ارجع للكروت</a>' +
      '<p class="hint center small">نتيجتك وإجاباتك محفوظة. لو قفلت التطبيق وفتحته هتلاقيها زي ما هي.</p>';

    app.innerHTML = html;
    document.getElementById('restart').addEventListener('click', function () {
      saveExam(ch.id, { answers: {}, index: 0, finished: false });
      renderExam(ch, C);
    });
  }

  /* ---------------- summary ---------------- */
  function renderSummary(ch, C) {
    setBar('الملخص · ' + ch.en, true);
    var s = C.summary;

    if (!s || !s.images || !s.images.length) {
      app.innerHTML = tabsHtml(ch.id, 'summary') + chapterHead(ch) +
        emptyBox('لسه مفيش ملخص في الشابتر ده.', '0');
      return;
    }

    var grid = s.images.map(function (src, i) {
      return '<a class="ptile" href="' + esc(s.pdf) + '#page=' + (i + 1) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(src) + '" alt="صفحة ' + (i + 1) + '" loading="lazy" width="760" height="1075">' +
        '<span class="pnum">' + (i + 1) + '</span></a>';
    }).join('');

    app.innerHTML = tabsHtml(ch.id, 'summary') +
      '<h2 class="sec">ملخص الفصل</h2>' +
      '<p class="hint">' + s.pages + ' صفحات، عربي من اليمين للشمال. دوس على أي صفحة تفتحها بحجمها الكامل، وتعمل زوم بإيدك.</p>' +
      '<a class="primary" href="' + esc(s.pdf) + '" target="_blank" rel="noopener">افتح الملخص كامل (PDF)</a>' +
      '<div class="pages-grid">' + grid + '</div>';
  }

  /* ---------------- Text Books ---------------- */
  // A book is a list of chapters. Learning is the chapter as text, Teaching is
  // that chapter's questions with the answer and the reason for each option.
  // No player and no duration here: nothing is voiced yet.
  var tbSets = {};
  function tbPlayers(book, c) {
    var key = book.id + '/' + c.id;
    if (tbSets[key]) return tbSets[key];
    var l = { id: 'tb-' + book.id + '-' + c.id, src: c.audio.src,
      title: c.audio.title || (c.n + '. ' + c.en),
      desc: c.audio.desc || 'الشابتر كامل بالصوت',
      dur: c.audio.dur || '',
      hash: '#/textbooks/' + book.id + '/learning/' + c.id };
    tbSets[key] = [makePlayer('textbooks', l)];
    return tbSets[key];
  }

  function tbData() { return D.textbooks || null; }
  function tbBook(id) {
    var T = tbData(), bs = (T && T.books) || [];
    for (var i = 0; i < bs.length; i++) if (bs[i].id === id) return bs[i];
    return null;
  }
  function tbChap(book, id) {
    var cs = (book && book.chapters) || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return null;
  }
  function tbHead(en, ar) {
    return '<div class="chead"><h1>' + esc(en) + '</h1>' +
      (ar ? '<span class="ar">' + esc(ar) + '</span>' : '') + '</div>';
  }
  function renderTextbooks(p) {
    var T = tbData();
    if (!T || !T.books || !T.books.length) { renderNotFound(); return; }
    if (!p[1]) {
      setBar(T.en, true);
      var html = tbHead(T.en, T.ar) + '<ul class="chapters">';
      T.books.forEach(function (b) {
        var n = (b.chapters || []).length;
        html += '<li><a class="chap ready" href="#/textbooks/' + b.id + '">' +
          '<div class="body"><div class="nm">' + esc(b.en) + '</div>' +
          '<div class="ar">' + esc(b.ar) + '</div>' +
          '<div class="sub">' + (n === 1 ? 'شابتر واحد جاهز' : n === 2 ? 'شابترين جاهزين' : n === 3 ? 'تلات شباتر جاهزة' : n === 4 ? 'أربع شباتر جاهزة' : n === 5 ? 'خمس شباتر جاهزة' : n === 6 ? 'ست شباتر جاهزة' : n === 7 ? 'سبع شباتر جاهزة' : n === 8 ? 'تمن شباتر جاهزة' : n === 9 ? 'تسع شباتر جاهزة' : n === 10 ? 'عشر شباتر جاهزة' : n === 11 ? 'إحداشر شابتر جاهز' : n === 12 ? 'اتناشر شابتر جاهز' : n === 13 ? 'تلاتاشر شابتر جاهز' : n === 14 ? 'أربعتاشر شابتر جاهز' : n === 15 ? 'خمستاشر شابتر جاهز' : n + ' شابتر جاهز') + '</div></div>' +
          '<div class="meta"><span class="badge">جاهز</span></div></a></li>';
      });
      app.innerHTML = '<div class="tb">' + html + '</ul></div>';
      return;
    }
    var book = tbBook(p[1]);
    if (!book) { renderNotFound(); return; }
    if (!p[2]) {
      setBar(book.en, true);
      var h2 = tbHead(book.en, book.ar) + '<ul class="chapters">';
      (book.parts || []).forEach(function (pt) {
        h2 += '<li><a class="chap ' + (pt.ready ? 'ready' : 'soon') + '" href="#/textbooks/' + book.id + '/' + pt.id + '">' +
          '<div class="body"><div class="nm">' + esc(pt.en) + '</div></div>' +
          '<div class="meta"><span class="badge">' + (pt.ready ? 'جاهز' : 'فاضي') + '</span></div></a></li>';
      });
      app.innerHTML = '<div class="tb">' + h2 + '</ul></div>';
      return;
    }
    var part = null;
    (book.parts || []).forEach(function (x) { if (x.id === p[2]) part = x; });
    if (!part) { renderNotFound(); return; }
    if (!p[3]) {
      setBar(part.en + ' · ' + book.en, true);
      if (part.id === 'teaching') { app.innerHTML = tbHead(book.en, book.ar) + '<p class="hint">فاضي.</p>'; return; }
      var h3 = tbHead(book.en, book.ar) + '<ul class="chapters">';
      (book.chapters || []).forEach(function (c) {
        var qn = (c.questions || []).length, cn = (c.cards || []).length;
        h3 += '<li><a class="chap ready" href="#/textbooks/' + book.id + '/' + part.id + '/' + c.id + '">' +
          '<div class="body"><div class="nm">' + c.n + '. ' + esc(c.en) + '</div>' +
          '<div class="ar">' + esc(c.ar) + '</div></div>' +
          (qn || cn ? '<div class="meta"><span class="badge">' + (qn ? qn + ' أسئلة' : '') + (qn && cn ? ' · ' : '') + (cn ? cn + ' كروت' : '') + '</span></div>' : '') +
          '</a></li>';
      });
      app.innerHTML = '<div class="tb">' + h3 + '</ul></div>';
      return;
    }
    var c = tbChap(book, p[3]);
    if (!c) { renderNotFound(); return; }
    if (part.id === 'teaching') {
      setBar('Teaching · ' + c.n, true);
      app.innerHTML = tbHead(c.n + '. ' + c.en, c.ar) + '<p class="hint">فاضي.</p>';
      return;
    }
    setBar(book.en + ' · ' + c.n, true);
    var plist = null;
    var phtml = '';
    if (c.audio && c.audio.src) {
      plist = tbPlayers(book, c);
      phtml = playerHtml(plist[0].lesson);
    }
    var out = tbHead(c.n + '. ' + c.en, c.ar) + phtml + '<div class="ptxt md">' + c.html + '</div>';
    var qs = c.questions || [];
    qs.forEach(function (q, i) {
      out += '<details class="ptext"><summary>س' + (i + 1) + '. ' + esc(q.q) + '</summary>' +
        '<div class="ptxt">' +
        '<ul>' + q.opts.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '<p><b>الإجابة: ' + esc(q.ans) + '</b></p>' +
        '<p>' + esc(q.why) + '</p>' +
        '<p><b>وليه الباقي غلط</b></p>' +
        '<ul>' + q.others.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '</div></details>';
    });
    var cards = c.cards || [];
    if (cards.length) {
      out += '<h4 class="sh">كروت الشابتر</h4><div class="cards">';
      cards.forEach(function (k, i) {
        out += '<details class="ptext"><summary>كارت ' + (i + 1) + '. ' + esc(k.q) + '</summary>' +
          '<div class="ptxt"><p>' + esc(k.a) + '</p></div></details>';
      });
      out += '</div>';
    }
    app.innerHTML = '<div class="tb">' + out + '</div>';
    if (plist) mountPlayers('textbooks', plist);
  }

  /* ---------------- chapter made of parts ---------------- */
  function renderParts(ch, C) {
    setBar(ch.en, true);
    var html = chapterHead(ch) +
      '<p class="lead">اختار الجزء.</p>' +
      '<ul class="chapters">';
    C.parts.forEach(function (p) {
      html += '<li><a class="chap ' + (p.ready ? 'ready' : 'soon') + '" href="#/' + ch.id + '/' + p.id + '">' +
        '<div class="body"><div class="nm">' + esc(p.en) + '</div>' +
        (p.ar ? '<div class="ar">' + esc(p.ar) + '</div>' : '') +
        '</div>' +
        '<div class="meta"><span class="badge">' + (p.ready ? 'جاهز' : 'فاضي') + '</span></div>' +
        '</a></li>';
    });
    html += '</ul>';
    app.innerHTML = html;
  }

  function renderPart(ch, C, part, cap) {
    setBar(part.en + ' · ' + ch.en, true);
    app.innerHTML = chapterHead(ch) +
      '<h2 class="sec">' + esc(part.en) + '</h2>' +
      '<div class="soon-box">' +
      '<div class="big">0</div>' +
      (cap ? '<div class="cap">' + esc(cap) + '</div>' : '') +
      '</div>';
  }

  /* ---------------- Paul Marino: the lecture library ---------------- */
  // Hours and minutes, kept in separate boxes so the numbers never reorder
  // against the Arabic letters around them.
  function hm(seconds) {
    var h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60);
    if (m === 60) { h += 1; m = 0; }
    var out = [];
    // under an hour, the exact minutes and seconds are worth keeping
    if (!h) {
      var s = Math.round(seconds - m * 60);
      if (s === 60) { m += 1; s = 0; }
      return '<span class="hm"><b>' + m + '</b><span>:</span><b>' + (s < 10 ? '0' + s : s) + '</b></span>';
    }
    out.push('<b>' + h + '</b><span>س</span>');
    out.push('<b>' + (m < 10 ? '0' + m : m) + '</b><span>د</span>');
    return '<span class="hm">' + out.join('') + '</span>';
  }
  function lecCount(n) {
    if (n === 1) return 'محاضرة واحدة';
    if (n === 2) return 'محاضرتين';
    if (n >= 3 && n <= 10) return n + ' محاضرات';
    return n + ' محاضرة';
  }
  function modSeconds(m) {
    return (m.lectures || []).reduce(function (s, l) { return s + (l.seconds || 0); }, 0);
  }
  // How much of a module is voiced. A module that is only part recorded shows
  // "1 من 3" so nobody reads its length as what is ready today; the length it
  // shows is the index total, the same as every module that is not finished.
  function voicedCount(m) {
    return (m.lectures || []).filter(function (l) { return !!l.src; }).length;
  }
  function modCount(m) {
    var n = (m.lectures || []).length, v = voicedCount(m);
    return (v > 0 && v < n) ? v + ' من ' + n : lecCount(n);
  }
  function modSub(m) {
    var sum = (m.lectures || []).reduce(function (s, l) {
      return s + (l.idx != null ? l.idx : (l.seconds || 0));
    }, 0);
    return hm(sum);
  }

  // The script sits behind a tap, word for word, the same way it does in AMC.
  // A script is either plain voiced text (renal) or markdown already rendered to
  // HTML when the app was built (gastro); the rendered one goes in as it is.
  function scriptHtml(modId, n) {
    var S = window.ICU_SCRIPTS || {};
    var t = S[modId] && S[modId][String(n)];
    if (!t) return '';
    var plain = typeof t === 'string';
    return '<details class="ptext"><summary>نص المحاضرة</summary>' +
      '<div class="ptxt' + (plain ? '' : ' md') + '">' + (plain ? esc(t) : t.h) + '</div></details>';
  }

  // The topic's own text from the book, once the PDF exists. Nothing at all
  // where there is none: no empty slot, no placeholder.
  function pdfHtml(l) {
    if (!l || !l.pdf) return '';
    return '<a class="pdfbtn" href="' + esc(l.pdf) + '" target="_blank" rel="noopener">' +
      '<span class="ic">' + ICONS.doc + '</span>نص الكتاب (PDF)</a>';
  }

  function learningHtml(C, modId) {
    var L = C.learning;
    if (!L || !L.modules || !L.modules.length) return null;

    if (modId) {
      var m = L.modules.filter(function (x) { return x.id === modId; })[0];
      if (!m) return null;
      setBar(m.name + ' · Learning', true);
      var all = C.lessons || [];
      var sub = modSub(m);
      var head = '<div class="chead"><h1>' + esc(m.name) + '</h1>' +
        '<span class="pages">' + modCount(m) + (sub ? ' · ' + sub : '') + '</span></div>';
      var voiced = m.lectures.filter(function (l) { return !!byId(all, l.id); });
      var rest = m.lectures.filter(function (l) { return !byId(all, l.id); });

      // A voiced lecture plays: one player per lecture, in index order.
      if (voiced.length) {
        var out = head;
        if (!rest.length) {
          out += '<p class="hint">' + lecCount(m.lectures.length) + '، بالمصري. أول ما تشغّل واحدة، الباقي بيقف لوحده.</p>';
        }
        voiced.forEach(function (l) {
          var ls = byId(all, l.id);
          out += playerHtml(ls) + scriptHtml(m.id, l.n) + pdfHtml(ls);
        });
        if (rest.length) {
          out += '<h2 class="sec">لسه ما بدأش</h2>' +
            '<ul class="lecs">' + rest.map(function (l) {
              return '<li><span class="ln">' + l.n + '</span>' +
                '<span class="lt">' + esc(l.topic) + '</span>' +
                '<span class="ld">' + esc(l.length) + '</span></li>';
            }).join('') + '</ul>';
        }
        return out;
      }

      var prog = m.status === 'progress';
      return head +
        '<p class="lead' + (prog ? ' prog' : '') + '">' +
        (prog ? 'قيد التسجيل — المحاضرات هتنزل هنا أول ما تتسجل.' : 'لسه ما بدأش.') + '</p>' +
        '<ul class="lecs">' + m.lectures.map(function (l) {
          return '<li><span class="ln">' + l.n + '</span>' +
            '<span class="lt">' + esc(l.topic) + '</span>' +
            '<span class="ld">' + esc(l.length) + '</span></li>';
        }).join('') + '</ul>';
    }

    setBar('Learning · ' + C.en, true);
    var total = L.modules.reduce(function (s, m) { return s + m.lectures.length; }, 0);
    // only the count: the modules hold a mix of voiced lengths and source-lecture
    // lengths, so a total here would not mean anything exact
    var html = '<div class="chead"><h1>Learning</h1><span class="ar">المحاضرات</span>' +
      '<span class="pages">' + lecCount(total) + '</span></div>' +
      '<ul class="chapters">';
    L.modules.forEach(function (m) {
      var ready = m.status === 'ready';
      var prog = m.status === 'progress';
      var sub = modSub(m);
      html += '<li><a class="chap ' + (ready ? 'ready' : 'soon') + '" href="#/' + C.id + '/learning/' + m.id + '">' +
        '<div class="body"><div class="nm">' + esc(m.name) + '</div>' +
        (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>' +
        '<div class="meta"><span class="pages">' + modCount(m) + '</span>' +
        '<span class="badge">' + (ready ? 'جاهز' : prog ? 'قيد التسجيل' : 'لسه ما بدأش') + '</span></div>' +
        '</a></li>';
    });
    html += '</ul>';

    if (L.extras && L.extras.length) {
      var exSecs = L.extras.reduce(function (s, e) { return s + (e.seconds || 0); }, 0);
      html += '<h2 class="sec">زيادات</h2>' +
        '<p class="hint">' + lecCount(L.extras.length) + ' برّه الترقيم · ' + hm(exSecs) + '</p>' +
        '<ul class="lecs">' + L.extras.map(function (e) {
          return '<li><span class="ln">+</span>' +
            '<span class="lt">' + esc(e.topic) + '</span>' +
            '<span class="ld">' + esc(e.length) + '</span></li>';
        }).join('') + '</ul>';
    }
    return html;
  }


  /* ---------------- ECHO (its own part, beside Paul Marino) ---------------- */
  // ECHO is a dialogue, so it reads as speech blocks: the contents list is the
  // way in, one part per page, prev/next at the foot.
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function echoHtml(partId) {
    var E = window.ECHO;
    if (!E || !E.sections || !E.sections.length) return null;
    var total = arNum(E.sections.length);

    if (!partId) {
      setBar('ECHO', true);
      var out = '<div class="chead"><h1>ECHO</h1><span class="ar">' + esc(E.ar) + '</span>' +
        '<span class="pages">' + total + ' جزء</span></div>' +
        '<p class="lead">' + esc(E.title) + '</p>' +
        E.intro.map(function (p) { return '<p class="ep">' + p + '</p>'; }).join('') +
        '<h2 class="sec">المحتوى</h2><ul class="chapters">';
      E.sections.forEach(function (s) {
        out += '<li><a class="chap ready" href="#/echo/' + s.id + '">' +
          '<div class="body"><div class="enm">' + s.title + '</div></div>' +
          '<div class="meta"><span class="pages">' + esc(s.n) + '</span></div></a></li>';
      });
      out += '</ul>';
      if (E.source && E.source.length) {
        out += '<h2 class="sec">المصدر</h2>' +
          E.source.map(function (p) { return '<p class="ep small">' + p + '</p>'; }).join('');
      }
      return out;
    }

    var idx = -1;
    E.sections.forEach(function (x, i) { if (x.id === partId) idx = i; });
    if (idx < 0) return null;
    var sec = E.sections[idx];
    setBar('ECHO · ' + sec.n, true);
    var page = '<p class="crumb"><a href="#/echo">‹ المحتوى</a></p>' +
      '<div class="chead"><h1 class="enm">' + sec.title + '</h1>' +
      '<span class="pages">' + esc(sec.n) + ' من ' + total + '</span></div>' +
      '<div class="echo-part">' + sec.html + '</div>';
    var prev = E.sections[idx - 1], next = E.sections[idx + 1];
    page += '<div class="pn">' +
      (prev ? '<a class="primary" href="#/echo/' + prev.id + '">السابق</a>' : '<span></span>') +
      (next ? '<a class="primary" href="#/echo/' + next.id + '">التالي</a>' : '<span></span>') +
      '</div>';
    return page;
  }

  /* ---------------- Clinic: its own part, still empty ---------------- */
  // Clinic opens as a real page with its own header and empty state; the
  // prescriptions (Roshetatology) material goes here when it arrives.
  function clinicPage() {
    setBar('Clinic', true);
    return '<div class="chead"><h1>Clinic</h1><span class="ar">العيادة</span></div>' +
      '<p class="lead">الجزء العملي: اللي بيتعمل بالإيد في الشيفت.</p>' +
      '<div class="soon-box"><div class="cap">لسه مفيش حاجة هنا. أول ما توصل مادة الروشيتات هتتحط في المكان ده.</div></div>' +
      '<a class="primary" href="#/">الرئيسية</a>';
  }

  /* ---------------- coming soon chapter ---------------- */
  function renderSoon(ch) {
    setBar(ch.en, true);
    app.innerHTML = chapterHead(ch) +
      '<div class="soon-box">' +
      '<div class="big">' + ch.pages + '</div>' +
      '<div class="cap">صفحة في الشابتر ده، ولسه بيتجهز.</div>' +
      '<div style="margin-top:14px">' +
      soonRow(ICONS.audio, 'الدروس الصوتية') +
      soonRow(ICONS.doc, 'ملخص الفصل') +
      soonRow(ICONS.cards, 'الكروت') +
      soonRow(ICONS.check, 'الامتحان') +
      '</div></div>' +
      '<p class="hint">الشابتر ده لسه بيتجهز، وهيظهر هنا أول ما يخلص.</p>' +
      '<a class="primary" href="#/">الرئيسية</a>';
  }

  function renderNotFound() {
    setBar('مش موجود', true);
    app.innerHTML = '<div class="soon-box"><div class="cap">الصفحة دي مش موجودة.</div></div>' +
      '<a class="primary" href="#/">الرئيسية</a>';
  }


  /* ---------------- boot ---------------- */
  function render() {
    allPlayers().forEach(function (p) { p.ui = null; });
    window.scrollTo(0, 0);
    var p = route();
    var tbMode = (p[0] === 'textbooks');
    document.body.classList.toggle('tb-mode', tbMode);
    document.documentElement.style.background = tbMode ? '#0f2537' : '';
    document.body.style.background = tbMode ? '#0f2537' : '';
    if (p.length === 0) { renderHome(); paintDock(); return; }
    var ch = CHAPTERS.filter(function (c) { return c.id === p[0]; })[0];
    if (!ch) { renderNotFound(); paintDock(); return; }
    var C = content(ch.id);
    if (ch.id === 'textbooks') { renderTextbooks(p); paintDock(); return; }
    if (ch.ready && ch.id === 'echo') {
      var ehtml = echoHtml(p[1]);
      if (ehtml) app.innerHTML = ehtml; else renderNotFound();
      paintDock();
      return;
    }
    if (ch.ready && ch.id === 'clinic') {
      app.innerHTML = clinicPage();
      paintDock();
      return;
    }
    if (ch.ready && C && C.parts && C.parts.length) {
      if (!p[1]) { renderParts(ch, C); paintDock(); return; }
      var part = C.parts.filter(function (x) { return x.id === p[1]; })[0];
      if (part) {
        if (part.id === 'learning' && C.learning) {
          var lhtml = learningHtml(C, p[2]);
          if (lhtml) { app.innerHTML = lhtml; mountPlayers(ch.id); } else renderNotFound();
        } else if (ch.id === 'mrcp') {
          renderPart(ch, C, part, 'لسه مفيش حاجة هنا.');
        } else {
          renderPart(ch, C, part);
        }
      } else renderNotFound();
      paintDock();
      return;
    }
    if (ch.ready && C) {
      var tab = p[1] || 'lesson';
      if (tab === 'lesson') renderLesson(ch, C);
      else if (tab === 'cards') renderCards(ch, C);
      else if (tab === 'exam') renderExam(ch, C);
      else if (tab === 'summary') renderSummary(ch, C);
      else renderNotFound();
    } else {
      renderSoon(ch);
    }
    paintDock();
  }

  if (!location.hash) location.replace(location.pathname + location.search + '#/');

  (function seedHistory() {
    var p = route();
    if (!p.length) return;
    var parent = parentHash();
    if (!parent || parent === location.hash) return;
    try {
      history.replaceState(null, '', parent);
      history.pushState(null, '', '#/' + p.join('/'));
    } catch (e) {}
  })();

  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
