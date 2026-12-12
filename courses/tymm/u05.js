// Ünite 5 · Programlar arası bileşenler. Kaynak: TYMM Ortak Metni, s. 35–42.

export const unit = {
  n: 5,
  title: 'Programlar arası bileşenler',
  short: 'Duygu, değer, okuryazarlık',
  color: '#B8860B',
  e: '💎',
  cards: [
    { id: 't5-uc', e: '🧷', t: 'Her derste ortak üç bileşen', p: 35,
      s: ['Bazı bileşenler tek bir derse ait değildir. Tüm derslerde yer alır.',
          'Bunlara **programlar arası bileşenler** denir.',
          'Birincisi sosyal-duygusal öğrenme becerileridir.',
          'İkincisi **Erdem-Değer-Eylem Çerçevesi**dir.',
          'Üçüncüsü sistem düşüncesi ve okuryazarlık becerileridir.'],
      q: 'Programlar arası bileşenler hangileridir?', a: 'Sosyal-duygusal öğrenme becerileri, Erdem-Değer-Eylem Çerçevesi, sistem düşüncesi ve okuryazarlık becerileri',
      h: 'Duygu, değer, okuryazarlık.' },
    { id: 't5-sdo1', e: '💗', t: 'Sosyal-duygusal: benlik becerileri', p: 36,
      s: ['Sosyal-duygusal öğrenme becerileri **dokuz** tanedir. Üç gruba ayrılır.',
          'İlk grup **benlik becerileridir**.',
          'Kendini tanıma, yani öz farkındalık.',
          'Kendini düzenleme, yani öz düzenleme.',
          'Kendine uyarlama, yani öz yansıtma.'],
      q: 'Üç benlik becerisi hangileridir?', a: 'Kendini tanıma, kendini düzenleme, kendine uyarlama',
      h: 'Tanı, düzenle, uyarla.' },
    { id: 't5-sdo2', e: '🫂', t: 'Sosyal-duygusal: diğer iki grup', p: 36,
      s: ['İkinci grup **sosyal yaşam becerileridir**.',
          'Bunlar iletişim, iş birliği ve sosyal farkındalıktır.',
          'Üçüncü grup **ortak ya da birleşik becerilerdir**.',
          'Bunlar uyum, esneklik ve sorumlu karar vermedir.'],
      q: 'Sorumlu karar verme hangi sosyal-duygusal beceri grubundadır?', a: 'Ortak/birleşik beceriler',
      h: '3 + 3 + 3 = 9 beceri.',
      x: ['✅ **iletişim** sosyal yaşam becerisidir.',
          '✅ **esneklik** ortak/birleşik beceridir.'] },
    { id: 't5-zincir', e: '⛓️', t: 'Erdem-Değer-Eylem zinciri', p: 37,
      s: ['Değerler kişinin **eylemlerinde** görünür.',
          'Değerler de kişiyi **erdemlere** ulaştırır.',
          'Zincir şöyledir: önce eylem, sonra değer, sonra erdemli insan.',
          'Nihai iki hedef vardır: "Huzurlu Aile ve Toplum" ile "Yaşanabilir Çevrede Huzurlu İnsan".'],
      q: 'Erdem-Değer-Eylem Çerçevesi’nin iki nihai hedefi nedir?', a: 'Huzurlu Aile ve Toplum ile Yaşanabilir Çevrede Huzurlu İnsan',
      h: 'Eylem görünür, değer içtedir, erdem hedeftir.' },
    { id: 't5-cati', e: '🏠', t: 'Üç çatı değer', p: 37,
      s: ['Modelde **20 değer** vardır.',
          'Bunların üçü **çatı değerdir**: saygı, sorumluluk ve adalet.',
          'Çatı değer, diğer bütün değerlerle kesişen değerdir.'],
      q: 'Erdem-Değer-Eylem Çerçevesi’nde çatı değerler hangileridir?', a: 'Saygı, sorumluluk, adalet',
      h: 'SSA: Saygı, Sorumluluk, Adalet. Evin çatısı gibi her şeyi örter.' },
    { id: 't5-insan', e: '🧘', t: 'İnsan alanındaki altı değer', p: 37,
      s: ['Kişisel hayat için önemli değerler **insan** alanındadır.',
          'Tasarruf, sabır, mahremiyet.',
          'Mütevazılık, sağlıklı yaşam ve **çalışkanlık**.'],
      q: 'Sabır ve tasarruf hangi değer alanındadır?', a: 'İnsan',
      h: 'Kendime dönük değerler: sabır, tasarruf, çalışkanlık…' },
    { id: 't5-aile', e: '👨‍👩‍👧', t: 'Aile ve çevre alanları', p: 37,
      s: ['**Aile ve sosyal çevre** alanında yedi değer vardır.',
          'Sevgi, dostluk, özgürlük, dürüstlük, vatanseverlik, yardımseverlik, aile bütünlüğü.',
          '**Fiziksel çevre** alanında dört değer vardır.',
          'Temizlik, duyarlılık, estetik ve merhamet.'],
      q: 'Merhamet hangi değer alanında yer alır?', a: 'Fiziksel çevre',
      h: '3 çatı + 6 insan + 7 aile + 4 fiziksel çevre = 20.',
      x: ['✅ **dürüstlük** aile ve sosyal çevre alanındadır.',
          '✅ **merhamet** fiziksel çevre alanındadır. Dikkat, insan alanında değil.'] },
    { id: 't5-kaynasik', e: '🧵', t: 'Değerler nasıl işlenir?', p: 37,
      s: ['Değerler ayrı bir ders gibi işlenmez.',
          'Programa **kaynaşık** olarak, yani içine yedirilerek işlenir.',
          'Değerler arasında **hiyerarşi yoktur**.',
          'Değer, erdem ve eylem tablosu Ek-12’dedir.'],
      q: 'Değerler programın içinde nasıl işlenir?', a: 'Ayrık değil, programa kaynaşık olarak',
      h: 'Değer = yemeğin tuzu. Ayrı tabakta değil, içinde.' },
    { id: 't5-okur', e: '📖', t: 'Dokuz okuryazarlık becerisi', p: 41,
      s: ['Okuryazarlık becerileri **OB** koduyla gösterilir.',
          'Bilgi, dijital, finansal, görsel ve kültür okuryazarlığı.',
          'Vatandaşlık, veri, sürdürülebilirlik ve **sanat** okuryazarlığı.',
          'Bu beceriler **sistem düşüncesinin** bir parçası olarak ele alınır.'],
      q: 'Kaç okuryazarlık becerisi tanımlanmıştır?', a: 'Dokuz (OB1–OB9)',
      h: 'OB1 bilgi … OB9 sanat.' },
    { id: 't5-iliski', e: '🔀', t: 'Disiplinler ve beceriler arası ilişki', p: 42,
      s: ['**Disiplinler arası ilişki**, dersin başka derslerle bağlantısıdır.',
          '**Beceriler arası ilişki** başka bir şeydir.',
          'Öğrenme çıktısında yazmayan ama uygulamada kullanılan becerileri gösterir.'],
      q: 'Öğrenme çıktısında yer almayan ama uygulamada kullanılan beceriler hangi başlıkta gösterilir?', a: 'Beceriler arası ilişkiler',
      h: 'Disiplin = ders. Beceri = yetenek.' },
  ],
};

export const rows = `
5|35|Üç bileşen|Aşağıdakilerden hangisi programlar arası bileşenlerden biri değildir?|Alan becerileri|Sosyal-duygusal öğrenme becerileri|Erdem-Değer-Eylem Çerçevesi|Sistem düşüncesi ve okuryazarlık becerileri|Alan becerileri derse özgüdür. Programlar arası bileşenler tüm derslerde ortak olan üç bileşendir.
5|36|Benlik becerileri|Aşağıdakilerden hangisi sosyal-duygusal öğrenme becerilerinden benlik becerileri arasında yer alır?|Kendini düzenleme|İş birliği|Esneklik|Sosyal farkındalık|Benlik becerileri: kendini tanıma, kendini düzenleme, kendine uyarlama.
5|36|Sosyal yaşam|Sosyal yaşam becerileri hangi seçenekte doğru verilmiştir?|İletişim, iş birliği, sosyal farkındalık|Uyum, esneklik, sorumlu karar verme|Empati, güven, girişkenlik|Kendini tanıma, düzenleme, uyarlama|Sosyal yaşam becerileri iletişim, iş birliği ve sosyal farkındalıktır.
5|36|Ortak beceriler|"Uyum, esneklik ve sorumlu karar verme" hangi beceri grubunu oluşturur?|Ortak/birleşik beceriler|Benlik becerileri|Sosyal yaşam becerileri|Üst düzey düşünme becerileri|Bu üç beceri sosyal-duygusal öğrenme becerilerinden ortak/birleşik becerilerdir.
5|37|Nihai hedef|Erdem-Değer-Eylem Çerçevesi’nin nihai hedefleri hangi seçenekte doğru verilmiştir?|Huzurlu Aile ve Toplum, Yaşanabilir Çevrede Huzurlu İnsan|Başarılı Öğrenci, Güçlü Okul|Bilgili Birey, Rekabetçi Toplum|Yetkin Öğretmen, Etkili Yönetici|Modelin ana hedefi "Huzurlu Aile ve Toplum" ile "Yaşanabilir Çevrede Huzurlu İnsan"a ulaşmaktır.
5|37|Çatı değerler|Erdem-Değer-Eylem Çerçevesi’nde çatı değerler hangileridir?|Saygı, sorumluluk, adalet|Sevgi, saygı, dürüstlük|Adalet, merhamet, vatanseverlik|Sorumluluk, çalışkanlık, sabır|Metne göre saygı, sorumluluk ve adalet çatı değerlerdir.
5|37|Değer sayısı|Erdem-Değer-Eylem Çerçevesi’nde toplam kaç değer vardır?|20|10|15|23|3 çatı değer, 6 insan, 7 aile ve sosyal çevre, 4 fiziksel çevre değeri. Toplam 20.
5|37|İnsan alanı|Aşağıdaki değerlerden hangisi "insan" alanında yer alır?|Mahremiyet|Dostluk|Temizlik|Vatanseverlik|İnsan alanı: tasarruf, sabır, mahremiyet, mütevazılık, sağlıklı yaşam, çalışkanlık.
5|37|Fiziksel çevre|Aşağıdaki değerlerden hangisi "fiziksel çevre" alanında yer alır?|Merhamet|Sabır|Sevgi|Dürüstlük|Fiziksel çevre alanı: temizlik, duyarlılık, estetik, merhamet.
5|37|Aile ve sosyal çevre|Aşağıdaki değerlerden hangisi "aile ve sosyal çevre" alanında yer almaz?|Tasarruf|Özgürlük|Yardımseverlik|Aile bütünlüğü|Tasarruf insan alanındadır.
5|37|Kaynaşık|Ortak metne göre değerler öğretim programlarında nasıl işlenir?|Programa kaynaşık olarak|Ayrı bir değerler dersi olarak|Yalnızca rehberlik saatinde|Hiyerarşik bir sırayla|Değerler programın diğer ögelerinden ayrık değil, programa kaynaşık olarak işlenir.
5|41|Okuryazarlık|Aşağıdakilerden hangisi TYMM’de tanımlanan dokuz okuryazarlık becerisinden biri değildir?|Medya okuryazarlığı|Finansal okuryazarlık|Sürdürülebilirlik okuryazarlığı|Veri okuryazarlığı|Dokuz beceri: bilgi, dijital, finansal, görsel, kültür, vatandaşlık, veri, sürdürülebilirlik, sanat okuryazarlığı.
5|41|Okuryazarlık|TYMM’de kaç okuryazarlık becerisi tanımlanmıştır?|9|7|10|12|OB1’den OB9’a kadar dokuz okuryazarlık becerisi vardır.
5|42|Beceriler arası|Öğrenme çıktılarında kullanılmayan ancak uygulamalarda ilişkilendirilerek kullanılan becerileri ifade eden bölüm hangisidir?|Beceriler arası ilişkiler|Disiplinler arası ilişkiler|Programlar arası bileşenler|Temel kabuller|Program yapısında beceriler arası ilişkiler bu becerileri gösterir.
`;
