// Ünite 2 · Öğrenci profili. Kaynak: TYMM Ortak Metni, s. 6–12.

export const unit = {
  n: 2,
  title: 'Öğrenci profili',
  short: 'Yetkin ve erdemli insan',
  color: '#3A6EA5',
  e: '🧑‍🎓',
  cards: [
    { id: 't2-hedef', e: '🎯', t: 'Nihai hedef: yetkin ve erdemli insan', p: 6,
      s: ['Modelin nihai hedefi **yetkin ve erdemli insan** yetiştirmektir.',
          '**Yetkinlik**, bir alanda gereken bilgi ve beceriye sahip olmaktır.',
          '**Erdem**, ruhsal olgunluktur. Yani ahlaken övülen özelliklerdir.',
          'Bu ikisi birbirini tamamlar.'],
      q: 'Modelin nihai hedefi nedir?', a: 'Yetkin ve erdemli insanlar yetiştirmek',
      h: 'Yetkin = bilir ve yapar. Erdemli = iyi insandır.' },
    { id: 't2-ontolojik', e: '🫀', t: 'Ontolojik bütünlük', p: 6,
      s: ['**Ontolojik bütünlük**, insana bakışı anlatır.',
          'İnsan ruh ve bedenden oluşan bir bütündür.',
          'Öğrencinin bedensel, zihinsel, ruhsal ve sosyal yönü **dengeli** gelişmelidir.',
          'Bu bütünlüğü korumanın koşulu kişinin kendini yönetebilmesidir.'],
      q: 'Ontolojik bütünlük neyi ifade eder?', a: 'Ruh ve beden bütünlüğünü',
      h: 'Ontoloji = varlık. İnsan varlığı ruh + beden.' },
    { id: 't2-epistemolojik', e: '🧠', t: 'Epistemolojik bütünlük', p: 6,
      s: ['**Epistemolojik bütünlük**, bilgiye bakışı anlatır.',
          'Başlığı **bilgi ve bilgeliktir**.',
          'Öğrencinin nasıl düşündüğü ve bilgiye nasıl eriştiği ile ilgilidir.',
          'Bilgiyi sorun çözmek ve ahlaki karar almak için kullanan kişi bilge olur.'],
      q: 'Epistemolojik bütünlüğün başlığı nedir?', a: 'Bilgi ve bilgelik',
      h: 'Epistemoloji = bilgi bilimi.' },
    { id: 't2-zamansal', e: '⏳', t: 'Zamansal bütünlük', p: 7,
      s: ['**Zamansal bütünlük**, eğitim sürecine bakışı anlatır.',
          'Başlığı **geçmişten geleceğe eğitimdir**.',
          'Öğrenci, içinde büyüdüğü toplumla ortak bir geçmişe sahiptir.',
          'Toplumun tarihsel tecrübesi eğitime katılır.'],
      q: 'Zamansal bütünlüğün başlığı nedir?', a: 'Geçmişten geleceğe eğitim',
      h: 'Zaman = geçmişten geleceğe.' },
    { id: 't2-aksiyolojik', e: '🌸', t: 'Aksiyolojik olgunluk', p: 7,
      s: ['**Aksiyolojik olgunluk**, değerlere bakışı anlatır.',
          'Başlığı ahlaki bilinç ve **estetik bakış açısıdır**.',
          'Öğrenci değerleri anlar ve onlara uygun davranır.',
          'Bu olgunluk Erdem-Değer-Eylem Çerçevesi’nin **temelidir**.'],
      q: 'Erdem-Değer-Eylem Çerçevesi’nin temelini hangi kavram oluşturur?', a: 'Aksiyolojik olgunluk',
      h: 'Aksiyoloji = değer bilimi. Bu dördün tek "olgunluk" olanı.',
      x: ['✅ ontolojik **bütünlük**, epistemolojik **bütünlük**, zamansal **bütünlük**',
          '✅ aksiyolojik **olgunluk**. Diğer üçü gibi "bütünlük" denmez.'] },
    { id: 't2-on', e: '🔟', t: 'On profil özelliği', p: 8,
      s: ['Öğrenci profilinde **on özellik** vardır.',
          'Ahlaklı, bilge, cesaretli, estetik ve iradeli.',
          'Merhametli, sağlıklı, sorgulayıcı, üretken ve vatansever.',
          'Bu on özellik iki bütünlük alanına ayrılır: **ruh ve beden**.'],
      q: 'Öğrenci profilinde kaç özellik vardır?', a: 'On özellik',
      h: 'Alfabetik sırayla say: A-B-C-E-İ, M-S-S-Ü-V.' },
    { id: 't2-kgrp', e: '🧭', t: 'Profil ve rehberlik', p: 55,
      s: ['On profil özelliği rehberlik programının da **dayanağıdır**.',
          'Bu programın adı **Kapsamlı Gelişimsel Rehberlik Programı**, kısaca KGRP’dir.',
          'Yani rehberlik hizmetleri de aynı on özelliği hedefler.'],
      q: 'Öğrenci profilindeki on özellik hangi programın da dayanağıdır?', a: 'Kapsamlı Gelişimsel Rehberlik Programı (KGRP)',
      h: 'Profil = rehberliğin de pusulası.' },
  ],
};

export const rows = `
2|6|Nihai hedef|Türkiye Yüzyılı Maarif Modeli’nin nihai hedefi nedir?|Yetkin ve erdemli insanlar yetiştirmek|Merkezî sınavlarda başarıyı artırmak|Akademik bilgiyi en üst düzeye çıkarmak|Mesleki eğitimi yaygınlaştırmak|Metne göre modelin nihai hedefi yetkin ve erdemli insanlar yetiştirmektir.
2|6|Yetkinlik ve erdem|Ortak metne göre "ruhsal olgunluk, ahlaken övülen meziyetler" hangi kavramın tanımıdır?|Erdem|Yetkinlik|Beceri|Eğilim|Yetkinlik bilgi ve beceriye sahip olmaktır. Erdem ise ruhsal olgunluk ve ahlaken övülen meziyetlerdir.
2|6|Ontolojik bütünlük|"Ruh ve beden bütünlüğü" öğrenci profilinin hangi temeline karşılık gelir?|Ontolojik bütünlük|Epistemolojik bütünlük|Zamansal bütünlük|Aksiyolojik olgunluk|Ontolojik bütünlük insana bakışı anlatır ve ruh ile beden bütünlüğünü ifade eder.
2|6|Epistemolojik bütünlük|Öğrencinin nasıl düşündüğü ve bilgiye nasıl eriştiği ile ilgili olan temel hangisidir?|Epistemolojik bütünlük|Ontolojik bütünlük|Zamansal bütünlük|Aksiyolojik olgunluk|Epistemolojik bütünlük bilgiye bakışı anlatır. Başlığı bilgi ve bilgeliktir.
2|7|Zamansal bütünlük|"Geçmişten geleceğe eğitim" başlığı hangi kavramla ilgilidir?|Zamansal bütünlük|Ontolojik bütünlük|Epistemolojik bütünlük|Aksiyolojik olgunluk|Zamansal bütünlük eğitim sürecini geçmişten geleceğe uzanan bir süreç olarak ele alır.
2|7|Aksiyolojik olgunluk|Erdem-Değer-Eylem Çerçevesi’nin temelini oluşturan kavram hangisidir?|Aksiyolojik olgunluk|Ontolojik bütünlük|Epistemolojik bütünlük|Zamansal bütünlük|Metne göre aksiyolojik olgunluk Erdem-Değer-Eylem Çerçevesi’nin temelini oluşturur.
2|7|Dört temel|Öğrenci profilinin dört temelinden hangisi "bütünlük" değil "olgunluk" olarak adlandırılır?|Aksiyolojik|Ontolojik|Epistemolojik|Zamansal|Ontolojik, epistemolojik ve zamansal bütünlük vardır. Değerlere bakış ise aksiyolojik olgunluk olarak adlandırılır.
2|8|On özellik|Aşağıdakilerden hangisi öğrenci profilindeki on özellikten biri değildir?|Rekabetçi|Merhametli|Sorgulayıcı|İradeli|On özellik: ahlaklı, bilge, cesaretli, estetik, iradeli, merhametli, sağlıklı, sorgulayıcı, üretken, vatansever.
2|8|On özellik|Aşağıdakilerin hangisinde verilenlerin tamamı öğrenci profili özelliğidir?|Bilge, üretken, vatansever|Bilge, lider, girişimci|Üretken, rekabetçi, sağlıklı|Cesaretli, dijital, akademik|Bilge, üretken ve vatansever profil özelliklerindendir. Lider, girişimci, rekabetçi, dijital ve akademik profil özelliği değildir.
2|8|Bütünlük alanları|Öğrenci profilindeki on özellik hangi iki bütünlük alanına ayrılmıştır?|Ruh ve beden|Bilgi ve beceri|Birey ve toplum|Okul ve aile|Metne göre öğrenci profilini oluşturan iki bütünlük alanı on profil özelliğine ayrılmıştır. Bu alanlar ruh ve bedendir.
2|55|KGRP|Öğrenci profilindeki on özellik aşağıdaki programlardan hangisinin de dayanağını oluşturur?|Kapsamlı Gelişimsel Rehberlik Programı|Sosyal Sorumluluk Programı|Okul Temelli Planlama|Değerler Eğitimi Yönergesi|On profil özelliği, KGRP olarak adlandırılan rehberlik programlarının dayanağıdır.
`;
