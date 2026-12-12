import * as S from './store.js';

// Etkin dersin içeriği; ders değişince syncCourse() ile yenilenir.
let units, allCards, cardById;
const syncCourse = () => { ({ units, allCards, cardById } = S); document.title = `EKYS Kampı · ${S.course.title}`; };
const $main = document.getElementById('main');
const unitOf = n => units.find(u => u.n === n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plain = t => t.replace(/\*\*/g, '');
const pdfLink = (unit, page) => S.course.pdf(unit, page);
// EKYS'de kaynaklar resmî sitelerdeki PDF'lerdir (mevzuat.gov.tr, tymm.meb.gov.tr, mufredat.meb.gov.tr).
// Ders "pdfRemote: true" diyorsa kontrol yapılmaz. Bir ünitenin resmî PDF'i yoksa pdf() null döner ve düğme çıkmaz.
let pdfOk = false;
const pdfA = (unit, page, label, source) => {
  const href = source || (pdfOk && pdfLink(unit, page));
  return href ? h('a', { class: 'btn ghost', href, target: '_blank', rel: 'noopener' }, label) : null;
};
async function checkPdf() {
  if (S.course.pdfRemote) { pdfOk = true; return; }
  try { pdfOk = (await fetch(pdfLink(1, 1).split('#')[0], { method: 'HEAD' })).ok; } catch { pdfOk = false; }
}

// ---------- Küçük DOM yardımcısı ----------
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') {
      for (const [sk, sv] of Object.entries(v)) sk.startsWith('--') ? el.style.setProperty(sk, sv) : (el.style[sk] = sv);
    }
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return el;
}
// **kalın** işaretli metni güvenli biçimde düğümlere çevirir.
function rich(text) {
  const frag = document.createDocumentFragment();
  text.split(/(\*\*[^*]+\*\*)/g).forEach(part => {
    if (part.startsWith('**')) frag.append(h('strong', {}, part.slice(2, -2)));
    else if (part) frag.append(part);
  });
  return frag;
}
const btn = (label, onclick, cls = '', extra = {}) => h('button', { class: `btn ${cls}`, type: 'button', onclick, ...extra }, label);

// ---------- Sesli okuma ----------
const speech = {
  supported: 'speechSynthesis' in window,
  stop() { if (this.supported) speechSynthesis.cancel(); document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading')); },
  voice() { return speechSynthesis.getVoices().find(v => v.lang?.toLowerCase().startsWith('tr')); },
  read(lines, els = []) {
    if (!this.supported) return;
    this.stop();
    let i = 0;
    const go = () => {
      els.forEach(e => e.classList.remove('reading'));
      if (i >= lines.length) return;
      els[i]?.classList.add('reading');
      const u = new SpeechSynthesisUtterance(plain(lines[i]));
      u.lang = 'tr-TR'; u.rate = S.state.settings.rate;
      const v = this.voice(); if (v) u.voice = v;
      u.onend = () => { i++; go(); };
      speechSynthesis.speak(u);
    };
    go();
  },
};
const listenBtn = (lines, getEls) => speech.supported
  ? btn('🔊 Dinle', () => speech.read(lines, getEls?.() || []), 'ghost')
  : null;

// ---------- Ayarlar ----------
function applySettings() {
  const s = S.state.settings, r = document.documentElement;
  r.dataset.font = s.font; r.dataset.tint = s.tint;
  r.dataset.spacing = s.spacing ? 'wide' : 'normal';
  r.dataset.motion = s.motion ? 'on' : 'off';
  r.style.setProperty('--scale', s.size);
  document.getElementById('ruler').hidden = !s.ruler;
}
document.addEventListener('pointermove', e => {
  const r = document.getElementById('ruler');
  if (!r.hidden) r.style.transform = `translateY(${e.clientY - 28}px)`;
});

// ---------- Kutlama ----------
function celebrate() {
  if (!S.state.settings.motion) return;
  const layer = h('div', { class: 'confetti', 'aria-hidden': 'true' });
  for (let i = 0; i < 22; i++) {
    layer.append(h('span', { style: { left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 0.6}s`, fontSize: `${18 + Math.random() * 18}px` } },
      ['⭐', '✨', '🎉', '🌟', '💫'][i % 5]));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2800);
}

// ======================================================================
// AKIŞ ÇALIŞTIRICISI: her ekranda tek iş, üstte ilerleme çubuğu.
// ======================================================================
let activeFlow = null;
function runFlow({ title, color = 'var(--accent)', steps, onFinish, timer }) {
  speech.stop();
  let i = 0;
  const results = [];
  const flow = { stopped: false };
  activeFlow = flow;
  let endAt = timer ? Date.now() + timer * 60000 : null;
  let timerId = null;

  const shell = h('section', { class: 'flow', style: { '--unit': color } });
  const bar = h('div', { class: 'flow-bar' });
  const box = h('div', { class: 'flow-body' });
  $main.replaceChildren(shell);
  shell.append(bar, box);

  const exit = () => {
    const dlg = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
      h('div', { class: 'modal-card' },
        h('p', { class: 'big' }, 'Ara vermek mi istiyorsun?'),
        h('p', {}, 'Buraya kadar yaptıkların kaydedildi.'),
        h('div', { class: 'row' },
          btn('Devam et', () => dlg.remove(), 'primary', { 'data-primary': '' }),
          btn('Çık', () => { dlg.remove(); finish(true); }, 'ghost'))));
    document.body.append(dlg);
    dlg.querySelector('button').focus();
  };

  function drawBar() {
    const step = steps[i];
    bar.replaceChildren(
      btn('✕', exit, 'icon', { 'aria-label': 'Çık' }),
      h('div', { class: 'flow-meta' },
        h('div', { class: 'flow-title' }, step ? `${step.label}` : title),
        h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': steps.length, 'aria-valuenow': i },
          h('span', { style: { width: `${(i / steps.length) * 100}%` } }))),
      h('div', { class: 'flow-count' }, endAt ? timeLeft() : `${Math.min(i + 1, steps.length)}/${steps.length}`));
  }
  const timeLeft = () => {
    const ms = Math.max(0, endAt - Date.now());
    return `⏱ ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  };
  if (endAt) timerId = setInterval(() => {
    if (flow.stopped) return clearInterval(timerId);
    const c = bar.querySelector('.flow-count'); if (c) c.textContent = timeLeft();
    if (Date.now() >= endAt) { clearInterval(timerId); finish(false); }
  }, 1000);

  function show() {
    if (flow.stopped) return;
    speech.stop();
    drawBar();
    if (i >= steps.length) return finish(false);
    const step = steps[i];
    const stage = h('div', { class: 'stage' });
    box.replaceChildren(stage);
    step.render(stage, res => { results[i] = res; i++; show(); });
    window.scrollTo({ top: 0 });
    stage.querySelector('[data-focus]')?.focus();
  }
  function finish(early) {
    if (flow.stopped) return;
    flow.stopped = true; activeFlow = null;
    clearInterval(timerId); speech.stop(); S.stopTick();
    onFinish?.(results, early, steps.slice(0, i));
  }
  show();
}

// ---------- Adım türleri ----------
function unitChip(n) {
  const u = unitOf(n);
  return h('span', { class: 'chip', style: { '--unit': u.color } }, `${u.e} Ünite ${n}`);
}

// Az bilinen kelimeler: dersin sözlüğünde olup metinde geçen kelimeler kartın altında açıklanır.
// Eşleşme kelimenin başından yapılır; "bröve" anahtarı "brövelerin" kelimesini de yakalar.
function glossBox(...texts) {
  const g = S.course.glossary || {};
  const text = ' ' + texts.filter(Boolean).join(' ').replace(/\*\*/g, '').toLocaleLowerCase('tr') + ' ';
  const hits = Object.keys(g).filter(k => {
    const i = text.indexOf(k.toLocaleLowerCase('tr'));
    return i > 0 && !/[a-zçğıöşüâîû]/.test(text[i - 1]);
  }).slice(0, 5);
  if (!hits.length) return null;
  return h('div', { class: 'gloss' },
    h('p', { class: 'gloss-t' }, h('span', { 'aria-hidden': 'true' }, '📘 '), 'Kelimeler'),
    h('dl', {}, hits.flatMap(k => [h('dt', {}, k), h('dd', {}, g[k])])));
}

// Kartın örnekleri: kuralı somut bir cümleyle gösterir. "✅"/"❌" ile başlayan örnek doğru/yanlış kullanımdır.
function exampleBox(card, { compact = false } = {}) {
  const xs = card.x || [];
  if (!xs.length) return null;
  const list = compact ? xs.slice(0, 2) : xs;
  return h('div', { class: 'examples' },
    h('p', { class: 'examples-t' }, h('span', { 'aria-hidden': 'true' }, '✏️ '), list.length > 1 ? 'Örnekler' : 'Örnek'),
    h('ul', {}, list.map(x => {
      const ok = x.startsWith('✅'), bad = x.startsWith('❌');
      return h('li', { class: ok ? 'ok' : bad ? 'bad' : '' }, rich(x));
    })));
}

function storyExample(card) {
  const story = card.story;
  if (!story) return null;
  return h('details', { class: 'story-example' },
    h('summary', {}, 'Hikâyeyle öğren'),
    h('div', { class: 'story-scenes' },
      h('p', { class: 'eyebrow' }, 'Kurgusal örnek'),
      h('h3', {}, story.title),
      h('ol', {}, story.scenes.map(([title, ...lines]) =>
        h('li', {}, h('h4', {}, title), lines.map(line => h('p', {}, rich(line)))))),
      h('section', { class: 'story-rule' },
        h('h3', {}, story.heading ?? (card.story.sourcePage ? 'Hukuk kuralı' : 'Kanundaki kural')),
        h('p', {}, story.rule),
        h('p', {}, story.note),
        h('p', { class: 'hook' }, h('strong', {}, 'Sınavda püf nokta'), h('br'), story.tip),
        pdfA(card.unit, story.sourcePage ?? card.p, story.sourceLabel),
        story.alternate && h('p', {}, h('a', { href: story.alternate, target: '_blank', rel: 'noopener' },
          'Orman Genel Müdürlüğündeki kopyayı aç')))));
}

function storyView(card, { onNext, nextLabel = 'Anladım →' } = {}) {
  const u = unitOf(card.unit);
  const lines = card.s.map((l, k) => h('li', { style: { animationDelay: `${k * 0.35}s` } }, rich(l)));
  return h('article', { class: 'story', style: { '--unit': u.color } },
    h('div', { class: 'story-head' },
      h('div', { class: 'emoji-badge', 'aria-hidden': 'true' }, card.e),
      h('div', {}, unitChip(card.unit), h('h2', { tabindex: -1, 'data-focus': '' }, card.t))),
    h('ul', { class: 'lines' }, lines),
    exampleBox(card),
    card.h && h('p', { class: 'hook' }, h('span', { 'aria-hidden': 'true' }, '🧠 '), h('strong', {}, 'Hafıza ipucu: '), card.h),
    storyExample(card),
    card.regulation && pdfA(card.unit, card.p, 'MEB · Kayıt uygulaması', card.regulation),
    glossBox(card.t, ...card.s, card.h),
    h('div', { class: 'row' },
      listenBtn([card.t, ...card.s, ...(card.x || []).map(x => `Örnek: ${x.replace(/^[✅❌]\s*/, '')}`), card.h ? `Hafıza ipucu: ${card.h}` : ''].filter(Boolean), () => [null, ...lines]),
      pdfA(card.unit, card.p, `📄 Kaynak s. ${card.p}`, card.source),
      onNext && btn(nextLabel, onNext, 'primary grow', { 'data-primary': '' })));
}

const story = (card, label = 'Yeni bilgi') => ({
  label: `📖 ${label}`,
  render(stage, next) {
    stage.append(storyView(card, { onNext: () => { S.markSeen(card.id); S.tick(); next(); } }));
  },
});

const flip = (card, label = 'Hatırla') => ({
  label: `🔁 ${label}`,
  render(stage, next) {
    const u = unitOf(card.unit);
    const answer = h('div', { class: 'flip-back' },
      h('p', { class: 'back-q' }, card.q),
      h('p', { class: 'answer' }, card.a),
      exampleBox(card, { compact: true }),
      card.h && h('p', { class: 'hook' }, '🧠 ', card.h),
      glossBox(card.q, card.a));
    const cardEl = h('div', { class: 'flip', style: { '--unit': u.color } },
      h('div', { class: 'flip-front' },
        h('div', { class: 'emoji-badge sm', 'aria-hidden': 'true' }, card.e),
        unitChip(card.unit),
        h('p', { class: 'question', tabindex: -1, 'data-focus': '' }, card.q)),
      answer);
    const tip = h('p', { class: 'tip' }, 'Önce cevabı aklından söyle. Sonra çevir.');
    const grades = h('div', { class: 'grades', hidden: true },
      btn('😕 Bilemedim', () => done(0), 'grade bad'),
      btn('🤔 Emin değilim', () => done(1), 'grade mid'),
      btn('😀 Bildim', () => done(2), 'grade good', { 'data-primary': '' }));
    const reveal = btn('Cevabı göster', () => {
      cardEl.classList.add('flipped'); reveal.remove(); tip.remove(); grades.hidden = false;
      grades.querySelector('.good').focus(); S.tick();
    }, 'primary wide', { 'data-primary': '' });
    function done(g) { S.gradeCard(card.id, g); S.tick(); next({ grade: g, id: card.id }); }
    stage.append(cardEl, tip, h('div', { class: 'row center' }, listenBtn([card.q]), reveal), grades);
  },
});

const mcq = (q, label = 'Soru', { feedback = true } = {}) => ({
  label: `❓ ${label}`,
  render(stage, next) {
    const u = unitOf(q.unit);
    const fifth = u.fifthChoices?.[q.q];
    const opts = shuffle([q.correct, ...q.wrong, ...(fifth ? [fifth] : [])]);
    const list = h('div', { class: 'options' });
    let answered = false;
    const after = h('div', { class: 'after' });
    opts.forEach((o, k) => list.append(h('button', {
      class: 'option', type: 'button', 'data-key': k + 1,
      onclick: e => choose(o, e.currentTarget),
    }, h('span', { class: 'opt-key', 'aria-hidden': 'true' }, 'ABCDE'[k]), h('span', {}, o))));

    function choose(o, el) {
      if (answered) return; answered = true;
      const ok = o === q.correct;
      S.recordAnswer(q, ok); S.tick();
      if (!feedback) return next({ ok, q, picked: o });
      [...list.children].forEach(b => {
        b.disabled = true;
        if (b.textContent.slice(1) === q.correct) b.classList.add('right');
      });
      if (!ok) el.classList.add('wrong');
      after.append(
        h('p', { class: `verdict ${ok ? 'good' : 'bad'}`, role: 'status' }, ok ? '✅ Doğru!' : `💡 Doğru cevap: ${q.correct}`),
        h('p', { class: 'expl' }, q.expl),
        glossBox(q.q, q.correct, q.expl),
        h('div', { class: 'row' },
          pdfA(q.unit, q.page, `📄 Ünite ${q.unit}, s. ${q.page}`, q.source),
          btn('Devam →', () => next({ ok, q, picked: o }), 'primary grow', { 'data-primary': '' })));
      if (ok) el.classList.add('pop');
      after.querySelector('[data-primary]').focus();
    }
    stage.append(
      h('div', { class: 'q-head', style: { '--unit': u.color } }, unitChip(q.unit), h('span', { class: 'muted' }, q.topic)),
      h('p', { class: 'question', tabindex: -1, 'data-focus': '' }, q.q),
      h('div', { class: 'row' }, listenBtn([q.q, ...opts.map((o, k) => `${'ABCDE'[k]}. ${o}`)])),
      list, after);
  },
});

// Dil bilgisi gibi derslerde her ünitenin tarihi yoktur; sıralama oyunu en az 4 tarih ister.
const hasTimeline = u => (u.timeline || []).length >= 4;

const match = (unit, label = 'Eşleştir') => ({
  label: `🧩 ${label}`,
  render(stage, next) {
    // Hazır eşleri olmayan ünitelerde aynı cevabı iki kez göstermeden kartları kullan.
    const pairs = unit.pairs ?? unit.cards.map(c => [c.q, c.a]);
    const unique = new Map(shuffle(pairs).map(pair => [plain(pair[1]).trim().toLocaleLowerCase('tr'), pair]));
    const set = [...unique.values()].slice(0, 4);
    const left = shuffle(set.map((p, k) => ({ k, t: p[0] })));
    const right = shuffle(set.map((p, k) => ({ k, t: p[1] })));
    let pick = null, matched = 0, misses = 0;
    const colL = h('div', { class: 'match-col' }), colR = h('div', { class: 'match-col' });
    const status = h('p', { class: 'tip', role: 'status' }, 'Soldan birine, sonra sağdaki eşine dokun.');
    const mk = (item, side) => h('button', { class: 'tile', type: 'button', onclick: e => tap(item, side, e.currentTarget) }, item.t);
    left.forEach(x => colL.append(mk(x, 'L'))); right.forEach(x => colR.append(mk(x, 'R')));
    function tap(item, side, el) {
      S.tick();
      if (!pick || pick.side === side) {
        stage.querySelectorAll('.tile.sel').forEach(b => b.classList.remove('sel'));
        pick = { item, side, el }; el.classList.add('sel'); return;
      }
      if (pick.item.k === item.k) {
        [pick.el, el].forEach(b => { b.classList.remove('sel'); b.classList.add('done'); b.disabled = true; });
        matched++;
        status.textContent = matched === set.length ? '🎉 Hepsi eşleşti!' : '✅ Doğru eşleşme';
        if (matched === set.length) {
          stage.append(h('div', { class: 'row center' }, btn('Devam →', () => next({ misses }), 'primary wide', { 'data-primary': '' })));
          stage.querySelector('[data-primary]').focus();
        }
      } else {
        misses++;
        [pick.el, el].forEach(b => { b.classList.remove('sel'); b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 500); });
        status.textContent = 'Olmadı, bir daha dene.';
      }
      pick = null;
    }
    stage.append(h('h2', { tabindex: -1, 'data-focus': '' }, 'Eşleri bul'), status, h('div', { class: 'match' }, colL, colR));
  },
});

const order = (events, label = 'Sırala') => ({
  label: `⏳ ${label}`,
  render(stage, next) {
    const uniq = [...new Map(events.map(e => [e[0], e])).values()];
    const set = shuffle(uniq).slice(0, 4);
    const shown = shuffle(set);
    let seq = [];
    const list = h('div', { class: 'order' });
    const check = btn('Kontrol et', verify, 'primary wide', { disabled: true, 'data-primary': '' });
    function draw() {
      list.replaceChildren(...shown.map(ev => {
        const pos = seq.indexOf(ev);
        return h('button', { class: `tile order-tile ${pos >= 0 ? 'sel' : ''}`, type: 'button', onclick: () => tap(ev) },
          h('span', { class: 'num' }, pos >= 0 ? String(pos + 1) : ''), h('span', {}, ev[2]));
      }));
      check.disabled = seq.length !== set.length;
    }
    function tap(ev) {
      S.tick();
      const pos = seq.indexOf(ev);
      seq = pos >= 0 ? seq.slice(0, pos) : [...seq, ev];
      draw();
    }
    function verify() {
      const correct = [...set].sort((a, b) => a[0] - b[0]);
      const allOk = seq.every((ev, k) => ev === correct[k]);
      list.replaceChildren(...correct.map((ev, k) => h('div', { class: `tile order-tile ${seq[k] === ev ? 'done' : 'miss'}` },
        h('span', { class: 'num' }, String(k + 1)), h('span', { class: 'year' }, ev[1]), h('span', {}, ev[2]))));
      check.remove();
      stage.append(h('p', { class: `verdict ${allOk ? 'good' : 'bad'}`, role: 'status' }, allOk ? '🎉 Sıralama doğru!' : '💡 Doğru sıra yukarıda. Yılları bir kez sesli oku.'),
        h('div', { class: 'row center' }, btn('Devam →', () => next({ ok: allOk }), 'primary wide', { 'data-primary': '' })));
      stage.querySelector('[data-primary]').focus();
      if (allOk) celebrate();
    }
    draw();
    stage.append(h('h2', { tabindex: -1, 'data-focus': '' }, 'En eskiden en yeniye dokun'),
      h('p', { class: 'tip' }, 'Yanlış dokunursan aynı karta tekrar dokun, geri alınır.'), list, h('div', { class: 'row center' }, check));
  },
});

const breath = () => ({
  label: '🌿 Mini mola',
  render(stage, next) {
    stage.append(h('div', { class: 'breath-wrap' },
      h('h2', { tabindex: -1, 'data-focus': '' }, 'Mini mola'),
      h('div', { class: 'breath', 'aria-hidden': 'true' }),
      h('p', { class: 'tip' }, 'Daire büyürken nefes al, küçülürken ver. Üç kez.'),
      h('div', { class: 'row center' }, btn('Hazırım →', () => next(), 'primary wide', { 'data-primary': '' }))));
  },
});

// ======================================================================
// EKRANLAR
// ======================================================================
function page(...kids) { $main.replaceChildren(h('div', { class: 'page' }, ...kids)); window.scrollTo({ top: 0 }); }

// Günlük yeni kart sayısı: bütün kartlar sınavdan 3 gün önce görülmüş olsun.
// Kalan 3 gün yalnız tekrar ve prova içindir. Sınır 4-18 kart; 5'erli gruplar arasında mola verilir.
const FINISH_BEFORE = 3; // son 3 gün yalnız tekrar ve deneme sınavı
const MAX_NEW = 18;
function newPerDay() {
  const left = S.daysUntilExam();
  const unseen = allCards.filter(c => !S.state.cards[c.id]).length;
  if (left == null || left <= 0) return 4;
  // 18 üst sınır: 14 ünitelik ders (285 kart) 21 günde bitsin diye. Kartlar 5'li gruplar ve nefes molalarıyla gelir.
  return Math.max(4, Math.min(MAX_NEW, Math.ceil(unseen / Math.max(1, left - FINISH_BEFORE))));
}
const unseenInOrder = () => allCards.filter(c => !S.state.cards[c.id]);

function buildMission() {
  const steps = [];
  const due = S.dueCards(6);
  const wrongs = shuffle(S.wrongQuestions()).slice(0, 2);
  due.forEach(c => steps.push(flip(c, 'Tekrar')));
  wrongs.forEach(q => steps.push(mcq(q, 'Hata kutusu')));
  const un = S.currentUnit();
  // Yeni kartlar ünite sırasıyla gelir; bir ünite bitince sonrakine geçilir.
  const fresh = un ? unseenInOrder().slice(0, newPerDay()) : shuffle(S.hardCards(6)).slice(0, 3);
  // 5'erli gruplar: önce oku, sonra hemen hatırla. Gruplar arasında kısa mola.
  for (let i = 0; i < fresh.length; i += 5) {
    const group = fresh.slice(i, i + 5);
    if (steps.length >= 6) steps.push(breath());
    group.forEach(c => steps.push(story(c, un ? 'Yeni bilgi' : 'Zor kart')));
    group.forEach(c => steps.push(flip(c, 'Hatırla')));
  }
  const quizUnit = un || (fresh[0]?.unit ?? 1);
  // Öğrenci her ünitede hangi PDF sayfasına kadar geldi? Sorular bu sınırı aşmaz.
  const reach = {};
  for (const c of allCards) if (S.state.cards[c.id] || fresh.includes(c)) reach[c.unit] = Math.max(reach[c.unit] || 0, c.p);
  const seenUnits = Object.keys(reach).map(Number);
  S.pickQuestions(seenUnits, 4, new Set(wrongs.map(q => q.id)), q => q.page <= reach[q.unit])
    .forEach(q => steps.push(mcq(q, 'Soru')));
  const gameUnit = unitOf(quizUnit);
  steps.push(new Date().getDate() % 2 || !hasTimeline(gameUnit) ? match(gameUnit, 'Oyun: eşleştir') : order(gameUnit.timeline, 'Oyun: sırala'));
  return { steps, un, fresh, gameUnit };
}

function missionPreview() {
  const due = S.dueCards(6).length, wrong = Math.min(2, S.wrongQuestions().length);
  const un = S.currentUnit();
  const fresh = un ? Math.min(newPerDay(), unseenInOrder().length) : 3;
  // Kaba süre tahmini: tekrar kartı ~0,5 dk, yeni kart ~1,5 dk, soru ~1 dk, oyun ~2 dk.
  const minutes = Math.max(10, Math.round((due * 0.5 + wrong + fresh * 1.5 + 4 + 2) / 5) * 5);
  return { due, wrong, fresh, un, minutes };
}

function startMission() {
  const { steps, gameUnit } = buildMission();
  runFlow({
    title: 'Bugünkü görev', color: gameUnit.color, steps,
    onFinish(results, early, doneSteps) {
      const qs = results.filter(r => r && 'ok' in r && r.q);
      const right = qs.filter(r => r.ok).length;
      if (!early) { S.markMissionDone(); celebrate(); }
      page(
        h('div', { class: 'finish' },
          h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, early ? '👍' : '🏆'),
          h('h1', { tabindex: -1 }, early ? 'Güzel bir ara!' : 'Bugünkü görev tamam!'),
          h('p', { class: 'lead' }, `${doneSteps.length} adım bitti. ${qs.length ? `Sorular: ${right}/${qs.length} doğru.` : ''}`),
          h('p', {}, early ? 'Kaldığın yerden yarın devam edebilirsin.' : 'Beynin şimdi bunları yerleştiriyor. 10 dakika mola ver, su iç. 💧'),
          h('div', { class: 'row center' },
            h('a', { class: 'btn primary', href: '#/' }, 'Ana sayfa'),
            !early && btn('Bir tur daha', startMission, 'ghost'))));
    },
  });
}

const isLaw = () => S.course.id === 'mevzuat';
const unitName = u => isLaw() ? u.title : u.short;
const unitTopic = u => isLaw() ? h('span', { class: 'unit-topic' }, u.short) : null;

function home() {
  const st = S.state;
  const left = S.daysUntilExam();
  const p = missionPreview();
  const done = S.missionDoneToday();
  const strk = S.streak();
  const totalSeen = allCards.filter(c => st.cards[c.id]).length;

  const mission = h('section', { class: `mission ${done ? 'is-done' : ''}` },
    h('div', { class: 'mission-top' },
      h('div', {},
        h('p', { class: 'eyebrow' }, done ? 'BUGÜN TAMAMLANDI ✅' : `BUGÜNKÜ GÖREV · ~${p.minutes} DAKİKA`),
        h('h1', { tabindex: -1 }, done ? 'Harika iş çıkardın!' : (p.un ? `Ünite ${p.un}: ${unitName(unitOf(p.un))}` : 'Tekrar zamanı'))),
      h('div', { class: 'mission-emoji', 'aria-hidden': 'true' }, done ? '🌟' : (p.un ? unitOf(p.un).e : '🔁'))),
    h('ul', { class: 'mission-steps' },
      p.due ? h('li', {}, `🔁 ${p.due} kart tekrarı`) : null,
      p.wrong ? h('li', {}, `🩹 ${p.wrong} hata sorusu`) : null,
      h('li', {}, `📖 ${p.fresh} yeni bilgi kartı`),
      h('li', {}, '❓ 4 soru'),
      h('li', {}, '🎮 1 mini oyun')),
    btn(done ? 'Bir tur daha yap' : 'Başla ▶', startMission, 'primary xl', { 'data-primary': '' }));

  const chips = h('div', { class: 'chips' },
    h('a', { class: 'stat', href: '#/ayarlar' }, left == null ? '📅 Sınav tarihini ekle' : left >= 0 ? `📅 Sınava ${left} gün` : '📅 Sınav geçti'),
    h('span', { class: 'stat' }, `🔥 ${strk} gün üst üste`),
    h('span', { class: 'stat' }, `🃏 ${totalSeen}/${allCards.length} kart`));

  const path = h('section', {},
    h('h2', {}, 'Üniteler'),
    h('div', { class: 'units' }, units.map(u => {
      const pr = S.unitProgress(u.n);
      const pct = Math.round((pr.seen / pr.total) * 100);
      return h('a', { class: 'unit-tile', href: `#/unite/${u.n}`, style: { '--unit': u.color, '--pct': pct } },
        h('div', { class: 'ring', 'aria-hidden': 'true' }, h('span', {}, u.e)),
        h('div', {},
          h('div', { class: 'unit-n' }, `Ünite ${u.n}`),
          h('div', { class: 'unit-t' }, unitName(u)), unitTopic(u),
          h('div', { class: 'unit-p' }, `${pr.seen}/${pr.total} kart · güç %${pr.strength}`)));
    })));

  const tools = h('section', {},
    h('h2', {}, 'Sınava hazırlık'),
    h('div', { class: 'tools' },
      tool('#/deneme', '🎯', 'Sınav provası', `${units.length * 3} soru, her üniteden 3`),
      tool('#/zaman', '⏳', 'Zaman şeridi', 'Bütün tarihler tek yerde'),
      tool('#/ozet', '📝', 'Son gün özeti', 'Bütün kartlar tek sayfada'),
      tool('#/ilerleme', '📊', 'İlerleme', 'Ne kadar çalıştın?')));

  page(h('p', { class: 'hello' }, `Merhaba${st.name ? `, ${st.name}` : ''}! 👋`), courseRow(), mission, chips, path, tools);
  if (!done) mission.querySelector('[data-primary]').focus({ preventScroll: true });
}
// Ana sayfadaki alan seçimi (EKYS'de dönem yok). Seçili alan vurgulanır; dokununca o alana geçilir.
function courseRow() {
  const list = S.courses.map(c => {
    const total = c.units.reduce((s, u) => s + u.cards.length, 0);
    const seen = Object.keys(S.state.data[c.id]?.cards || {}).length;
    const on = c.id === S.course.id;
    return h('button', {
      class: `course-tile${on ? ' on' : ''}`, type: 'button', style: { '--unit': c.color }, 'aria-pressed': String(on),
      onclick: () => { if (!on) switchCourse(c.id); },
    },
      h('span', { class: 'course-e', 'aria-hidden': 'true' }, c.e),
      h('span', {}, h('small', {}, c.term), h('strong', {}, c.title), h('small', {}, `${c.units.length} ünite · ${seen}/${total} kart`)),
      on ? h('span', { class: 'course-on' }, '✓ Seçili') : null);
  });
  list.push(h('div', { class: 'course-tile soon' },
    h('span', { class: 'course-e', 'aria-hidden': 'true' }, '➕'),
    h('span', {}, h('strong', {}, 'Sıradaki alanlar'),
      h('small', {}, 'Eğitim bilimleri, genel kültür'))));
  return h('section', { 'aria-label': 'Sınav alanları' }, h('h2', { class: 'sr-only' }, 'Sınav alanları'),
    h('div', { class: 'courses' }, list));
}
async function switchCourse(id) {
  S.useCourse(id); syncCourse(); applySettings(); await checkPdf();
  if (location.hash && location.hash !== '#/') location.hash = '#/'; else route();
}
const tool = (href, e, t, d) => h('a', { class: 'tool', href }, h('span', { class: 'tool-e', 'aria-hidden': 'true' }, e), h('span', {}, h('strong', {}, t), h('small', {}, d)));

function unitPage(n) {
  const u = unitOf(n);
  if (!u) return home();
  const pr = S.unitProgress(n);
  const status = c => {
    const s = S.state.cards[c.id];
    if (!s) return ['new', 'Yeni'];
    if (s.box >= 4) return ['strong', 'Sağlam'];
    return ['learning', 'Öğreniliyor'];
  };
  const modes = [
    ['📖', 'Öğren', 'Kartları sırayla oku', () => runFlow({ title: u.title, color: u.color, steps: u.cards.map(c => story(c, `Kart`)), onFinish: () => unitPage(n) })],
    ['🔁', 'Kart çevir', 'Hafızanı yokla', () => runFlow({ title: u.title, color: u.color, steps: shuffle(u.cards).slice(0, 10).map(c => flip(c, 'Hatırla')), onFinish: () => unitPage(n) })],
    ['🧩', 'Eşleştir', 'Kavram ve eşi', () => runFlow({ title: u.title, color: u.color, steps: [match(u), match(u)], onFinish: () => unitPage(n) })],
    hasTimeline(u) && ['⏳', 'Sırala', 'Tarihleri diz', () => runFlow({ title: u.title, color: u.color, steps: [order(u.timeline), order(u.timeline)], onFinish: () => unitPage(n) })],
    ['❓', 'Kısa test', '10 soru', () => quizFlow([n], 10, u)],
    ['🏁', 'Ünite sonu testi', `${Math.min(30, pr.qTotal)} soru · ${u.mixed ? '4–5' : u.fifthChoices ? 5 : 4} şık`, () => unitExam(n)],
  ].filter(Boolean);
  page(
    h('a', { class: 'back', href: '#/' }, '← Ana sayfa'),
    h('header', { class: 'unit-head', style: { '--unit': u.color } },
      h('div', { class: 'emoji-badge', 'aria-hidden': 'true' }, u.e),
      h('div', {}, h('p', { class: 'eyebrow' }, `ÜNİTE ${n}`), h('h1', { tabindex: -1 }, u.title), unitTopic(u),
        h('p', { class: 'muted' }, `${pr.seen}/${pr.total} kart görüldü · hatırlama gücü %${pr.strength} · ${pr.qRight}/${pr.qTotal} soru doğru`),
        lastUnitTest(n) ? h('p', { class: 'muted' }, `🏁 Son ünite sonu testi: ${lastUnitTest(n).score}/${lastUnitTest(n).total}`) : null)),
    h('div', { class: 'modes', style: { '--unit': u.color } }, modes.map(([e, t, d, fn]) =>
      h('button', { class: 'mode', type: 'button', onclick: fn }, h('span', { class: 'tool-e', 'aria-hidden': 'true' }, e), h('span', {}, h('strong', {}, t), h('small', {}, d))))),
    pdfA(n, 1, '📄 Kaynağı aç') ? h('div', { class: 'row' }, pdfA(n, 1, '📄 Kaynağı aç')) : null,
    u.articleIndex && h('details', { class: 'story-example' },
      h('summary', {}, 'Madde dizini ve yürürlük notları'),
      h('div', { class: 'story-scenes' },
        h('p', {}, u.mixed ? (n === 3 ? 'Kısmi dizin. Disiplin ve uzaklaştırma Ünite 4’te.' : 'Kısa özetler ve kartlar. Ayrıntılar için kaynak sayfasını aç.') : 'Kaldırılan maddelerde bağlantı, durumunu açıklayan karta gider.'),
        u.articleIndex.map(([article, page, status, ids]) =>
          h('section', { class: 'story-rule' },
            h('h3', {}, 'Madde ' + article),
            status && h('p', {}, status),
            ids.map(id => h('p', {}, h('a', { href: '#/kart/' + id }, cardById[id].t))),
            pdfA(n, page, 'Kaynak s. ' + page))))),
    h('h2', {}, 'Kartlar'),
    h('ol', { class: 'card-list', style: { '--unit': u.color } }, u.cards.map(c => {
      const [cls, label] = status(c);
      return h('li', {}, h('a', { href: `#/kart/${c.id}` },
        h('span', { 'aria-hidden': 'true' }, c.e), h('span', { class: 'grow' }, c.t), h('span', { class: `dot ${cls}` }, label)));
    })));
}

function quizFlow(unitList, count, u) {
  const qs = S.pickQuestions(unitList, count);
  runFlow({
    title: 'Test', color: u?.color, steps: qs.map(q => mcq(q, 'Soru')),
    onFinish(results) {
      const r = results.filter(Boolean); const ok = r.filter(x => x.ok).length;
      if (r.length && ok / r.length >= 0.7) celebrate();
      page(h('div', { class: 'finish' },
        h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, ok / (r.length || 1) >= 0.7 ? '🏆' : '💪'),
        h('h1', { tabindex: -1 }, `${ok}/${r.length} doğru`),
        h('p', { class: 'lead' }, ok / (r.length || 1) >= 0.7 ? 'Çok iyi gidiyorsun.' : 'Yanlışlar hata kutusuna girdi. Günlük görevde tekrar karşına çıkacak.'),
        h('div', { class: 'row center' },
          u ? h('a', { class: 'btn primary', href: `#/unite/${u.n}` }, 'Üniteye dön') : h('a', { class: 'btn primary', href: '#/' }, 'Ana sayfa'),
          btn('Yeni 10 soru', () => quizFlow(unitList, count, u), 'ghost'))));
    },
  });
}

// Ünite sonu testi: ünitenin soru bankasından en fazla 30 soru.
// Dikkat dağılmasın diye her 10 soruda bir kısa mola verilir; sonunda konu konu geri bildirim gelir.
const lastUnitTest = n => [...S.state.finals].reverse().find(f => f.kind === 'unite' && f.unit === n);
function unitExam(n) {
  const u = unitOf(n);
  const qs = shuffle(S.pickQuestions([n], 30)).sort((a, b) => a.page - b.page);
  const steps = [];
  qs.forEach((q, i) => {
    if (i && i % 10 === 0) steps.push(breath());
    steps.push(mcq(q, `Soru ${i + 1}/${qs.length}`));
  });
  runFlow({
    title: `Ünite ${n} sonu testi`, color: u.color, steps,
    onFinish(results) {
      const r = results.filter(x => x && x.q);
      const score = r.filter(x => x.ok).length;
      S.recordFinal({ at: Date.now(), kind: 'unite', unit: n, score, total: qs.length });
      const pct = score / (qs.length || 1);
      if (pct >= 0.7) celebrate();
      const topics = {};
      for (const x of r) { const t = (topics[x.q.topic] ||= { ok: 0, total: 0, page: x.q.page }); t.total++; if (x.ok) t.ok++; }
      const weak = Object.entries(topics).filter(([, t]) => t.ok < t.total);
      page(h('div', { class: 'finish' },
        h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, pct >= 0.7 ? '🏆' : '💪'),
        h('h1', { tabindex: -1 }, `${score}/${qs.length} doğru`),
        h('p', { class: 'lead' }, `Yaklaşık puan: ${Math.round(pct * 100)}`)),
        weak.length ? h('section', { class: 'panel' }, h('h2', {}, 'Tekrar edilecek konular'),
          h('ul', { class: 'plain' }, weak.map(([t, x]) => h('li', {},
            pdfOk && pdfLink(n, x.page) ? h('a', { href: pdfLink(n, x.page), target: '_blank', rel: 'noopener' }, `📄 ${t}`) : `📄 ${t} (s. ${x.page})`, ` · ${x.ok}/${x.total} doğru`))))
          : h('p', { class: 'lead' }, 'Bütün konularda doğru cevap verdin! 🎉'),
        r.some(x => !x.ok) ? h('section', {}, h('h2', {}, 'Yanlışlar'),
          r.filter(x => !x.ok).map(x => h('details', { class: 'wrong-item' },
            h('summary', {}, x.q.q),
            h('p', {}, h('strong', {}, 'Doğru: '), x.q.correct),
            x.picked ? h('p', { class: 'muted' }, `Senin cevabın: ${x.picked}`) : null,
            h('p', {}, x.q.expl)))) : null,
        h('div', { class: 'row center' }, h('a', { class: 'btn primary', href: `#/unite/${n}` }, 'Üniteye dön'), btn('Testi yeniden çöz', () => unitExam(n), 'ghost')));
    },
  });
}

function cardPage(id) {
  const c = cardById[id];
  if (!c) return home();
  const u = unitOf(c.unit);
  const practice = S.questions.find(q => q.unit === c.unit &&
    (c.practice ? q.q === c.practice : q.id === S.course.practices[c.id]));
  const idx = u.cards.findIndex(x => x.id === id);
  const prev = u.cards[idx - 1], nxt = u.cards[idx + 1];
  page(
    h('a', { class: 'back', href: `#/unite/${c.unit}` }, `← Ünite ${c.unit}`),
    storyView({ ...c, unit: c.unit }, { onNext: () => { S.markSeen(c.id); location.hash = nxt ? `#/kart/${nxt.id}` : `#/unite/${c.unit}`; }, nextLabel: nxt ? 'Sonraki kart →' : 'Bitti ✓' }),
    practice && btn('Kartın sorusunu çöz', () => runFlow({
      title: c.t, color: u.color, steps: [mcq(practice)], onFinish: () => cardPage(id),
    }), 'primary'),
    h('div', { class: 'row' }, prev && h('a', { class: 'btn ghost', href: `#/kart/${prev.id}` }, '← Önceki')));
}

function timelinePage() {
  const all = units.flatMap(u => (u.timeline || []).map(ev => ({ ev, u }))).sort((a, b) => a.ev[0] - b.ev[0]);
  let filter = 0;
  const list = h('ol', { class: 'timeline' });
  const draw = () => list.replaceChildren(...all.filter(x => !filter || x.u.n === filter).map(({ ev, u }) =>
    h('li', { style: { '--unit': u.color } }, h('span', { class: 'year' }, ev[1]), h('span', { class: 'what' }, ev[2]), h('span', { class: 'chip sm' }, `${u.e} ${u.n}`))));
  const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Ünite filtresi' },
    [0, ...units.filter(u => u.timeline?.length).map(u => u.n)].map(n => h('button', {
      class: `chip-btn ${n === 0 ? 'on' : ''}`, type: 'button',
      onclick: e => { filter = n; chips.querySelectorAll('.chip-btn').forEach(b => b.classList.toggle('on', b === e.currentTarget)); draw(); },
    }, n ? `${unitOf(n).e} ${n}` : 'Hepsi')));
  draw();
  const mixed = units.flatMap(u => u.timeline || []);
  page(h('a', { class: 'back', href: '#/' }, '← Ana sayfa'),
    h('h1', { tabindex: -1 }, '⏳ Zaman şeridi'),
    h('p', { class: 'lead' }, 'Tarihler sınavda en çok karışan bilgilerdir. Önce şeride göz at, sonra oyunla dene.'),
    h('div', { class: 'row' }, btn('⏳ Karışık sıralama oyunu', () => runFlow({ title: 'Sırala', steps: [order(mixed), order(mixed), order(mixed)], onFinish: timelinePage }), 'primary')),
    chips, list);
}

function examPage() {
  const st = { timed: false, feedback: true };
  page(h('a', { class: 'back', href: '#/' }, '← Ana sayfa'),
    h('h1', { tabindex: -1 }, '🎯 Sınav provası'),
    h('p', { class: 'lead' }, `Her üniteden 3 soru, toplam ${units.length * 3} soru. Sonunda hangi ünitede zorlandığını göreceksin.`),
    h('div', { class: 'panel' },
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: e => st.feedback = e.target.checked }), ' Her sorudan sonra doğru cevabı göster'),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: e => st.timed = e.target.checked }), ' Süre tut (30 dakika)')),
    h('div', { class: 'row' }, btn('Provayı başlat ▶', () => runExam(st), 'primary xl', { 'data-primary': '' })),
    S.state.finals.some(f => !f.kind) ? h('section', {}, h('h2', {}, 'Önceki provalar'),
      h('ul', { class: 'plain' }, S.state.finals.filter(f => !f.kind).slice(-5).reverse().map(f => h('li', {}, `${new Date(f.at).toLocaleDateString('tr-TR')} · ${f.score}/${f.total} doğru`)))) : null);
}

function runExam(st) {
  const qs = units.flatMap(u => S.pickQuestions([u.n], 3));
  runFlow({
    title: 'Sınav provası', steps: shuffle(qs).map(q => mcq(q, 'Prova sorusu', { feedback: st.feedback })), timer: st.timed ? 30 : null,
    onFinish(results) {
      const r = results.filter(Boolean);
      const byUnit = units.map(u => { const x = r.filter(y => y.q.unit === u.n); return { n: u.n, ok: x.filter(y => y.ok).length, total: x.length }; });
      const score = r.filter(x => x.ok).length;
      S.recordFinal({ at: Date.now(), score, total: qs.length, byUnit });
      if (score / qs.length >= 0.7) celebrate();
      const weak = byUnit.filter(b => b.total && b.ok / b.total < 0.67);
      page(h('div', { class: 'finish' },
        h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, score / qs.length >= 0.7 ? '🏆' : '💪'),
        h('h1', { tabindex: -1 }, `${score}/${qs.length} doğru`),
        h('p', { class: 'lead' }, `Yaklaşık puan: ${Math.round((score / qs.length) * 100)}`)),
        h('section', { class: 'panel' }, h('h2', {}, 'Ünitelere göre'),
          byUnit.map(b => { const u = unitOf(b.n); return h('div', { class: 'bar-row', style: { '--unit': u.color } },
            h('span', { class: 'bar-label' }, `${u.e} ${unitName(u)}`, unitTopic(u)), h('span', { class: 'bar' }, h('span', { style: { width: `${b.total ? (b.ok / b.total) * 100 : 0}%` } })), h('span', {}, `${b.ok}/${b.total}`)); })),
        weak.length ? h('p', { class: 'lead' }, `Önce şunlara dön: ${weak.map(w => `Ünite ${w.n}`).join(', ')}.`) : h('p', { class: 'lead' }, 'Bütün ünitelerde iyisin! 🎉'),
        h('section', {}, h('h2', {}, 'Yanlışlar'),
          r.filter(x => !x.ok).map(x => h('details', { class: 'wrong-item' },
            h('summary', {}, x.q.q),
            h('p', {}, h('strong', {}, 'Doğru: '), x.q.correct),
            x.picked ? h('p', { class: 'muted' }, `Senin cevabın: ${x.picked}`) : null,
            h('p', {}, x.q.expl)))),
        h('div', { class: 'row center' }, h('a', { class: 'btn primary', href: '#/' }, 'Ana sayfa'), h('a', { class: 'btn ghost', href: '#/deneme' }, 'Yeni prova')));
    },
  });
}

function summaryPage() {
  page(h('a', { class: 'back no-print', href: '#/' }, '← Ana sayfa'),
    h('h1', { tabindex: -1 }, '📝 Son gün özeti'),
    h('p', { class: 'lead' }, 'Her kartın tek cümlelik cevabı ve hafıza ipucu. Sınavdan önceki gün baştan sona bir kez oku.'),
    h('div', { class: 'row no-print' }, btn('🖨️ Yazdır', () => print(), 'ghost')),
    units.map(u => h('section', { class: 'sum-unit', style: { '--unit': u.color } },
      h('h2', {}, `${u.e} Ünite ${u.n} · ${u.title}`), unitTopic(u),
      h('ul', { class: 'sum-list' }, u.cards.map(c => h('li', {},
        h('span', { class: 'sum-q' }, c.q), h('span', { class: 'sum-a' }, c.a), c.h ? h('span', { class: 'sum-h' }, `🧠 ${c.h}`) : null))))));
}

function progressPage() {
  const st = S.state;
  const days = [];
  for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = S.dayKey(d); days.push([d, st.days[key]]); }
  const maxMin = Math.max(15, ...days.map(([, x]) => (x?.ms || 0) / 60000));
  const totalMin = Math.round(Object.values(st.days).reduce((s, d) => s + d.ms, 0) / 60000);
  const totalQ = Object.values(st.days).reduce((s, d) => s + d.qs, 0);
  const totalOk = Object.values(st.days).reduce((s, d) => s + d.ok, 0);
  const hard = S.hardCards(8);
  page(h('a', { class: 'back', href: '#/' }, '← Ana sayfa'),
    h('h1', { tabindex: -1 }, '📊 İlerleme'),
    h('div', { class: 'chips' },
      h('span', { class: 'stat' }, `⏱ ${totalMin} dk çalışma`),
      h('span', { class: 'stat' }, `❓ ${totalQ} soru · %${totalQ ? Math.round((totalOk / totalQ) * 100) : 0} doğru`),
      h('span', { class: 'stat' }, `🔥 ${S.streak()} gün seri`)),
    h('section', { class: 'panel' }, h('h2', {}, 'Son 14 gün (dakika)'),
      h('div', { class: 'week' }, days.map(([d, x]) => {
        const m = Math.round((x?.ms || 0) / 60000);
        return h('div', { class: 'day', title: `${m} dk` },
          h('span', { class: 'day-bar', style: { height: `${(m / maxMin) * 100}%` } }), h('span', { class: 'day-n' }, d.getDate()), x?.mission ? h('span', { class: 'day-ok', 'aria-label': 'görev tamam' }, '✓') : null);
      }))),
    h('section', { class: 'panel' }, h('h2', {}, 'Ünitelere göre'),
      units.map(u => { const pr = S.unitProgress(u.n); return h('div', { class: 'bar-row', style: { '--unit': u.color } },
        h('span', { class: 'bar-label' }, `${u.e} ${unitName(u)}`, unitTopic(u)), h('span', { class: 'bar' }, h('span', { style: { width: `${pr.strength}%` } })), h('span', {}, `%${pr.strength}`)); }),
      h('p', { class: 'muted' }, 'Çubuk, kartların hatırlama gücünü gösterir. Kart doğru hatırlandıkça güçlenir.')),
    hard.length ? h('section', {}, h('h2', {}, 'En çok zorlanılan kartlar'),
      h('ul', { class: 'card-list' }, hard.map(c => h('li', {}, h('a', { href: `#/kart/${c.id}` }, h('span', {}, c.e), h('span', { class: 'grow' }, c.t), h('span', { class: 'dot learning' }, `Ünite ${c.unit}`)))))) : null);
}

function settingsPage() {
  const s = S.state.settings;
  const set = (k, v) => { s[k] = v; S.save(); applySettings(); };
  const radio = (name, key, opts) => h('div', { class: 'seg', role: 'radiogroup', 'aria-label': name },
    opts.map(([v, label]) => h('label', { class: 'seg-opt' },
      h('input', { type: 'radio', name: key, value: v, checked: String(s[key]) === String(v), onchange: () => set(key, typeof s[key] === 'number' ? Number(v) : v) }), h('span', {}, label))));
  page(h('a', { class: 'back', href: '#/' }, '← Ana sayfa'),
    h('h1', { tabindex: -1 }, '⚙️ Ayarlar'),
    h('section', { class: 'panel' },
      h('label', { class: 'field' }, h('span', {}, 'Adın'), h('input', { type: 'text', value: S.state.name, maxlength: 30, oninput: e => { S.state.name = e.target.value; S.save(); } })),
      h('label', { class: 'field' }, h('span', {}, 'EKYS sınav tarihi'), h('input', { type: 'date', value: s.examDate, onchange: e => set('examDate', e.target.value) })),
      h('p', { class: 'muted' }, 'Tarih girilirse günlük yeni kart sayısı kalan güne göre ayarlanır.')),
    h('section', { class: 'panel' }, h('h2', {}, 'Okuma'),
      h('p', { class: 'label' }, 'Yazı tipi'), radio('Yazı tipi', 'font', [['lexend', 'Lexend'], ['verdana', 'Verdana'], ['comic', 'Comic']]),
      h('p', { class: 'label' }, 'Yazı boyutu'), radio('Yazı boyutu', 'size', [[1, 'Normal'], [1.15, 'Büyük'], [1.3, 'Çok büyük']]),
      h('p', { class: 'label' }, 'Arka plan'), radio('Arka plan', 'tint', [['krem', 'Krem'], ['mavi', 'Mavi'], ['yesil', 'Yeşil'], ['koyu', 'Koyu']]),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.spacing, onchange: e => set('spacing', e.target.checked) }), ' Harf ve satır aralığını genişlet'),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.ruler, onchange: e => set('ruler', e.target.checked) }), ' Okuma cetveli (fareyi izleyen şerit)'),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.motion, onchange: e => set('motion', e.target.checked) }), ' Hareketli efektler')),
    h('section', { class: 'panel' }, h('h2', {}, 'Sesli okuma'),
      speech.supported ? [h('p', { class: 'label' }, 'Okuma hızı'), radio('Okuma hızı', 'rate', [[0.75, 'Yavaş'], [0.9, 'Normal'], [1.05, 'Hızlı']]),
        h('div', { class: 'row' }, btn('🔊 Sesi dene', () => speech.read([`Merhaba! ${S.course.title} dersine hazırız.`]), 'ghost'))]
        : h('p', {}, 'Bu tarayıcı sesli okumayı desteklemiyor.')),
    h('section', { class: 'panel danger' }, h('h2', {}, 'Sıfırla'),
      h('p', { class: 'muted' }, 'Bütün ilerleme bu tarayıcıda saklanır. Sıfırlarsan geri gelmez.'),
      btn('İlerlemeyi sıfırla', () => { if (confirm('Bütün ilerleme silinsin mi? Bu geri alınamaz.')) { S.resetAll(); applySettings(); location.hash = '#/'; home(); } }, 'ghost')));
}

// ---------- Yönlendirme ----------
function route() {
  if (activeFlow) { activeFlow.stopped = true; activeFlow = null; }
  speech.stop(); S.stopTick();
  document.querySelectorAll('.modal').forEach(m => m.remove());
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const [a, b] = parts;
  document.querySelectorAll('.nav a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === `#/${a || ''}`));
  if (a === 'unite') unitPage(Number(b));
  else if (a === 'kart') cardPage(b);
  else if (a === 'zaman') timelinePage();
  else if (a === 'deneme') examPage();
  else if (a === 'ozet') summaryPage();
  else if (a === 'ilerleme') progressPage();
  else if (a === 'ayarlar') settingsPage();
  else home();
  document.querySelector('#main h1, #main h2')?.focus({ preventScroll: true });
}

// Klavye: 1-5 seçenek, Enter/Boşluk ana düğme.
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) return;
  if (/^[1-5]$/.test(e.key)) { document.querySelector(`.option[data-key="${e.key}"]:not(:disabled)`)?.click(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && !e.target.matches('button, a, summary')) {
    const p = [...document.querySelectorAll('[data-primary]')].filter(x => x.offsetParent && !x.disabled).pop();
    if (p) { e.preventDefault(); p.click(); }
  }
});
document.addEventListener('pointerdown', () => S.tick());
document.addEventListener('visibilitychange', () => { if (document.hidden) { S.stopTick(); speech.stop(); } });

S.useCourse(S.state.course || S.courses[0].id);
syncCourse();
applySettings();
window.addEventListener('hashchange', route);
checkPdf().then(route);
