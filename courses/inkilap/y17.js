// Ünite 17 · Atatürk dönemi dış politika (1923–1938).
// Kapsam: öğretim programı kazanım 4.2 (program PDF s. 25).

export const unit = {
  n: 17,
  title: 'Atatürk dönemi dış politika',
  short: 'Yurtta sulh, cihanda sulh',
  color: '#3A6EA5',
  e: '🌐',
  cards: [
    { id: 'i17-ilke', e: '🕊️', t: 'Dış politikanın ilkesi', p: 25,
      s: ['Atatürk’ün dış politika ilkesi **"Yurtta sulh, cihanda sulh"** sözüdür.',
          'Yani ülkede barış, dünyada barış.',
          'Türkiye tam bağımsızlığı korudu. Sorunları **barışçı** yollarla çözmeye çalıştı.',
          'Lozan’da çözülemeyen sorunlar bu dönemde ele alındı.'],
      q: 'Atatürk döneminde dış politikanın temel ilkesi hangi sözle ifade edilir?', a: 'Yurtta sulh, cihanda sulh',
      h: 'Sulh = barış.' },
    { id: 'i17-mubadele', e: '🚢', t: 'Nüfus mübadelesi', p: 25,
      s: ['Türkiye ile Yunanistan **nüfus mübadelesi** yaptı. Mübadele, yani karşılıklı değişim.',
          'Sözleşme 30 Ocak 1923’te Lozan’da imzalandı.',
          'Yunanistan’daki Türkler Türkiye’ye, Türkiye’deki Rumlar Yunanistan’a göç etti.',
          '**İstanbul Rumları** ile **Batı Trakya Türkleri** mübadele dışında kaldı.',
          '1930’da Türk-Yunan dostluk antlaşması imzalandı.'],
      q: 'Nüfus mübadelesinin dışında tutulan gruplar hangileridir?', a: 'İstanbul Rumları ve Batı Trakya Türkleri',
      h: 'İstanbul Rumları kaldı, Batı Trakya Türkleri kaldı.' },
    { id: 'i17-musul', e: '🛢️', t: 'Musul Sorunu', p: 25,
      s: ['Musul Lozan’da çözülemedi. Sorun Türkiye ile **İngiltere** arasında kaldı.',
          '1924’te **Haliç Konferansı**nda anlaşma olmadı.',
          '1925’te Milletler Cemiyeti Musul’u İngiltere’nin mandasındaki **Irak**’a bıraktı.',
          '**5 Haziran 1926** Ankara Antlaşması ile Musul Irak’a bırakıldı.',
          'Türkiye’ye 25 yıl boyunca Musul petrol gelirinin yüzde 10’u verilecekti.'],
      q: 'Musul Sorunu hangi antlaşmayla sonuçlandı?', a: '1926 Ankara Antlaşması',
      h: 'Haliç 1924 olmadı, MC 1925, Ankara 1926.',
      x: ['✅ **1921 Ankara Antlaşması** Fransa ile, Güney Cephesi için yapıldı.',
          '✅ **1926 Ankara Antlaşması** İngiltere ile, Musul için yapıldı.'] },
    { id: 'i17-okul', e: '🏫', t: 'Yabancı okullar ve borçlar', p: 25,
      s: ['Yabancı okullar Türk kanunlarına ve **Maarif Vekâletinin** denetimine bağlandı.',
          'Bu okullarda Türkçe, tarih ve coğrafya dersleri Türk öğretmenlerce verilecekti.',
          'Osmanlı borçları Lozan’da paylaştırılmıştı.',
          'Türkiye kendi payına düşen borcu taksitlerle ödedi.'],
      q: 'Yabancı okullar hangi kuruma bağlandı?', a: 'Maarif Vekâletinin denetimine',
      h: 'Tam bağımsızlık eğitimde de.' },
    { id: 'i17-mc', e: '🌍', t: 'Milletler Cemiyeti üyeliği', p: 25,
      s: ['Türkiye **18 Temmuz 1932**’de Milletler Cemiyeti’ne üye oldu.',
          'Üyelik başvuru ile değil, **davet** ile oldu.',
          'Bu, Türkiye’nin uluslararası saygınlığını gösterir.',
          'Milletler Cemiyeti bugünkü Birleşmiş Milletler’in öncüsüdür.'],
      q: 'Türkiye Milletler Cemiyeti’ne hangi yıl üye oldu?', a: '1932',
      h: '1932, davetle.' },
    { id: 'i17-balkan', e: '🤝', t: 'Balkan Antantı', p: 25,
      s: ['İtalya’nın yayılmacı politikası Balkanlarda tedirginlik yarattı.',
          '**9 Şubat 1934**’te **Balkan Antantı** imzalandı.',
          'Üyeler: Türkiye, Yunanistan, Yugoslavya ve **Romanya**.',
          'Amaç Balkanlarda sınırların korunmasıydı.'],
      q: 'Balkan Antantı’nı imzalayan devletler hangileridir?', a: 'Türkiye, Yunanistan, Yugoslavya, Romanya',
      h: 'TYYR. Bulgaristan ve Arnavutluk yok.' },
    { id: 'i17-montro', e: '⚓', t: 'Montrö Boğazlar Sözleşmesi', p: 25,
      s: ['Lozan’da Boğazlar uluslararası bir komisyona bırakılmıştı.',
          '**20 Temmuz 1936**’da **Montrö Boğazlar Sözleşmesi** imzalandı.',
          'Boğazlar Komisyonu kaldırıldı.',
          'Boğazlar üzerinde tam egemenlik Türkiye’ye geçti. Boğazlara asker yerleştirildi.'],
      q: 'Boğazlarda tam egemenliği Türkiye’ye veren sözleşme hangisidir?', a: 'Montrö Boğazlar Sözleşmesi (1936)',
      h: 'Lozan’da komisyon, Montrö’de tam egemenlik.' },
    { id: 'i17-sadabat', e: '🕌', t: 'Sadabat Paktı', p: 25,
      s: ['**8 Temmuz 1937**’de **Sadabat Paktı** imzalandı.',
          'Üyeler: Türkiye, **İran**, Irak ve Afganistan.',
          'Pakt Tahran’daki Sadabat Sarayı’nda imzalandı.',
          'Amaç doğu sınırlarında güvenliği ve iş birliğini sağlamaktı.'],
      q: 'Sadabat Paktı’nı imzalayan devletler hangileridir?', a: 'Türkiye, İran, Irak, Afganistan',
      h: 'Balkan batıda, Sadabat doğuda.' },
    { id: 'i17-hatay', e: '🗺️', t: 'Hatay', p: 25,
      s: ['Hatay, Fransa’nın mandası olan Suriye’ye bağlı bırakılmıştı.',
          'Atatürk Hatay’ı **"kırk asırlık Türk yurdu"** olarak gördü.',
          'Milletler Cemiyeti kararıyla 1938’de **Hatay Devleti** kuruldu.',
          '**29 Haziran 1939**’da Hatay Meclisi Türkiye’ye katılma kararı aldı.',
          'Bu karar Atatürk’ün ölümünden sonra gerçekleşti.'],
      q: 'Hatay hangi tarihte Türkiye’ye katıldı?', a: '29 Haziran 1939',
      h: 'Hatay Devleti 1938, anavatana katılma 1939.' },
    { id: 'i17-olum', e: '🖤', t: 'Atatürk’ün ölümü', p: 25,
      s: ['Atatürk **10 Kasım 1938**’de İstanbul’da Dolmabahçe Sarayı’nda öldü.',
          '**11 Kasım 1938**’de **İsmet İnönü** cumhurbaşkanı seçildi.',
          'İnönü’ye **"Millî Şef"** denildi.'],
      q: 'Atatürk’ten sonra cumhurbaşkanı seçilen kişi kimdir?', a: 'İsmet İnönü (11 Kasım 1938)',
      h: '10 Kasım ölüm, 11 Kasım İnönü.' },
  ],
};

export const rows = `
17|25|İlke|Atatürk dönemi Türk dış politikasının temel ilkesi hangisidir?|Yurtta sulh, cihanda sulh|Ya istiklal ya ölüm|Hattı müdafaa yoktur, sathı müdafaa vardır|Egemenlik kayıtsız şartsız milletindir|Dış politikanın temel ilkesi "Yurtta sulh, cihanda sulh" sözüdür.
17|25|Mübadele|Türkiye ile Yunanistan arasındaki nüfus mübadelesinin dışında tutulan gruplar hangileridir?|İstanbul Rumları ve Batı Trakya Türkleri|Anadolu Rumları ve Girit Türkleri|Ege adalarındaki Türkler ve İzmir Rumları|Kıbrıs Türkleri ve İstanbul Ermenileri|Lozan’daki sözleşmeye göre İstanbul Rumları ve Batı Trakya Türkleri mübadele dışında kaldı.
17|25|Musul taraf|Musul Sorunu Türkiye ile hangi devlet arasında yaşanmıştır?|İngiltere|Fransa|İtalya|Irak|Musul İngiltere’nin mandasındaki Irak’a bağlıydı ve sorun İngiltere ile yaşandı.
17|25|Haliç|Musul Sorunu’nu çözmek için 1924’te yapılan ama sonuç alınamayan konferans hangisidir?|Haliç Konferansı|Londra Konferansı|Montrö Konferansı|San Remo Konferansı|Türkiye ile İngiltere 1924’te Haliç Konferansı’nda anlaşamadı.
17|25|Musul sonuç|Musul Sorunu hangi antlaşmayla sonuçlanmıştır?|1926 Ankara Antlaşması|1921 Ankara Antlaşması|Lozan Antlaşması|Montrö Sözleşmesi|5 Haziran 1926 Ankara Antlaşması ile Musul Irak’a bırakıldı.
17|25|Petrol|1926 Ankara Antlaşması’na göre Türkiye’ye Musul petrol gelirinin yüzde kaçı verilecekti?|10, 25 yıl boyunca|25, 10 yıl boyunca|5, süresiz|20, 50 yıl boyunca|Türkiye’ye 25 yıl boyunca petrol gelirinin yüzde 10’u verilecekti.
17|25|MC|Türkiye’nin Milletler Cemiyeti’ne üyeliği ile ilgili hangisi doğrudur?|1932’de davet edilerek üye olmuştur|1923’te Lozan’dan hemen sonra üye olmuştur|1936’da başvurarak üye olmuştur|Hiç üye olmamıştır|Türkiye 18 Temmuz 1932’de davetle üye oldu.
17|25|Balkan Antantı|Aşağıdakilerden hangisi Balkan Antantı’nın üyelerinden biri değildir?|Bulgaristan|Yunanistan|Yugoslavya|Romanya|Balkan Antantı üyeleri Türkiye, Yunanistan, Yugoslavya ve Romanya’dır.
17|25|Balkan Antantı sebebi|Balkan Antantı’nın imzalanmasında hangi devletin yayılmacı politikası etkili olmuştur?|İtalya|Fransa|İngiltere|SSCB|İtalya’nın yayılmacı politikası Balkan devletlerini birleşmeye itti.
17|25|Montrö|Boğazlar Komisyonu’nu kaldırarak Boğazlarda tam egemenliği Türkiye’ye veren antlaşma hangisidir?|Montrö Boğazlar Sözleşmesi|Lozan Barış Antlaşması|Mudanya Ateşkes Antlaşması|Sadabat Paktı|1936 Montrö Sözleşmesi ile Boğazlar Komisyonu kaldırıldı.
17|25|Sadabat|Aşağıdakilerden hangisi Sadabat Paktı’nın üyelerinden biri değildir?|Suriye|İran|Irak|Afganistan|Sadabat Paktı üyeleri Türkiye, İran, Irak ve Afganistan’dır.
17|25|Hatay|Hatay’ın anavatana katılması ile ilgili hangisi doğrudur?|Atatürk’ün ölümünden sonra, 1939’da gerçekleşmiştir|Lozan Antlaşması ile gerçekleşmiştir|1926’da Ankara Antlaşması ile gerçekleşmiştir|Montrö Sözleşmesi ile gerçekleşmiştir|Hatay 29 Haziran 1939’da Türkiye’ye katıldı. Atatürk 1938’de vefat etmişti.
17|25|İnönü|Atatürk’ün ölümünden sonra cumhurbaşkanı seçilen kişi kimdir?|İsmet İnönü|Celal Bayar|Fevzi Çakmak|Fethi Okyar|İsmet İnönü 11 Kasım 1938’de cumhurbaşkanı seçildi.
17|25|Yabancı okullar|Yabancı okulların Türk makamlarınca denetlenmesi hangi anlayışa örnektir?|Eğitimde egemenlik|Gümrük birliği|Nüfus mübadelesi|Kolektif savunma|Ülkedeki okulların denetim yetkisinin Türk makamlarında olması eğitim alanında egemenliği gösterir.
`;
