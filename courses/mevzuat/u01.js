// Ünite 1 · 1739 sayılı Millî Eğitim Temel Kanunu.

export const unit = {
  n: 1,
  title: '1739 Millî Eğitim Temel Kanunu',
  short: 'Amaçlar ve ilkeler',
  color: '#1F4E79',
  e: '📜',
  cards: [
    { id: 'm1-amac', e: '🎯', t: 'Genel ve özel amaçlar', p: 1,
      s: ['**Madde 2** Türk Millî Eğitiminin genel amaçlarını sayar.',
          '**Madde 3** özel amaçları anlatır.',
          'TYMM öğretim programları madde 2’ye dayanır.',
          'Bu yüzden madde 2 hem mevzuat hem TYMM sorusu olabilir.'],
      q: 'Türk Millî Eğitiminin genel amaçları 1739’un kaçıncı maddesindedir?', a: 'Madde 2',
      h: '2 = genel amaç, 3 = özel amaç.' },
    { id: 'm1-ilke1', e: '🧱', t: 'Temel ilkeler: madde 4–10', p: 2,
      s: ['Temel ilkeler madde 4 ile 17 arasındadır. Toplam **14 ilke** vardır.',
          'Madde 4 genellik ve eşitlik. Madde 5 ferdin ve toplumun ihtiyaçları.',
          'Madde 6 **yöneltme**. Madde 7 eğitim hakkı.',
          'Madde 8 fırsat ve imkân eşitliği. Madde 9 süreklilik.',
          'Madde 10 Atatürk inkılap ve ilkeleri ile Atatürk milliyetçiliği.'],
      q: '1739’da "yöneltme" ilkesi kaçıncı maddededir?', a: 'Madde 6',
      h: 'Genellik, ihtiyaç, yöneltme, hak, fırsat, süreklilik, Atatürk: 4’ten 10’a.' },
    { id: 'm1-ilke2', e: '🧱', t: 'Temel ilkeler: madde 11–17', p: 3,
      s: ['Madde 11 demokrasi eğitimi. Madde 12 **laiklik**.',
          'Madde 13 bilimsellik. Madde 14 planlılık.',
          'Madde 15 **karma eğitim**.',
          'Madde 16 eğitim kampüsleri ve okul ile ailenin iş birliği.',
          'Madde 17 her yerde eğitim.'],
      q: '1739’a göre karma eğitim kaçıncı maddede düzenlenir?', a: 'Madde 15',
      h: 'Demokrasi, laiklik, bilim, plan, karma, kampüs, her yer: 11’den 17’ye.' },
    { id: 'm1-yapi', e: '🏛️', t: 'Örgün ve yaygın eğitim', p: 5,
      s: ['**Madde 18**: Sistem iki ana bölümden oluşur.',
          'Bunlar **örgün eğitim** ve yaygın eğitimdir.',
          'Örgün eğitim okul öncesi, ilköğretim, ortaöğretim ve yükseköğretimdir.',
          'Yaygın eğitim okul dışındaki eğitimdir. Madde 40 ile 42 arasında düzenlenir.'],
      q: '1739’a göre millî eğitim sistemi hangi iki ana bölümden oluşur?', a: 'Örgün eğitim ve yaygın eğitim',
      h: 'Örgün = okul. Yaygın = okul dışı.' },
    { id: 'm1-cag', e: '🧒', t: 'Mecburi ilköğretim çağı', p: 6,
      s: ['**Madde 22**: Mecburi ilköğretim çağı **6 ile 14 yaş** arasıdır.',
          'Okula kayıt için çocuğun o yılın **31 Aralık** tarihinde 72 ayını doldurması gerekir.',
          'Aynı kural 222 sayılı Kanun’un 3. maddesinde de var.'],
      q: 'İlkokula kayıt için çocuk hangi tarihte kaç ayını doldurmuş olmalıdır?', a: 'O yılın 31 Aralık tarihinde 72 ay',
      h: '72 ay = 6 yaş. Tarih 31 Aralık.' },
    { id: 'm1-orta', e: '🎓', t: 'Ortaöğretim', p: 7,
      s: ['**Madde 26**: Ortaöğretim ilköğretime dayalı eğitimdir.',
          'Ortaöğretim **dört yıllık zorunlu** eğitimdir.',
          'Böylece zorunlu eğitim toplam 12 yıl olur.'],
      q: '1739’a göre ortaöğretim kaç yıllık zorunlu eğitimdir?', a: 'Dört yıl',
      h: '4 + 4 + 4 = 12 yıl zorunlu.' },
    { id: 'm1-ogretmen', e: '🧑‍🏫', t: 'Öğretmenlik hükümleri', p: 12,
      s: ['Madde 43 ve 45 **2022’de kaldırıldı**. Yani mülga oldu.',
          'Öğretmenliğin ana hükümleri artık 7528 sayılı Kanun’da.',
          '**Madde 46**: Öğretmenlikte yurdun çeşitli bölgelerinde görev yapmak esastır.',
          '**Madde 50/A**: Öğretmenler yaz tatilinde aralıksız **iki ay** izinlidir.'],
      q: '1739’a göre öğretmenler yaz tatilinde ne kadar izin kullanır?', a: 'Aralıksız iki ay',
      h: '50/A = yaz, 2 ay, aralıksız.' },
    { id: 'm1-meb', e: '🏢', t: 'Sorumluluk MEB’dedir', p: 15,
      s: ['**Madde 56**: Eğitimin yürütülmesinden MEB sorumludur.',
          'Gözetim ve denetim de **Millî Eğitim Bakanlığına** aittir.',
          'Bakanlık bu hizmeti **Devlet adına** yürütür.'],
      q: '1739’a göre eğitim hizmetlerinin yürütülmesi, gözetimi ve denetiminden kim sorumludur?', a: 'Millî Eğitim Bakanlığı',
      h: 'Yürütür, gözetir, denetler: MEB.' },
  ],
};

export const rows = `
1|1|Genel amaçlar|Türk Millî Eğitiminin genel amaçları 1739 sayılı Kanun’un hangi maddesinde düzenlenmiştir?|2. madde|1. madde|3. madde|4. madde|Genel amaçlar madde 2’de, özel amaçlar madde 3’tedir.
1|2|İlke sayısı|1739 sayılı Kanun’da temel ilkeler hangi maddeler arasında düzenlenmiştir?|4–17. maddeler|2–10. maddeler|18–26. maddeler|1–14. maddeler|Temel ilkeler 4. maddeden 17. maddeye kadar sıralanır.
1|2|Yöneltme|Fertlerin ilgi, istidat ve kabiliyetleri doğrultusunda çeşitli programlara veya okullara yönlendirilerek yetiştirilmesini öngören ilke hangisidir?|Yöneltme|Süreklilik|Planlılık|Bilimsellik|Yöneltme ilkesi 1739 md. 6’dadır.
1|2|İlkeler|Aşağıdakilerden hangisi 1739 sayılı Kanun’daki temel ilkelerden biri değildir?|Rekabet|Laiklik|Karma eğitim|Her yerde eğitim|Rekabet bir temel ilke değildir. Laiklik md. 12, karma eğitim md. 15, her yerde eğitim md. 17’dedir.
1|3|Karma eğitim|1739 sayılı Kanun’a göre karma eğitim hangi maddede yer alır?|15. madde|12. madde|8. madde|17. madde|Karma eğitim ilkesi 15. maddededir.
1|3|Laiklik|1739 sayılı Kanun’da laiklik ilkesi kaçıncı maddededir?|12. madde|10. madde|11. madde|13. madde|Madde 12 laiklik, madde 11 demokrasi eğitimi, madde 13 bilimselliktir.
1|5|Sistem|1739 sayılı Kanun’a göre Türk millî eğitim sistemi hangi iki ana bölümden oluşur?|Örgün eğitim ve yaygın eğitim|Resmî ve özel eğitim|Temel ve mesleki eğitim|Zorunlu ve isteğe bağlı eğitim|Madde 18’e göre sistem örgün eğitim ve yaygın eğitim olmak üzere iki ana bölümden oluşur.
1|6|Çağ|1739 sayılı Kanun’a göre mecburi ilköğretim çağı hangi yaşları kapsar?|6–14|5–13|7–15|6–18|Madde 22’ye göre mecburi ilköğretim çağı 6–14 yaş grubundaki çocukları kapsar.
1|6|72 ay|İlkokula kayıt için çocuğun hangi tarihte 72 ayını doldurmuş olması gerekir?|Kayıt yılının 31 Aralık tarihinde|Eylül ayının ilk gününde|Kayıt yılının 1 Ocak tarihinde|Okulların açıldığı gün|Madde 22’ye göre o yılın 31 Aralık tarihinde 72 ayını dolduran çocukların kaydı yapılır.
1|7|Ortaöğretim|1739 sayılı Kanun’a göre ortaöğretimin süresi ve niteliği hangisidir?|Dört yıllık zorunlu eğitim|Üç yıllık isteğe bağlı eğitim|Dört yıllık isteğe bağlı eğitim|İki yıllık zorunlu eğitim|Madde 26’ya göre ortaöğretim dört yıllık zorunlu eğitimdir.
1|12|Mülga|1739 sayılı Kanun’un öğretmenlikle ilgili hangi maddeleri 2022 yılında yürürlükten kaldırılmıştır?|43 ve 45|46 ve 48|50 ve 50/A|40 ve 42|Madde 43 ve 45, 7354 sayılı Kanun ile 2022’de mülga olmuştur.
1|13|Yaz izni|1739 sayılı Kanun’a göre öğretmenler yaz tatilinde ne kadar süre izinli sayılır?|Aralıksız iki ay|Bir ay|Kırk beş gün|Üç ay|Madde 50/A’ya göre öğretmenler yaz tatilinde aralıksız iki ay izinlidir.
1|15|Sorumluluk|1739 sayılı Kanun’a göre eğitim hizmetlerinin yürütülmesi, gözetim ve denetiminden kim sorumludur?|Millî Eğitim Bakanlığı|Valilikler|Talim ve Terbiye Kurulu|Okul müdürlükleri|Madde 56’ya göre bu sorumluluk Millî Eğitim Bakanlığına aittir.
`;
