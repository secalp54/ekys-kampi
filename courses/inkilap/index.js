// T.C. İnkılap Tarihi ve Atatürkçülük (EKYS · %15).
// Ünite 1 ve 12–17 EKYS için yeni yazıldı. Ünite 2–11, medya sitesindeki ATİ101 ünite 4–13'ün kopyasıdır.
// Kapsam: MEB T.C. İnkılap Tarihi ve Atatürkçülük öğretim programı (1.–4. üniteler).
import { glossary } from './glossary.js';
import * as y01 from './y01.js';
import * as y02 from './y02.js';
import * as y03 from './y03.js';
import * as y04 from './y04.js';
import * as y05 from './y05.js';
import * as y06 from './y06.js';
import * as y07 from './y07.js';
import * as y08 from './y08.js';
import * as y09 from './y09.js';
import * as y10 from './y10.js';
import * as y11 from './y11.js';
import * as y12 from './y12.js';
import * as y13 from './y13.js';
import * as y14 from './y14.js';
import * as y15 from './y15.js';
import * as y16 from './y16.js';
import * as y17 from './y17.js';

import practices from './practices.js';

const all = [y01, y02, y03, y04, y05, y06, y07, y08, y09, y10, y11, y12, y13, y14, y15, y16, y17];

const units = all.map(m => ({ ...m.unit, cards: [...m.unit.cards].sort((a, b) => a.p - b.p) }));
const rows = all.flatMap(m => m.rows.trim().split('\n').map(r => r.split('|')));

// Kaynak: MEB öğretim programı (mufredat.meb.gov.tr, 28 sayfa; yerel kopya ekys/kaynaklar/inkilap/).
// Yeni ünitelerde "p" bu PDF'in sayfasıdır. ATİ101'den gelen ünitelerde "p" ATİ101 sayfası olduğundan
// düğme o ünitenin kazanımlarının yazdığı program sayfasını açar.
const PROGRAM = 'https://mufredat.meb.gov.tr/Dosyalar/20221229131923491-T.C.%20%C4%B0nk%C4%B1lap%20Tarihi%20ve%20Atat%C3%BCrk%C3%A7%C3%BCl%C3%BCk%20Dersi%20%C3%96%C4%9Fretim%20Program%C4%B1.pdf';
const ATI_PAGE = { 2: 21, 3: 21, 4: 22, 5: 22, 6: 22, 7: 22, 8: 22, 9: 23, 10: 23, 11: 23 };

export default {
  id: 'inkilap',
  title: 'İnkılap Tarihi',
  code: 'İNKILAP',
  e: '🇹🇷',
  color: '#B22234',
  term: 'EKYS · %15 · yaklaşık 12 soru',
  exam: '',
  pdfRemote: true,
  pdf: (unit, page) => `${PROGRAM}#page=${ATI_PAGE[unit] ?? page}`,
  practices, units,
  glossary,
  rows, // yeni soruları hep SONA ekle
};
