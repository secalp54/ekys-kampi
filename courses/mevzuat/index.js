// Mevzuat (EKYS %20). Liste: Yönetici Görevlendirme Yönetmeliği md. 12 (RG 30.01.2026).
// Kaynak: mevzuat.gov.tr resmî metinleri (12 Aralık 2026'da indirildi). "p" = o kanun PDF'inin sayfası.
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama
import * as u01 from './u01.js';
import * as u02 from './u02.js';
import * as u03 from './u03.js';
import * as u04 from './u04.js';
import * as u05 from './u05.js';
import * as u06 from './u06.js';
import * as u07 from './u07.js';
import * as u08 from './u08.js';
import * as u09 from './u09.js';
import * as u10 from './u10.js';
import * as u11 from './u11.js';

import practices from './practices.js';

const all = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11];

const units = all.map(m => ({ ...m.unit, cards: [...m.unit.cards].sort((a, b) => a.p - b.p) }));
const rows = all.flatMap(m => m.rows.trim().split('\n').map(r => r.split('|')));

// Her ünitenin resmî PDF'i mevzuat.gov.tr'de (yerel kopyalar: ekys/kaynaklar/mevzuat/).
// Adres kalıbı: MevzuatMetin/{tür}.{tertip}.{numara}.pdf  (kanun = 1, CBK = 19).
// CBK ünitesinin "p" değeri yalnız MEB bölümünü içeren 05a dosyasına göredir; tam metinde 161 sayfa sonradır.
const BASE = 'https://www.mevzuat.gov.tr/MevzuatMetin/';
const FILES = {
  1: ['1.5.1739', 0], 2: ['1.4.222', 0], 3: ['1.5.657', 0], 4: ['1.5.657', 0], 5: ['1.5.2709', 0],
  6: ['1.5.4688', 0], 7: ['1.5.5018', 0], 8: ['19.5.1', 161], 9: ['1.5.4483', 0], 10: ['1.3.5442', 0], 11: ['1.5.3071', 0],
};

export default {
  id: 'mevzuat',
  title: 'Mevzuat',
  code: 'MEVZUAT',
  e: '⚖️',
  color: '#1F4E79',
  term: 'EKYS · %20 · yaklaşık 16 soru',
  exam: '',
  pdfRemote: true,
  pdf: (unit, page) => `${BASE}${FILES[unit][0]}.pdf#page=${page + FILES[unit][1]}`,
  practices, units,
  glossary: {
    'mülga': 'Yürürlükten kaldırılmış.',
    'mecburi': 'Zorunlu.',
    'tebliğ': 'Resmî olarak bildirme.',
    'ihtiyati': 'Önlem amaçlı, tedbir olarak.',
    'zamanaşımı': 'Belli süre geçince işlem yapılamaması.',
    'merci': 'Başvurulan ya da karar veren yetkili makam.',
    'soruşturma': 'Bir suç ya da kusur hakkında yapılan resmî araştırma.',
    'kamu zararı': 'Mevzuata aykırı işlem yüzünden kamunun parasında oluşan eksilme.',
    'yetki genişliği': 'Merkezin yetkisinin ildeki temsilciye, yani valiye bırakılması.',
    'liyakat': 'Bir işe layık olma, ehliyet.',
    'karşılıklılık': 'Öbür ülkenin de aynı hakkı tanıması şartı.',
  },
  rows, // yeni soruları hep SONA ekle
};
