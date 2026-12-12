// Türkiye Yüzyılı Maarif Modeli (EKYS %30). Kaynak: MEB, Öğretim Programları Ortak Metni (2025).
// "p" her zaman PDF sayfasıdır (kitapta yazan sayfa + 1).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama
import * as u01 from './u01.js';
import * as u02 from './u02.js';
import * as u03 from './u03.js';
import * as u04 from './u04.js';
import * as u05 from './u05.js';
import * as u06 from './u06.js';
import * as u07 from './u07.js';

import practices from './practices.js';

const all = [u01, u02, u03, u04, u05, u06, u07];

const units = all.map(m => ({ ...m.unit, cards: [...m.unit.cards].sort((a, b) => a.p - b.p) }));
const rows = all.flatMap(m => m.rows.trim().split('\n').map(r => r.split('|')));

export default {
  id: 'tymm',
  title: 'Türkiye Yüzyılı Maarif Modeli',
  code: 'TYMM',
  e: '🌱',
  color: '#2E7D5B',
  term: 'EKYS · %30 · yaklaşık 24 soru',
  exam: '',
  // Resmî metin MEB'in kendi sitesinden açılır (yerel kopya: ekys/kaynaklar/tymm/01-tymm-ortak-metin.pdf).
  pdfRemote: true,
  pdf: (unit, page) => `https://tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf#page=${page}`,
  practices, units,
  glossary: {
    'aklıselim': 'Sağlıklı ve doğru düşünen akıl.',
    'kalbiselim': 'Temiz, iyi niyetli kalp.',
    'zevkiselim': 'Güzeli sezen, incelikli zevk.',
    'ontolojik': 'Varlıkla, insanın ne olduğuyla ilgili.',
    'epistemolojik': 'Bilgiyle, bilginin nasıl edinildiğiyle ilgili.',
    'aksiyolojik': 'Değerlerle, iyi ve güzel olanla ilgili.',
    'biçimlendirici': 'Süreç içinde öğrenmeyi geliştirmek için yapılan (değerlendirme).',
    'hazırbulunuşluk': 'Öğrencinin yeni bir öğrenmeye hazır olma düzeyi.',
    'mefkûre': 'Ülkü, ideal.',
  },
  rows, // yeni soruları hep SONA ekle
};
