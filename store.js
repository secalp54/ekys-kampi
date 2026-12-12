// İlerleme kaydı, aralıklı tekrar (Leitner kutuları) ve soru seçimi.
// Ayarlar ve ad bütün dersler için ortaktır; kartlar, sorular, günler ve provalar her derste ayrı tutulur.
import * as D from './data.js';
import { courses } from './data.js';

const KEY = 'ekysKampi.v1'; // medya sitesinin kaydından (finalKampi.v1) ayrı

const defaultSettings = () => ({ font: 'lexend', size: 1, spacing: false, tint: 'krem', ruler: false, motion: true, rate: 0.9, examDate: '' });
const emptyCourse = () => ({ cards: {}, qs: {}, days: {}, finals: [], examDate: '' });

// state: o anki dersin verisi üst düzeyde görünür (state.cards, state.qs ...),
// asıl kayıt state.data[dersId] içindedir; ikisi aynı nesneleri paylaşır.
export let state = load();
export let questions = [];
export let units, allCards, cardById, course;

function load() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(KEY)); } catch { /* bozuk kayıt */ }
  const st = { v: 2, name: '', settings: defaultSettings(), course: '', data: {} };
  if (raw?.v === 2) {
    Object.assign(st, raw, { settings: { ...st.settings, ...raw.settings } });
  }
  return st;
}

// Bir dersi etkin yap. Sınav tarihi derse özeldir, ayarlar ekranında state.settings.examDate olarak görünür.
// Soru kimliği, sıra numarasından değil ünite + soru metninden üretilir.
// Böylece araya yeni soru eklemek öğrencinin kayıtlı cevaplarını kaydırmaz.
export function qId(r) {
  let h = 2166136261;
  for (const ch of `${r[0]}|${r[3]}`) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return `q${r[0]}-${(h >>> 0).toString(36)}`;
}
// Eski sürüm soruları "d0, d1…" diye sıra ile saklıyordu. O sırada liste ünite 1-7 ile başlıyordu
// ve yeni sorular hep sona eklendi; bu yüzden eski sıra numarası bugün de aynı soruyu gösterir.
function migrateIndexIds(rows) {
  for (const k of Object.keys(state.qs)) {
    const m = /^d(\d+)$/.exec(k);
    if (!m) continue;
    const r = rows[Number(m[1])];
    if (r && !state.qs[qId(r)]) state.qs[qId(r)] = state.qs[k];
    delete state.qs[k];
  }
}

export function useCourse(id) {
  const c = D.setCourse(id || state.course);
  ({ units, allCards, cardById, course } = D);
  state.course = c.id;
  const d = (state.data[c.id] ||= emptyCourse());
  for (const k of ['cards', 'qs', 'days', 'finals']) state[k] = d[k];
  state.settings.examDate = d.examDate || c.exam || '';
  const sources = new Map(D.allCards.filter(k => k.source).map(k => [k.practice, k.source]));
  questions = c.rows.map(r => ({
    id: qId(r), unit: Number(r[0]), page: Number(r[1]), topic: r[2],
    q: r[3], source: sources.get(r[3]), correct: r[4], wrong: [r[5], r[6], r[7]], expl: r[8],
  }));
  migrateIndexIds(c.rows);
  save();
  return c;
}

export const hasChosenCourse = () => !!state.course;

export function save() {
  if (state.course) state.data[state.course].examDate = state.settings.examDate || '';
  const { v, name, settings, course: cid, data } = state;
  localStorage.setItem(KEY, JSON.stringify({ v, name, settings: { ...settings, examDate: '' }, course: cid, data }));
}
export function resetAll() {
  const keep = state.course;
  state = { v: 2, name: '', settings: defaultSettings(), course: keep, data: {} };
  useCourse(keep);
}

// ---------- Tarih yardımcıları ----------
export const today = () => dayKey(new Date());
export function dayKey(d) {
  const z = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}
export function daysUntilExam() {
  const ex = state.settings.examDate;
  if (!ex) return null;
  const [y, m, d] = ex.split('-').map(Number);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  return Math.round((new Date(y, m - 1, d) - now) / 86400000);
}

function dayStats() {
  const k = today();
  return (state.days[k] ||= { ms: 0, cards: 0, qs: 0, ok: 0, mission: false });
}

// Etkin çalışma süresi: uzun boşlukları (2 dk üstü) saymayız.
let lastTick = 0;
export function tick() {
  const now = Date.now();
  if (lastTick && now - lastTick < 120000) dayStats().ms += now - lastTick;
  lastTick = now;
}
export function stopTick() { lastTick = 0; save(); }

export function streak() {
  let n = 0, k = today();
  if (!state.days[k]?.ms && !state.days[k]?.cards) k = addDays(k, -1);
  while (state.days[k] && (state.days[k].ms > 60000 || state.days[k].cards || state.days[k].qs)) { n++; k = addDays(k, -1); }
  return n;
}

// ---------- Kartlar ve aralıklı tekrar ----------
const INTERVAL = [0, 1, 2, 4, 7, 14];

export const cardState = id => state.cards[id];

export function markSeen(id) {
  if (!state.cards[id]) {
    state.cards[id] = { box: 1, due: today(), seen: today(), lapses: 0 };
    dayStats().cards++;
  }
  save();
}

// grade: 2 = bildim, 1 = emin değilim, 0 = bilemedim
export function gradeCard(id, grade) {
  const c = state.cards[id] || (markSeen(id), state.cards[id]);
  if (grade === 2) c.box = Math.min(5, c.box + 1);
  else if (grade === 0) { c.box = 1; c.lapses = (c.lapses || 0) + 1; }
  let gap = grade === 0 ? 0 : grade === 1 ? 1 : INTERVAL[c.box];
  const left = daysUntilExam();
  if (left != null && left > 0) gap = Math.min(gap, Math.max(1, Math.floor(left / 2)));
  c.due = addDays(today(), gap);
  save();
}

export function dueCards(limit = 99) {
  const t = today();
  return allCards
    .filter(c => state.cards[c.id] && state.cards[c.id].due <= t)
    .sort((a, b) => state.cards[a.id].box - state.cards[b.id].box || state.cards[a.id].due.localeCompare(state.cards[b.id].due))
    .slice(0, limit);
}

export function unseenCards(unitN) {
  const u = units.find(x => x.n === unitN);
  return u.cards.filter(c => !state.cards[c.id]);
}

export function currentUnit() {
  for (let n = 1; n <= units.length; n++) if (unseenCards(n).length) return n;
  return null; // her şey en az bir kez görüldü
}

export function unitProgress(unitN) {
  const u = units.find(x => x.n === unitN);
  const seen = u.cards.filter(c => state.cards[c.id]);
  // Hatırlama gücü: her kartın kutusu 0-5 arası, ortalaması yüzdeye çevrilir.
  const strength = u.cards.reduce((s, c) => s + (state.cards[c.id]?.box || 0), 0) / (u.cards.length * 5);
  const qs = questions.filter(q => q.unit === unitN);
  const tried = qs.filter(q => state.qs[q.id]);
  const correct = tried.filter(q => state.qs[q.id].last).length;
  return {
    total: u.cards.length,
    seen: seen.length,
    strength: Math.round(strength * 100),
    qTotal: qs.length,
    qTried: tried.length,
    qRight: correct,
  };
}

export function hardCards(limit = 8) {
  return allCards
    .filter(c => state.cards[c.id] && (state.cards[c.id].lapses > 0 || state.cards[c.id].box <= 1))
    .sort((a, b) => (state.cards[b.id].lapses || 0) - (state.cards[a.id].lapses || 0))
    .slice(0, limit);
}

// ---------- Soru bankası (etkin dersin soruları; useCourse içinde kurulur) ----------
export function recordAnswer(q, ok) {
  const s = (state.qs[q.id] ||= { n: 0, ok: 0, last: false });
  s.n++; if (ok) s.ok++; s.last = ok;
  const d = dayStats(); d.qs++; if (ok) d.ok++;
  save();
}

function weight(q) {
  const s = state.qs[q.id];
  if (!s) return 3;
  if (!s.last) return 5;
  return s.ok >= 2 ? 0.4 : 1;
}

// allow: isteğe bağlı süzgeç (ör. yalnız öğrencinin okuduğu sayfalardan soru sor).
export function pickQuestions(unitList, count, exclude = new Set(), allow = () => true) {
  const pool = questions.filter(q => unitList.includes(q.unit) && !exclude.has(q.id) && allow(q));
  const chosen = [];
  const bag = pool.map(q => ({ q, w: weight(q) * (0.6 + Math.random() * 0.8) }));
  bag.sort((a, b) => b.w - a.w);
  for (const { q } of bag) { if (chosen.length >= count) break; chosen.push(q); }
  return chosen;
}

export function wrongQuestions(limit = 99) {
  return questions.filter(q => state.qs[q.id] && !state.qs[q.id].last).slice(0, limit);
}

export function markMissionDone() { dayStats().mission = true; save(); }
export const missionDoneToday = () => !!state.days[today()]?.mission;

export function recordFinal(result) { state.finals.push(result); save(); }

export { courses };
