// Ünite 4 · Eğilimler, fiziksel ve alan becerileri. Kaynak: TYMM Ortak Metni, s. 15, 22–34.

export const unit = {
  n: 4,
  title: 'Eğilimler ve alan becerileri',
  short: '21 eğilim, 10 alan',
  color: '#C2683B',
  e: '🧲',
  cards: [
    {
      "id": "ek-zaman",
      "e": "🔎",
      "t": "Olayların zamanını düşünmek",
      "p": 29,
      "s": [
        "Kronoloji, olayları zamana göre sıralamaktır.",
        "Önce olayların tarihlerini belirle.",
        "Sonra hangi olayın önce geldiğini bul.",
        "Bu beceri sosyal bilimler alanına girer."
      ],
      "q": "Bir olay dizisini zaman şeridine yerleştirmek hangi beceridir?",
      "a": "Zamanı algılama ve kronolojik düşünme.",
      "h": "Tarihleri bul ve sırala.",
      "x": [
        "✅ Olayları **yıllarına** göre sıralar.",
        "❌ Olayları **adlarına** göre sıralar."
      ],
      "practice": "Bir öğrenci aynı şehrin farklı yıllara ait fotoğraflarını en eskiden en yeniye diziyor. Hangi beceri öne çıkar?"
    },
    { id: 't4-egilim', e: '🧲', t: 'Eğilim nedir?', p: 22,
      s: ['**Eğilim**, bir becerinin eyleme geçmesini sağlayan zihinsel örüntüdür.',
          'Yani beceriyi kullanma isteği ve alışkanlığıdır.',
          'Modelde toplam **21 eğilim** vardır.',
          'Üç gruba ayrılır: benlik, sosyal ve entelektüel eğilimler.'],
      q: 'TYMM’de toplam kaç eğilim vardır?', a: '21 (6 benlik + 5 sosyal + 10 entelektüel)',
      h: '6 + 5 + 10 = 21.' },
    { id: 't4-benlik', e: '🪞', t: 'E1: altı benlik eğilimi', p: 23,
      s: ['Benlik eğilimleri kişinin kendisiyle ilgilidir.',
          '**Merak**, bağımsızlık, azim ve kararlılık.',
          'Kendine inanma, yani **öz yeterlilik**.',
          'Kendine güvenme, yani öz güven. Son olarak seçicilik.'],
      q: 'Aşağıdakilerden hangisi benlik eğilimidir: merak mı, empati mi?', a: 'Merak',
      h: 'Benlik = ben: merak ederim, bağımsızım, azimliyim, inanırım, güvenirim, seçerim.' },
    { id: 't4-sosyal', e: '🤝', t: 'E2: beş sosyal eğilim', p: 24,
      s: ['Sosyal eğilimler başkalarıyla ilişkimizle ilgilidir.',
          '**Empati** ve sorumluluk.',
          'Girişkenlik ve güven.',
          'Son olarak **oyunseverlik**.'],
      q: 'Beş sosyal eğilim hangileridir?', a: 'Empati, sorumluluk, girişkenlik, güven, oyunseverlik',
      h: 'ESGGO: Empati, Sorumluluk, Girişkenlik, Güven, Oyunseverlik.' },
    { id: 't4-entelektuel', e: '🔬', t: 'E3: on entelektüel eğilim', p: 24,
      s: ['Entelektüel eğilimler düşünme alışkanlıklarıdır.',
          'Muhakeme, odaklanma, **yaratıcılık**, gerçeği arama, açık fikirlilik.',
          'Analitiklik, sistematiklik, soru sorma, şüphe duyma ve **eleştirel bakma**.'],
      q: 'Aşağıdakilerden hangisi entelektüel eğilimdir: oyunseverlik mi, şüphe duyma mı?', a: 'Şüphe duyma',
      h: 'Entelektüel = düşünce: soru sor, şüphe duy, eleştirel bak.' },
    { id: 't4-oz', e: '🪞', t: 'Öz yeterlilik ile öz güven farkı', p: 23,
      s: ['İkisi de benlik eğilimidir ama farklıdır.',
          '**Öz yeterlilik**, belli bir işi yapabileceğine inanmaktır.',
          '**Öz güven**, kendi yeteneğine ve kapasitesine genel olarak güvenmektir.'],
      q: '"Bu projeyi planlayıp bitirebilirim" inancı hangi eğilimdir?', a: 'Kendine inanma (öz yeterlilik)',
      h: 'Yeterlilik = bu işe yeterim. Güven = kendime güvenirim.',
      x: ['✅ "Bu deneyi adım adım **yapabilirim**." Bu öz yeterlilik.',
          '✅ "Ben **yetenekli biriyim**." Bu öz güven.'] },
    { id: 't4-orgu', e: '🔄', t: 'Aynı kelime, farklı görev', p: 15,
      s: ['Bazı kavramlar hem beceri hem eğilim hem değer olarak geçer.',
          'Eleştirel düşünme bir eylemse **beceridir**.',
          'Bir düşünme alışkanlığıysa "eleştirel bakma" **eğilimidir**.',
          'Sorumluluk eylemi başlatıyorsa eğilimdir. Davranışı biçimlendiriyorsa değerdir.'],
      q: 'Sorumluluk, insanın davranışlarını biçimlendirme görevi üstlendiğinde ne olarak tanımlanır?', a: 'Değer',
      h: 'Eylem = beceri. Alışkanlık = eğilim. Davranışa yön veren = değer.',
      x: ['✅ Eleştirel düşünme **becerisi** KB3.3.',
          '✅ Eleştirel bakma **eğilimi** E3.10.'] },
    { id: 't4-fiziksel', e: '🤸', t: 'Fiziksel beceriler', p: 22,
      s: ['**Fiziksel beceri**, kol, bacak, gövde ve kasların doğru ve tutarlı hareketidir.',
          'Diğer becerilerden ayrı değil, onlarla birlikte ele alınır.',
          'Örnekler: deney yapma, harita becerisi, matematiksel araçla çalışma.'],
      q: 'Fiziksel beceriler modelde nasıl ele alınır?', a: 'Diğer beceri, eğilim ve değerlerle bağlantılı ve bütüncül biçimde',
      h: 'Beden de düşünür: deney yapmak hem el hem akıl işidir.' },
    { id: 't4-alan', e: '📚', t: 'Alan becerileri: on alan', p: 26,
      s: ['**Alan becerileri** bir derse özgü becerilerdir.',
          'Türkçe, matematik, fen bilimleri, sosyal bilimler, sanat.',
          'Beden eğitimi-oyun ve spor, bilişim teknolojileri ve yazılım, tasarım.',
          'Din eğitimi ve öğretimi, yabancı dil.',
          'Ayrıntılı listeler eklerdedir.'],
      q: 'Bir derse özgü yapılandırılan becerilere ne ad verilir?', a: 'Alan becerileri',
      h: 'Kavramsal beceri her derste ortak, alan becerisi derse özel.' },
    { id: 't4-icerik', e: '📦', t: 'Öğrenme çıktısı ve içerik çerçevesi', p: 33,
      s: ['**Öğrenme çıktısı**, öğrencinin ne yapabileceğini söyleyen ifadedir.',
          '**İçerik çerçevesi**, derse ait bilgi kümeleridir.',
          'Kavramsal ve alan becerileri içerik çerçevesiyle birleşip çıktıyı oluşturur.'],
      q: 'Derse ait bilgi kümelerini temsil eden bileşen hangisidir?', a: 'İçerik çerçevesi',
      h: 'Çıktı = ne yapacak. İçerik = neyi bilecek.' },
  ],
};

export const rows = `
4|22|Eğilim sayısı|TYMM’de tanımlanan eğilimlerin toplam sayısı kaçtır?|21|20|18|24|Altı benlik, beş sosyal ve on entelektüel eğilim vardır. Toplam 21 eğilim.
4|23|Benlik eğilimleri|Aşağıdakilerden hangisi benlik eğilimlerinden biridir?|Seçicilik|Empati|Oyunseverlik|Analitiklik|Altı benlik eğilimi: merak, bağımsızlık, azim ve kararlılık, öz yeterlilik, öz güven, seçicilik.
4|23|Benlik eğilimleri|Aşağıdakilerden hangisi benlik eğilimleri arasında yer almaz?|Girişkenlik|Merak|Bağımsızlık|Azim ve kararlılık|Girişkenlik bir sosyal eğilimdir.
4|24|Sosyal eğilimler|Aşağıdakilerden hangisi sosyal eğilimlerden biridir?|Oyunseverlik|Merak|Sistematiklik|Seçicilik|Beş sosyal eğilim: empati, sorumluluk, girişkenlik, güven, oyunseverlik.
4|24|Entelektüel eğilimler|Aşağıdakilerden hangisi entelektüel eğilimlerden biri değildir?|Empati|Şüphe duyma|Açık fikirlilik|Gerçeği arama|Empati bir sosyal eğilimdir. Diğerleri entelektüel eğilimdir.
4|24|Entelektüel eğilimler|TYMM’de kaç entelektüel eğilim tanımlanmıştır?|10|6|5|8|On entelektüel eğilim vardır: muhakeme, odaklanma, yaratıcılık, gerçeği arama, açık fikirlilik, analitiklik, sistematiklik, soru sorma, şüphe duyma, eleştirel bakma.
4|23|Öz yeterlilik|"Belirlenen hedefleri gerçekleştirmek için gerekli eylemleri planlama ve yürütme becerisine olan kişisel inanç" hangi eğilimdir?|Kendine inanma (öz yeterlilik)|Kendine güvenme (öz güven)|Azim ve kararlılık|Bağımsızlık|Bu tanım öz yeterliliğe aittir. Öz güven ise yeteneğe ve kapasiteye genel inançtır.
4|15|Örgü|Ortak metne göre sorumluluk, kişinin duygu, düşünce ve davranışlarını biçimlendirme görevi üstlendiğinde ne olarak tanımlanır?|Değer|Eğilim|Kavramsal beceri|Alan becerisi|Sorumluluk bir beceriyi eyleme dönüştürmede eğilim, davranışları biçimlendirdiğinde değer olarak tanımlanır.
4|15|Örgü|Eleştirel düşünme, becerilerin tetikleyicisi olan bir zihinsel örüntü olarak ele alındığında hangi adı alır?|Eleştirel bakma eğilimi|Eleştirel düşünme becerisi|Sorgulama becerisi|Analitiklik değeri|Metne göre eleştirel düşünme, zihinsel örüntü olarak ele alındığında eleştirel bakma eğilimi olarak işlev görür.
4|22|Fiziksel beceri|"Kol, bacak, gövde ve kas gruplarının doğru ve tutarlı hareketleri" hangi beceri türünü tanımlar?|Fiziksel beceriler|Alan becerileri|Temel beceriler|Sosyal-duygusal beceriler|Bu tanım fiziksel becerilere aittir.
4|26|Alan becerileri|Aşağıdakilerden hangisi alan becerisi tanımlanan on alandan biri değildir?|Rehberlik|Tasarım|Bilişim teknolojileri ve yazılım|Din eğitimi ve öğretimi|On alan: Türkçe, matematik, fen bilimleri, sosyal bilimler, sanat, beden eğitimi-oyun ve spor, bilişim teknolojileri ve yazılım, tasarım, din eğitimi ve öğretimi, yabancı dil.
4|34|İçerik çerçevesi|İlgili derse ait bilgi kümelerini temsil eden bileşen hangisidir?|İçerik çerçevesi|Öğrenme kanıtları|Temel kabuller|Programlar arası bileşenler|İçerik çerçevesi, derse ait bilgi kümelerini temsil eder.
4|29|Olayların zamanını düşünmek|Bir öğrenci aynı şehrin farklı yıllara ait fotoğraflarını en eskiden en yeniye diziyor. Hangi beceri öne çıkar?|Kronolojik düşünme|Tarihsel empati|Sosyal katılım|Felsefi sorgulama|Öğrenci geçmişteki bir insanın bakış açısını araştırmıyor. Fotoğrafların zaman sırasını kuruyor.
`;
