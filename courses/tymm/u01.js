// Ünite 1 · Modelin temeli. Kaynak: TYMM Ortak Metni, s. 4–6.

export const unit = {
  n: 1,
  title: 'Modelin temeli',
  short: 'Köklerden geleceğe',
  color: '#2E7D5B',
  e: '🌳',
  cards: [
    { id: 't1-slogan', e: '🌳', t: 'Modelin sloganı ve yapısı', p: 4,
      s: ['Modelin sloganı **"Köklerden Geleceğe"** sözüdür.',
          'Eğitimin bir ayağı geçmişe dayanır. Öbür ayağı geleceğe açılan bir kapıdır.',
          'Model **bütüncül** bir eğitim modelidir. Yani parçaları birbirinden ayrı düşünülmez.',
          'Dört ana parçası vardır: temel yaklaşım, **öğrenci profili**, Erdem-Değer-Eylem Çerçevesi ve Beceriler Çerçevesi.'],
      q: 'Türkiye Yüzyılı Maarif Modeli’nin sloganı nedir?', a: 'Köklerden Geleceğe',
      h: 'Kökler geçmiş, gelecek kapı. İkisi birlikte bütüncül model.' },
    { id: 't1-selim', e: '💡', t: 'Üç "selim" nesil', p: 5,
      s: ['Model üç özelliği olan nesiller yetiştirmek ister.',
          '**Aklıselim**, yani sağlıklı ve doğru düşünen akıl.',
          '**Kalbiselim**, yani temiz ve iyi niyetli kalp.',
          '**Zevkiselim**, yani güzeli sezen incelikli zevk.',
          'Bu üç kavram medeniyetimizin temel kavramları olarak anılır.'],
      q: 'Model hangi üç kavrama sahip nesiller yetiştirmeyi hedefler?', a: 'Aklıselim, kalbiselim ve zevkiselim',
      h: 'Akıl, kalp, zevk. Üçü de "selim", yani sağlam.' },
    { id: 't1-denge', e: '⚖️', t: 'Beş denge', p: 5,
      s: ['Model eğitimde beş dengeyi gözetir.',
          'Birincisi **madde ile mana** dengesidir.',
          'Sonra akıl ile duygu, nefis ile vicdan dengesi gelir.',
          'Son ikisi **insan ile toplum** ve zaman ile mekân dengesidir.'],
      q: 'Aşağıdakilerden hangisi modelin gözettiği dengelerden biridir?', a: 'Nefis ile vicdan',
      h: 'Madde-mana, akıl-duygu, nefis-vicdan, insan-toplum, zaman-mekân.',
      x: ['✅ **madde ile mana** dengesi modelde var.',
          '❌ "bilgi ile sınav" dengesi modelde yok.'] },
    { id: 't1-hak', e: '🤝', t: 'Eğitim bir hak ve bir ödev', p: 5,
      s: ['Modelde eğitim herkes için **hayat boyu** bir temel haktır.',
          'Eğitim aynı zamanda toplum için bir ödevdir.',
          'Tüm politikalar eğitim hakkını ve **fırsat eşitliğini** sağlamak için uygulanır.',
          'İnanç, kimlik ya da gelir yüzünden hiçbir öğrenci dezavantajlı olmamalıdır.'],
      q: 'Modelde eğitim nasıl görülür?', a: 'Herkesin hayat boyu erişimi güvence altında olan temel bir hak',
      h: 'Hak + ödev + fırsat eşitliği.' },
    { id: 't1-bilme', e: '📚', t: 'Bilme ve sorumluluk', p: 5,
      s: ['Modelde **bilme** ile **sorumluluk** birbirini tamamlar.',
          'Bilgiye sahip olan kişi bir sorumluluk da üstlenir.',
          'Bu sorumluluk kişinin kendisine, topluma, insanlığa ve tüm evrene yöneliktir.'],
      q: 'Modelde birbirini bütünleyen iki temel kavram hangileridir?', a: 'Bilme ve sorumluluk',
      h: 'Bilen sorumludur.' },
    { id: 't1-turkce', e: '🗣️', t: 'Türkçe ve disiplinler', p: 5,
      s: ['Türkçenin öğretimi ve geliştirilmesi eğitimde **temel bir politikadır**.',
          'Dil, insanın düşünce kurmasının ve değer üretmesinin temel aracıdır.',
          'Eğitimde esas olan **disiplinler arası** yaklaşımdır.',
          'Gerekirse disiplinler üstü ve disiplinler ötesi yaklaşım da kullanılır.'],
      q: 'Modelde eğitim süreçlerini zenginleştirmek için esas alınan yaklaşım hangisidir?', a: 'Disiplinler arası yaklaşım',
      h: 'Esas: arası. Gerekirse: üstü ve ötesi.' },
    { id: 't1-dayanak', e: '⚖️', t: 'Programların dayanağı', p: 6,
      s: ['Öğretim programları **1739 sayılı Kanun’un 2. maddesine** dayanır.',
          'Bu madde Türk Millî Eğitiminin genel amaçlarını ve temel ilkelerini sayar.',
          'Programlar **Türkiye Yeterlilikler Çerçevesi** ile de uyumludur.',
          'Bu bağlantı hem TYMM hem mevzuat sorusu olabilir.'],
      q: 'Öğretim programları hangi kanun maddesi esas alınarak hazırlanmıştır?', a: '1739 sayılı Kanun’un 2. maddesi',
      h: '1739/2 = genel amaçlar. TYMM’nin yasal temeli.' },
    { id: 't1-basvuru', e: '📘', t: 'Ortak metin bir başvuru metnidir', p: 6,
      s: ['Ortak metin, işler yapılırken başvurulan bir **başvuru metnidir**.',
          'Program geliştirme, ders kitabı ve ölçme işleri bu metne göre yapılır.',
          'Rehberlik, öğrenme ortamı tasarımı ve **öğretmen gelişimi** de bu metne dayanır.'],
      q: 'TYMM Öğretim Programları Ortak Metni nasıl nitelendirilir?', a: 'Başvuru metni',
      h: 'Ortak metin = herkesin baktığı ana kaynak.' },
  ],
};

export const rows = `
1|4|Slogan|Türkiye Yüzyılı Maarif Modeli’nin sloganı aşağıdakilerden hangisidir?|Köklerden Geleceğe|Geçmişten Bugüne|Bilgiden Bilgeliğe|Okuldan Hayata|Modelin sloganı "Köklerden Geleceğe" sözüdür. Eğitimin bir ayağı geçmişe, öbür ayağı geleceğe uzanır.
1|4|Modelin parçaları|Aşağıdakilerden hangisi modeli oluşturan dört ana parçadan biri değildir?|Merkezî sınav sistemi|Öğrenci profili|Erdem-Değer-Eylem Çerçevesi|Beceriler Çerçevesi|Dört parça: temel yaklaşım, öğrenci profili, Erdem-Değer-Eylem Çerçevesi ve Beceriler Çerçevesi.
1|5|Üç selim|Modelin yetiştirmeyi hedeflediği nesillerin üç özelliği hangi seçenekte doğru verilmiştir?|Aklıselim, kalbiselim, zevkiselim|Akıllı, bilgili, başarılı|Aklıselim, sabırlı, çalışkan|Kalbiselim, yetkin, üretken|Model aklıselim, kalbiselim ve zevkiselim nesiller yetiştirmeyi hedefler.
1|5|Beş denge|Aşağıdakilerden hangisi modelin gözettiği beş dengeden biri değildir?|Teori ile sınav|Madde ile mana|Akıl ile duygu|Zaman ile mekân|Beş denge: madde-mana, akıl-duygu, nefis-vicdan, insan-toplum, zaman-mekân.
1|5|Eğitim hakkı|Modele göre eğitimle ilgili tüm politika ve uygulamalar öncelikle neyi sağlamak amacıyla uygulanır?|Eğitim hakkının kullanımını ve fırsat eşitliğini|Merkezî sınav başarısını|Okullar arası rekabeti|Ders saatlerinin artırılmasını|Metne göre tüm politika ve uygulamalar eğitim hakkının kullanımını ve fırsat eşitliğini sağlamak amacıyla uygulanır.
1|5|Bilme ve sorumluluk|Modelde birbirini bütünleyen iki temel kavram olarak hangileri verilmiştir?|Bilme ve sorumluluk|Bilgi ve sınav|Hak ve ödül|Beceri ve not|Modelde bilme ile sorumluluk birbirini bütünleyen iki temel kavramdır.
1|5|Türkçe|Modelde Türkçenin öğretimi ve geliştirilmesi nasıl tanımlanır?|Temel bir politika|Seçmeli bir alan|Yalnızca ilkokulun görevi|Yabancı dil öğretiminin parçası|Türkçenin öğretimi ve geliştirilmesi eğitim sisteminde temel bir politika olarak yer alır.
1|5|Disiplinler arası|Modelde eğitim süreçlerini zenginleştirmek için esas alınan yaklaşım hangisidir?|Disiplinler arası|Tek disiplinli|Disiplinler ötesi|Konu merkezli|Esas olan disiplinler arası yaklaşımdır. Gerektiğinde disiplinler üstü ve ötesi yaklaşımlar da kullanılır.
1|6|Dayanak|Öğretim programları hangi kanun maddesindeki genel amaçlar ve temel ilkeler esas alınarak hazırlanmıştır?|1739 sayılı Kanun md. 2|222 sayılı Kanun md. 1|657 sayılı Kanun md. 3|Anayasa md. 42|Programlar 1739 sayılı Millî Eğitim Temel Kanunu’nun 2. maddesi esas alınarak hazırlanmıştır.
1|6|Yeterlilikler|Programların ilgi ve yeteneklere göre öğrenciyi mesleğe, yükseköğretime ve hayata hazırlaması hangi çerçevede ifade bulan yetkinliklerle ilişkilendirilmiştir?|Türkiye Yeterlilikler Çerçevesi|Avrupa Dil Portfolyosu|PISA çerçevesi|Ulusal Meslek Standartları|Metin, programların Türkiye Yeterlilikler Çerçevesi’nde ifadesini bulan yetkinlikleri kazandırmaya yönelik olduğunu söyler.
1|6|Başvuru metni|Program geliştirme, ders kitabı hazırlama ve öğretmen gelişimi çalışmalarında başvurulacak metin hangisidir?|TYMM Öğretim Programları Ortak Metni|Talim ve Terbiye Kurulu yönetmeliği|Ortaöğretim kurumları yönetmeliği|Millî Eğitim Şûrası kararları|Ortak metin bu çalışmaların tamamında başvuru metni niteliğindedir.
`;
