// EKYS Kampı ders listesi. Medya-iletişim sitesinden (final/) tamamen ayrıdır: ayrı klasör, ayrı kayıt anahtarı.
// Yeni alan eklemek için courses/<alan>/index.js yaz ve aşağıya ekle.
import tymm from './courses/tymm/index.js';
import inkilap from './courses/inkilap/index.js';
import mevzuat from './courses/mevzuat/index.js';

export const courses = [tymm, mevzuat, inkilap];
