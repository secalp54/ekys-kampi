// EKYS: medya sitesindeki ATİ101 ünite 12 kopyasıdır (ünite no 10 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 12 · Sakarya’dan Büyük Taarruz’a. Kaynak: inkilap-tarihi/pdf/ati101_unite12.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Sakarya’dan Büyük Taarruz’a',
  short: 'Sakarya ve Büyük Taarruz',
  color: '#C0392B',
  e: '🏆',
  cards: [
    { id: '12-cekilme', e: '↩️', t: 'Sakarya’ya geri çekilme ve meclis krizi', p: 2,
      s: ['Mustafa Kemal ordunun **Sakarya’nın doğusuna** çekilmesine karar verdi.',
          'Sebebi şuydu: Yunan ordusu çok daha güçlüydü. Türk ordusu Eskişehir’de **yok olabilirdi**.',
          'Bu karar TBMM’de **yeni bir krize** yol açtı.',
          'Muhalifler şöyle sordu: “Ordu nereye gidiyor, millet nereye götürülüyor?”',
          'Sorumlu kişinin **ordunun başına geçmesini** istediler.'],
      q: 'Mustafa Kemal ordunun Sakarya’nın doğusuna çekilmesine neden karar verdi?', a: 'Üstün Yunan ordusu karşısında ordunun Eskişehir’de yok olmasını önlemek için',
      h: 'Geri çekilmek kaçmak değil: ordu ile düşman arasına mesafe koymak.' },
    { id: '12-baskomutan', e: '⭐', t: 'Başkumandanlık Kanunu (5 Ağustos 1921)', p: 3,
      s: ['**4 Ağustos 1921**’de gizli bir oturum yapıldı. Konu başkomutanlıktı.',
          '**5 Ağustos 1921**’de Mustafa Kemal **başkomutan** oldu.',
          'Meclis ona kendi **bütün yetkilerini** kullanma hakkı verdi.',
          'Bu yetkinin süresi **3 ay** idi.',
          'Mustafa Kemal teşekkür konuşması yaptı. Düşmanı **mutlaka yeneceklerine** inandığını dünyaya duyurdu.'],
      x: ['Başkomutanlık = meclisin yetkileri **3 aylığına** tek kişide.'],
      q: 'Başkumandanlık Kanunu ile Mustafa Kemal’e yetki kaç aylığına verildi?', a: '3 ay',
      h: '5 Ağustos 1921: meclis “Al yetkiyi, 3 ay içinde göster” dedi.' },
    { id: '12-tekalif', e: '🧦', t: 'Tekalif-i Milliye Emirleri (7-8 Ağustos 1921)', p: 3,
      s: ['Orduda asker, taşıt ve malzeme eksikti.',
          'Bu yüzden **halktan** yardım istendi. Bu emirlere **Tekalif-i Milliye**, yani Milli Yükümlülükler denir.',
          'Halktan her şey istendi: **Nalından çivisine**, heybesinden çarığına, **çorabından** çamaşırına.',
          'Mustafa Kemal meclisin yetkilerine sahipti. Bu yüzden emirler **ayrıca TBMM onayına** sunulmadı.',
          'Haksızlık olmasın diye **İstiklal Mahkemeleri** kuruldu. Bunlar Ankara, Kastamonu, Samsun, Konya ve Eskişehir’deydi.',
          'Ordunun ihtiyaçları büyük ölçüde karşılandı. Ama **Yunan üstünlüğü** tamamen kapanmadı.'],
      x: ['Tekalif = **yükümlülükler**. Tekalif-i Milliye = **Milli yükümlülükler**.',
          'İstenenler: **nal, çivi, heybe, çarık, çorap, çamaşır, yiyecek, giyecek**.'],
      q: 'Tekalif-i Milliye Emirleri neden TBMM onayına sunulmadı?', a: 'Mustafa Kemal 3 ay süreyle meclisin tüm yetkilerini elinde bulundurduğu için',
      h: 'Tekalif-i Milliye = milletin seferberliği. Nal, çivi, çorap, çarık.' },
    { id: '12-sakarya1', e: '⚔️', t: 'Sakarya Meydan Muharebesi (23 Ağustos-13 Eylül 1921)', p: 5,
      s: ['**12 Ağustos 1921**’de Mustafa Kemal ve **Fevzi Paşa** cepheye geldi.',
          'Cephe karargâhı **Polatlı**’daydı.',
          'Düşmanın **sol kanattan** saldıracağını tahmin ettiler. Buna göre hazırlık yaptılar.',
          '**23 Ağustos**’ta Yunan saldırısı başladı. Amaç Türk ordusunu **kuşatıp yok etmekti**.',
          'Yunan ordusu silah, top ve araçta **çok üstündü**.'],
      x: ['Top sayısı: Türk **196**, Yunan **386**.',
          'Uçak sayısı: Türk **2**, Yunan **18**.'],
      q: 'Sakarya öncesi Mustafa Kemal ve Fevzi Paşa hangi karargâha geldi?', a: 'Polatlı’daki cephe karargâhı',
      h: 'Polatlı karargâh, sol kanat tahmini, 23 Ağustos başlangıç.' },
    { id: '12-satih', e: '🗺️', t: '“Hattı müdafaa yoktur, sathı müdafaa vardır”', p: 6,
      s: ['Mustafa Kemal şöyle dedi: “**Hattı müdafaa yoktur, sathı müdafaa vardır.** O satıh bütün vatandır.”',
          '“Vatanın her karış toprağı vatandaşın kanıyla ıslanmadıkça **terk olunamaz**.”',
          'Bu emir şu demekti: Bir birlik yerinden atılırsa **ilk durabildiği yerde** yeniden cephe kurar.',
          'Yanındaki birlik çekilse bile diğerleri **ona uymaz**.',
          'Her birlik sonuna kadar **direnir**.'],
      x: ['Hat müdafaası = **tek bir çizgiyi** savunmak. Çizgi düşerse her şey biter.',
          'Satıh müdafaası = **bütün alanı** savunmak. Her karış toprak bir cephedir.'],
      q: '“Hattı müdafaa yoktur, sathı müdafaa vardır.” sözü hangi savaşta söylendi?', a: 'Sakarya Meydan Muharebesi',
      h: 'Hat = çizgi, satıh = yüzey. Vatanın bütünü savunulur.' },
    { id: '12-sakarya2', e: '🏔️', t: 'Sakarya: 22 gün 22 gece', p: 6,
      s: ['**10 Eylül**’de genel saldırı emri verildi.',
          '**Beyliktepe, Duatepe** ve Kartaltepe savaşlarında Yunan direnci kırıldı.',
          'Savaş **22 gün 22 gece** aralıksız sürdü.',
          'Yunan ordusunun yaklaşık **üçte biri** yok edildi.',
          'Türkler **1683**’ten beri hep geri çekiliyordu. Bu geri çekilme **Sakarya**’da bitti.',
          'Bu yüzden Sakarya **son savunma savaşıdır**. Ondan sonra saldırı dönemi başladı.'],
      q: 'Sakarya Meydan Muharebesi neden “son savunma savaşı” sayılır?', a: '1683’ten beri süren geri çekilme burada bitti, sonra Türk ordusu taarruza geçti',
      h: '1683 Viyana’dan Sakarya’ya kadar geri çekilme; Sakarya’dan sonra hep ileri.' },
    { id: '12-sakaryasonuc', e: '🎖️', t: 'Sakarya’nın sonuçları', p: 7,
      s: ['TBMM’nin **içte ve dışta** itibarı arttı.',
          'Yaklaşık bir hafta sonra **Fransızlar** Milli Mücadele’yi tanımak zorunda kaldı.',
          '**İtalyanlar** Anadolu’yu tamamen boşalttı.',
          '**Kars Antlaşmasıyla** doğu sınırı sorunları çözüldü.',
          '**23 Ekim**’de İngilizlerle **İstanbul Sözleşmesi** yapıldı. Esirler karşılıklı değiştirildi.',
          '19 Eylül 1921’de TBMM Mustafa Kemal’e **Gazilik** unvanı ve **Mareşallik** rütbesi verdi.'],
      q: 'Sakarya zaferinden sonra TBMM Mustafa Kemal’e hangi unvan ve rütbeyi verdi?', a: 'Gazilik unvanı ve Mareşallik rütbesi',
      h: 'Sakarya sonrası: Gazi + Mareşal (19 Eylül 1921).' },
    { id: '12-kars', e: '🤝', t: 'Kars Antlaşması (13 Ekim 1921)', p: 8,
      s: ['**26 Eylül 1921**’de Kars’ta bir konferans toplandı.',
          'Katılanlar **Sovyetler**, Azerbaycan, Gürcistan ve Ermenistan idi.',
          'TBMM adına **Kazım Karabekir** katıldı.',
          '**Moskova Antlaşmasındaki** kuralları Gürcistan, Ermenistan ve Azerbaycan da kabul etti.',
          'Antlaşma **13 Ekim 1921**’de imzalandı. Böylece **doğu sınırı** kesinleşti.'],
      x: ['Moskova Antlaşması, 16 Mart 1921: **Sovyet Rusya** ile yapıldı.',
          'Kars Antlaşması, 13 Ekim 1921: **Kafkas cumhuriyetleri** ile aynı şartlar.'],
      q: 'Kars Konferansı’na TBMM adına kim katıldı?', a: 'Kazım Karabekir Paşa',
      h: 'Kars = Moskova’nın Kafkas versiyonu. Karabekir imzaladı.' },
    { id: '12-ankaraitilaf', e: '🇫🇷', t: 'Ankara İtilafnamesi (20 Ekim 1921)', p: 9,
      s: ['Fransız halkı **savaştan bıkmıştı**. Fransa Kuzey Afrika’daki sömürgelerini kaybetmekten de korkuyordu.',
          'Fransa **Franklin Bouillon**’u görevlendirdi. O, **9 Haziran 1921**’de Ankara’ya geldi.',
          'Sakarya’dan sonra **20 Eylül**’de yine geldi. **20 Ekim 1921**’de antlaşma imzalandı.',
          'Böylece **büyük bir Avrupa devleti** daha **Misak-ı Milli**’yi kabul etti ve TBMM’yi tanıdı.',
          'Güney sınırı belirlendi. Ama **Hatay** bu sınırın dışında kaldı.',
          'Fransa silah verdi. Güneydeki askerler **batıya** gönderildi.'],
      q: 'Ankara İtilafnamesi’ni Fransa adına görüşen kimdir?', a: 'Franklin Bouillon',
      h: 'Bouillon iki kez geldi; Sakarya’dan sonra imza. Hatay hariç güney sınırı çizildi.' },
    { id: '12-hazirlik', e: '🤫', t: 'Büyük Taarruz’a gizli hazırlık', p: 11,
      s: ['İtilaf devletleri TBMM’nin şartlarını kabul etmedi. Bu yüzden kurtuluş için **kesin bir savaş** gerekti.',
          '**14-15 Eylül 1921**’de genel seferberlik ilan edildi. Batıdaki asker sayısı **200.000**’e yaklaştı.',
          '**27 Temmuz** gecesi **Akşehir**’de Mustafa Kemal, Fevzi Paşa ve İsmet Paşa saldırıyı konuştu.',
          'Toplantı şüphe çekmesin diye bir **futbol maçı** düzenlendi.',
          'Ordu **geceleri** yürüdü, gündüz saklandı. Atların ayaklarına **keçe** bağlandı.',
          'Gazeteler Paşa’nın Çankaya’da **çay partisi** vereceğini yazdı. **25 Ağustos**’ta dış telgraf bağlantısı kesildi.'],
      q: 'Komutanların Akşehir’deki toplantısı şüphe çekmesin diye ne düzenlendi?', a: 'Subaylar arasında bir futbol maçı',
      h: 'Gizlilik: futbol maçı, çay partisi haberi, keçeli atlar, gece yürüyüşü.' },
    { id: '12-taarruz', e: '💥', t: 'Büyük Taarruz başlıyor (26 Ağustos 1922)', p: 13,
      s: ['**21 Ağustos**’ta Mustafa Kemal Akşehir’deki karargâha geldi.',
          '**24 Ağustos**’ta Şuhut’a, ertesi gün **Kocatepe**’ye geçti.',
          '**26 Ağustos 1922 Cumartesi**, saat **05.30**’da Türk topçusu ateş açtı. Saldırı başladı.',
          'Plan şuydu: **Afyon’un güneyinden** saldırıp düşmanı parçalamak.',
          '**27 Ağustos**’ta **Afyon** kurtarıldı.',
          '**30 Ağustos**’ta Yunan ordusunun beş tümeni **kuşatıldı**.'],
      x: ['Asker sayısı: Türk **199.283**, Yunan **218.432**.',
          'Kamyon sayısı: Türk **198**, Yunan **4.036**.'],
      q: 'Büyük Taarruz hangi tarih ve saatte başladı?', a: '26 Ağustos 1922, saat 05.30',
      h: 'Kocatepe’den 05.30’da top sesi; 27 Ağustos Afyon kurtuldu.' },
    { id: '12-dumlupinar', e: '🏅', t: 'Başkumandanlık Meydan Muharebesi (30 Ağustos 1922)', p: 15,
      s: ['Bu savaşı başkomutan **bizzat** yönetti.',
          'Ordu **Dumlupınar**’da düşmanın büyük kısmını yok etti.',
          'Mustafa Kemal bu savaşa **Rum Sındığı Savaşı** dedi.',
          '31 Ağustos’ta TBMM **Fevzi Çakmak Paşa**’ya müşirlik, yani mareşallik verdi. O, **ikinci mareşal** oldu.',
          '**1 Eylül**’de Mustafa Kemal ünlü emrini verdi: “**Ordular, ilk hedefiniz Akdeniz’dir, İleri!**”'],
      x: ['Müşir = **mareşal**.',
          '1. mareşal: Mustafa Kemal, Sakarya’dan sonra.',
          '2. mareşal: **Fevzi Paşa**, Büyük Taarruz’dan sonra.'],
      q: '“Ordular; ilk hedefiniz Akdeniz’dir, İleri!” emri hangi tarihte verildi?', a: '1 Eylül 1922',
      h: '30 Ağustos Dumlupınar, 31 Ağustos Fevzi mareşal, 1 Eylül “Akdeniz’e!”.' },
    { id: '12-kurtulus', e: '🕊️', t: 'Şehirler kurtuluyor', p: 16,
      s: ['**1 Eylül**’de Uşak, **2 Eylül**’de Eskişehir kurtuldu.',
          '**6 Eylül**’de Bilecik ve Balıkesir kurtuldu.',
          '**7 Eylül**’de Aydın, **8 Eylül**’de Manisa kurtuldu.',
          '9 Eylül 1922’de **İzmir** kurtuldu. **10 Eylül**’de Bursa kurtuldu.',
          '**18 Eylül**’de Anadolu’da **düşman askeri kalmadı**. Sadece Trakya kalmıştı.'],
      q: 'İzmir hangi tarihte kurtarıldı?', a: '9 Eylül 1922',
      h: 'İzmir 9 Eylül, Bursa 10 Eylül, 18 Eylül’de Anadolu temiz.' },
    { id: '12-zafer', e: '🌍', t: 'Büyük Zafer’in sonuçları', p: 17,
      s: ['Yunan ordusunda **200.000** asker vardı. Bunların **120.000-130.000**’i öldü, yaralandı ya da esir düştü.',
          'Türklerin toplam kaybı **13.476** kişiydi. Bunların 2.318’i şehit, 9.360’ı yaralıydı.',
          'Mondros ile başlayan bir **parçalama planı** vardı. Bu plan **Sevr** ile tamamlanmış sanılıyordu.',
          'Büyük Zafer bu planı **kesin olarak** bitirdi.',
          'Zafer **esir milletlere** umut verdi. Bağımsızlık isteyen bir milletin önünde hiçbir ordu duramazdı.',
          'Sonra **Mudanya Mütarekesi** ve **Lozan** geldi. Ardından cumhuriyet ve muasır medeniyet, yani çağdaş uygarlık yolu açıldı.'],
      q: 'Büyük Zafer’in esir milletler üzerindeki etkisi ne oldu?', a: 'Kurtuluşa olan güvenlerini artırdı',
      h: 'Büyük Zafer: Sevr’i yırttı, esir milletlere örnek oldu.' }
  ],
  timeline: [
    [1921.59, '5 Ağustos 1921', 'Başkumandanlık Kanunu'],
    [1921.6, '7-8 Ağustos 1921', 'Tekalif-i Milliye Emirleri'],
    [1921.64, '23 Ağustos 1921', 'Sakarya Meydan Muharebesi başladı'],
    [1921.7, '13 Eylül 1921', 'Sakarya zaferi'],
    [1921.72, '19 Eylül 1921', 'Gazilik ve Mareşallik'],
    [1921.78, '13 Ekim 1921', 'Kars Antlaşması'],
    [1921.8, '20 Ekim 1921', 'Ankara İtilafnamesi'],
    [1922.57, '27 Temmuz 1922', 'Akşehir toplantısı'],
    [1922.65, '26 Ağustos 1922', 'Büyük Taarruz başladı'],
    [1922.66, '30 Ağustos 1922', 'Başkumandanlık Meydan Muharebesi'],
    [1922.67, '1 Eylül 1922', '“Ordular, ilk hedefiniz Akdeniz’dir!”'],
    [1922.69, '9 Eylül 1922', 'İzmir kurtuldu'],
    [1922.71, '18 Eylül 1922', 'Anadolu’da düşman kalmadı'],
  ],
  pairs: [
    ['5 Ağustos 1921', 'Başkumandanlık Kanunu'], ['Tekalif-i Milliye', 'Milli yükümlülükler'], ['Polatlı', 'Sakarya karargâhı'],
    ['Duatepe', 'Sakarya'], ['Kazım Karabekir', 'Kars Antlaşması'], ['Franklin Bouillon', 'Ankara İtilafnamesi'],
    ['Kocatepe', 'Büyük Taarruz karargâhı'], ['Rum Sındığı', 'Başkumandanlık Meydan Muharebesi'],
    ['Fevzi Çakmak', 'İkinci mareşal'], ['9 Eylül 1922', 'İzmir’in kurtuluşu'],
  ],
};

export const rows = `
10|2|Çekilme|Mustafa Kemal ordunun nereye çekilmesine karar verdi?|Sakarya’nın doğusuna|İzmir’e|Bursa’ya|Kızılırmak’ın batısına|Ordu Sakarya’nın doğusuna çekildi.
10|2|Çekilme|Ordunun geri çekilmesinin sebebi nedir?|Üstün Yunan ordusu karşısında Eskişehir mevzilerinde yok olma ihtimali|Erzak bitmesi|Padişahın emri|Fransız saldırısı|Ordu ile düşman arasına mesafe konması şarttı.
10|2|Çekilme|Geri çekilmenin TBMM’deki sonucu ne oldu?|Muhalifler Mustafa Kemal’i sorumlu tutup yeni bir kriz çıkardı|Meclis dağıldı|Mustafa Kemal istifa etti|Meclis İstanbul’a taşındı|Muhalefet Mustafa Kemal’i sorumlu tuttu.
10|3|Başkomutan|Başkomutanlık meselesi hangi tarihte gizli oturumda görüşüldü?|4 Ağustos 1921|5 Ağustos 1921|23 Ağustos 1921|19 Eylül 1921|4 Ağustos 1921 gizli oturumunda görüşüldü.
10|3|Başkomutan|Başkumandanlık Kanunu hangi tarihte kabul edildi?|5 Ağustos 1921|7 Ağustos 1921|23 Nisan 1920|20 Ocak 1921|5 Ağustos 1921’de kabul edildi.
10|3|Başkomutan|Başkumandanlık Kanunu ile Mustafa Kemal’e ne verildi?|Meclisin tüm yetkilerini 3 ay kullanma yetkisi|Padişahlık|Sadrazamlık|Ömür boyu cumhurbaşkanlığı|Meclis yetkileri 3 aylığına verildi.
10|3|Tekalif|Tekalif-i Milliye Emirleri hangi tarihte yayınlandı?|7-8 Ağustos 1921|5 Ağustos 1921|14-15 Eylül 1921|26 Ağustos 1922|7-8 Ağustos 1921’de yayınlandı.
10|3|Tekalif|Tekalif-i Milliye Emirlerinin amacı nedir?|Ordunun insan, taşıt, araç ve gereç eksiklerini halktan karşılamak|Vergileri kaldırmak|Ordunun terhis edilmesi|Halkı göç ettirmek|Ordunun eksiklerini gidermek için halktan yükümlülük istendi.
10|4|Tekalif|Tekalif-i Milliye Emirleri neden TBMM onayına sunulmadı?|Mustafa Kemal meclisin tüm yetkilerini elinde bulundurduğu için|Meclis kapalı olduğu için|Padişah onayladığı için|Gizli tutulduğu için|Başkomutan meclis yetkisiyle hareket ediyordu.
10|4|Tekalif|Tekalif-i Milliye uygulamasında suiistimal olmaması için ne yapıldı?|İstiklal Mahkemeleri kuruldu|Ordu dağıtıldı|Vergiler affedildi|Yabancı denetçi getirildi|Beş şehirde İstiklal Mahkemesi kuruldu.
10|4|Tekalif|Tekalif-i Milliye için İstiklal Mahkemesi kurulan şehirler arasında hangisi yoktur?|İzmir|Ankara|Kastamonu|Konya|Mahkemeler Ankara, Kastamonu, Samsun, Konya ve Eskişehir’de kuruldu.
10|4|Tekalif|Tekalif-i Milliye’ye rağmen hangi sorun tam çözülemedi?|Yunan ordusu ile Türk ordusu arasındaki silah ve teçhizat dengesizliği|Ordunun yiyecek ihtiyacı|Meclisteki muhalefet|Doğu sınırı|İngiliz destekli Yunan ordusu silahça üstündü.
10|5|Sakarya|Mustafa Kemal ve Fevzi Paşa Polatlı’daki cephe karargâhına hangi tarihte geldi?|12 Ağustos 1921|23 Ağustos 1921|5 Ağustos 1921|10 Eylül 1921|12 Ağustos 1921’de geldiler.
10|5|Sakarya|Mustafa Kemal düşmanın hangi kanattan saldıracağını tahmin etti?|Sol kanat|Sağ kanat|Merkez|Arka|Sol kanattan saldıracağına kanaat getirdi.
10|5|Sakarya|Sakarya Meydan Muharebesi hangi tarihler arasında yapıldı?|23 Ağustos-13 Eylül 1921|6-10 Ocak 1921|26 Ağustos-9 Eylül 1922|10-24 Temmuz 1921|Sakarya 23 Ağustos-13 Eylül 1921’dedir.
10|5|Sakarya|Sakarya’da Yunan taarruzunun amacı neydi?|Türk mevzilerini kuşatıp Türk ordusunu tamamen yok etmek|Ankara’yı korumak|Barış yapmak|İzmir’e çekilmek|Amaç Türk ordusunu tamamen yok etmekti.
10|5|Sakarya|Sakarya’da Türk kuvvetlerinin uçak sayısı kaçtı?|2|18|10|50|Türk kuvvetlerinin 2, Yunanlıların 18 uçağı vardı.
10|6|Sakarya|“Hattı müdafaa yoktur, sathı müdafaa vardır.” sözünde “satıh” neyi ifade eder?|Bütün vatanı|Tek bir savunma çizgisini|Ankara’yı|Sakarya Nehri’ni|O satıh bütün vatandır.
10|6|Sakarya|Satıh müdafaasına göre mevziden atılan birlik ne yapmalıdır?|İlk durabildiği noktada yeniden cephe kurup savaşmalıdır|Ankara’ya çekilmelidir|Teslim olmalıdır|Yanındaki birliği takip etmelidir|Her birlik ilk durabildiği yerde yeniden cephe kurar.
10|6|Sakarya|Sakarya’da genel saldırı emri hangi tarihte verildi?|10 Eylül 1921|23 Ağustos 1921|13 Eylül 1921|12 Ağustos 1921|10 Eylül’de genel saldırı emri verildi.
10|6|Sakarya|Sakarya’daki çetin muharebeler arasında hangisi yoktur?|Kocatepe|Beyliktepe|Duatepe|Kartaltepe|Kocatepe Büyük Taarruz’un karargâhıdır.
10|6|Sakarya|Sakarya Meydan Muharebesi kaç gün sürdü?|22 gün 22 gece|5 gün|40 gün|3 ay|22 gün 22 gece aralıksız sürdü.
10|7|Sakarya|Sakarya’ya kadar süren geri çekilme hangi yıldan beri devam ediyordu?|1683|1453|1774|1878|1683’ten beri geri çekilme vardı.
10|7|Sakarya|Sakarya Meydan Muharebesi neden önemlidir?|Türk ordusunun son savunma savaşıdır|İlk savunma savaşıdır|Deniz savaşıdır|Saltanatı kaldırmıştır|Sakarya’dan sonra Türk ordusu taarruza geçti.
10|7|Sakarya|Sakarya’da Yunan ordusunun yaklaşık ne kadarı yok edildi?|1/3’ü|Tamamı|1/10’u|Yarısından fazlası|Yunan ordusunun yaklaşık üçte biri yok edildi.
10|7|Sakarya|Sakarya zaferinden yaklaşık bir hafta sonra hangisi gerçekleşti?|Fransızlar Milli Mücadele’yi tanımak zorunda kaldı|Lozan imzalandı|Saltanat kaldırıldı|İzmir kurtarıldı|Fransızlar tanımak zorunda kaldı, İtalyanlar Anadolu’yu boşalttı.
10|7|Sakarya|İngilizlerle esir değişimini sağlayan sözleşme hangisidir?|İstanbul Sözleşmesi (23 Ekim 1921)|Kars Antlaşması|Ankara İtilafnamesi|Mudanya Mütarekesi|23 Ekim’de İstanbul Sözleşmesi imzalandı.
10|8|Sakarya|Mustafa Kemal Sakarya’ya hangi sıfatla ilk kez katıldı?|Başkomutan|Meclis Başkanı|Cumhurbaşkanı|Sadrazam|İlk kez Başkomutan sıfatıyla katıldı.
10|8|Sakarya|TBMM Mustafa Kemal’e Gazilik ve Mareşallik’i hangi tarihte verdi?|19 Eylül 1921|13 Eylül 1921|31 Ağustos 1922|29 Ekim 1923|19 Eylül 1921’de verildi.
10|8|Sakarya|Sakarya zaferinden sonra Mustafa Kemal’e verilen rütbe hangisidir?|Mareşallik|Generallik|Albaylık|Amirallik|Mareşallik rütbesi verildi.
10|8|Kars|Kars Konferansı hangi tarihte toplandı?|26 Eylül 1921|13 Ekim 1921|16 Mart 1921|20 Ekim 1921|26 Eylül 1921’de toplandı.
10|8|Kars|Kars Konferansı’na katılan devletler arasında hangisi yoktur?|İran|Sovyetler Birliği|Azerbaycan|Gürcistan|Katılanlar Sovyetler, Azerbaycan, Gürcistan ve Ermenistan’dır.
10|8|Kars|Kars Konferansı’na TBMM adına kim katıldı?|Kazım Karabekir Paşa|İsmet Paşa|Fevzi Paşa|Yusuf Kemal Bey|Kazım Karabekir katıldı.
10|9|Kars|Kars Antlaşması’nda hangi antlaşmanın yükümlülükleri Kafkas cumhuriyetlerince de kabul edildi?|Moskova Antlaşması|Gümrü Antlaşması|Sevr Antlaşması|Ankara İtilafnamesi|Moskova’daki konular kabul edildi.
10|9|Kars|Kars Antlaşması hangi tarihte imzalandı?|13 Ekim 1921|20 Ekim 1921|3 Aralık 1920|16 Mart 1921|13 Ekim 1921’de imzalandı.
10|9|Ankara İtilafnamesi|Fransa’nın TBMM ile anlaşma yoluna gitmesinin sebeplerinden biri hangisidir?|Fransız halkının savaştan usanması|Fransa’nın Yunanistan’la savaşması|Almanya’nın tehdidi|ABD’nin baskısı|Fransız halkı savaştan usanmıştı.
10|9|Ankara İtilafnamesi|Fransa Anadolu’daki yenilgileri yüzünden hangi sömürgelerini kaybetmekten korkuyordu?|Kuzey Afrika|Hindistan|Güney Amerika|Avustralya|Kuzey Afrika sömürgeleri tehlikedeydi.
10|10|Ankara İtilafnamesi|Fransa’nın TBMM ile anlaşmak için görevlendirdiği kişi kimdir?|Franklin Bouillon|General Gouraud|Clemenceau|Queratte|Franklin Bouillon görevlendirildi.
10|10|Ankara İtilafnamesi|Franklin Bouillon Ankara’ya ilk kez hangi tarihte geldi?|9 Haziran 1921|20 Eylül 1921|20 Ekim 1921|24 Eylül 1921|İlk gelişi 9 Haziran 1921’dir.
10|10|Ankara İtilafnamesi|Ankara İtilafnamesi hangi tarihte imzalandı?|20 Ekim 1921|13 Ekim 1921|20 Eylül 1921|9 Haziran 1921|20 Ekim 1921’de imzalandı.
10|10|Ankara İtilafnamesi|Ankara İtilafnamesi’nin önemi nedir?|Büyük bir Avrupa devletinin Misak-ı Milli’yi kabul edip TBMM’yi tanıması|Saltanatın kaldırılması|Boğazların açılması|Musul’un alınması|Fransa Misak-ı Milli’yi kabul edip TBMM’yi tanıdı.
10|11|Ankara İtilafnamesi|Ankara İtilafnamesi ile güney sınırımız hangi bölge dışında belirlendi?|Hatay|Adana|Antep|Urfa|Güney sınırı Hatay dışında belirlendi.
10|11|Ankara İtilafnamesi|Ankara İtilafnamesi’ne göre Fransa kaç ay içinde sınırın güneyine çekilecekti?|İki|Altı|On iki|Bir|Fransa iki ay içinde çekilmeyi taahhüt etti.
10|11|Ankara İtilafnamesi|Güney cephesinin kapanmasının sonucu ne oldu?|Askerler Büyük Taarruz için batı cephesine sevk edildi|Ordu terhis edildi|Doğu cephesi açıldı|Fransa ile savaş yeniden başladı|Güneydeki askerler batıya kaydırıldı.
10|11|Büyük Taarruz|İtilaf devletleri Anadolu’nun boşaltılması için ön şart olarak ne istedi?|Mütarekeyi kabul etmek|Saltanatı kaldırmak|Ordunun dağıtılması|Musul’dan vazgeçmek|Önce mütareke istediler.
10|12|Büyük Taarruz|Genel seferberlik hangi tarihte ilan edildi?|14-15 Eylül 1921|5 Ağustos 1921|26 Ağustos 1922|7-8 Ağustos 1921|14-15 Eylül 1921’de ilan edildi.
10|12|Büyük Taarruz|Büyük Taarruz öncesi batı cephesindeki asker sayısı yaklaşık kaçtı?|200.000|50.000|100.000|500.000|Asker sayısı 200.000’e yaklaştı.
10|12|Büyük Taarruz|Büyük Taarruz için savaş malzemesi hangi devletlerden karşılanmaya çalışıldı?|Sovyetler, İtalyanlar ve Fransızlar|İngilizler ve Amerikalılar|Almanlar ve Avusturyalılar|Yunanlılar ve Bulgarlar|Malzeme Sovyetler, İtalya ve Fransa’dan karşılandı.
10|12|Büyük Taarruz|Taarruz planı 27 Temmuz gecesi nerede konuşuldu?|Akşehir|Polatlı|Kocatepe|Şuhut|Akşehir’de Mustafa Kemal, Fevzi ve İsmet Paşa konuştu.
10|12|Büyük Taarruz|Akşehir’deki toplantının şüphe çekmemesi için ne düzenlendi?|Futbol maçı|Çay partisi|Askeri geçit töreni|Düğün|Subaylar arasında futbol maçı yapıldı.
10|12|Büyük Taarruz|Mustafa Kemal’in taarruz için hazır olunması talimatı vermesine ne sebep oldu?|Lloyd George’un 4 Ağustos’ta Yunanlıları öven ve Türkleri tehdit eden konuşması|Fransa’nın saldırısı|Meclis kararı|İtalya’nın çekilmesi|Lloyd George’un konuşması üzerine talimat verildi.
10|13|Büyük Taarruz|Mustafa Kemal Akşehir’deki batı cephesi karargâhına hangi tarihte vardı?|21 Ağustos 1922|26 Ağustos 1922|27 Temmuz 1922|9 Eylül 1922|21 Ağustos 1922’de vardı.
10|13|Büyük Taarruz|Taarruz öncesi karargâh Şuhut’tan nereye nakledildi?|Kocatepe’nin güneybatısına|Polatlı’ya|Dumlupınar’a|İzmir’e|Karargâh Kocatepe’nin güneybatısına taşındı.
10|13|Büyük Taarruz|Yunan istihbaratını şaşırtmak için hangisi yapılmadı?|Ordu gündüz açıkta yürüdü|Ordu geceleri yol aldı|Atların ayaklarına keçe bağlandı|Gündüz ağaç altlarında gizlenildi|Ordu gündüz saklanıyordu.
10|13|Büyük Taarruz|Taarruz öncesi gazeteler Mustafa Kemal hakkında ne yazdı?|Çankaya’da çay partisi vereceğini|Cepheye gittiğini|Hasta olduğunu|İstanbul’a gideceğini|Gazeteler çay partisi vereceğini yazdı.
10|13|Büyük Taarruz|Anadolu’nun dış dünyayla telgraf bağlantısı hangi tarihte kesildi?|25 Ağustos 1922|26 Ağustos 1922|21 Ağustos 1922|30 Ağustos 1922|25 Ağustos’ta telgraf bağlantısı kesildi.
10|14|Büyük Taarruz|Büyük Taarruz’da Türk ordusunun kamyon sayısı kaçtı?|198|4.036|1.776|323|Türk ordusunda 198, Yunan ordusunda 4.036 kamyon vardı.
10|14|Büyük Taarruz|Büyük Taarruz hangi tarih ve saatte başladı?|26 Ağustos 1922 saat 05.30|30 Ağustos 1922 saat 10.00|23 Ağustos 1921 saat 13.45|9 Eylül 1922 saat 05.30|26 Ağustos 1922 Cumartesi 05.30’da başladı.
10|14|Büyük Taarruz|Türk ordusu taarruza hangi yönden geçti?|Afyon’un güneyinden|Bursa’nın kuzeyinden|İzmir’in doğusundan|Eskişehir’in batısından|Afyon’un güneyinden taarruz edildi.
10|14|Büyük Taarruz|Afyon hangi tarihte kurtarıldı?|27 Ağustos 1922|26 Ağustos 1922|30 Ağustos 1922|1 Eylül 1922|Afyon 27 Ağustos’ta kurtarıldı.
10|15|Dumlupınar|Başkumandanlık Meydan Muharebesi nerede yapıldı?|Dumlupınar|Sakarya|İnönü|Kocatepe|Dumlupınar’da yapıldı.
10|15|Dumlupınar|Mustafa Kemal Başkumandanlık Meydan Muharebesi’ne hangi adı verdi?|Rum Sındığı Savaşı|Satıh Müdafaası|Son Savunma Savaşı|Hilafet Savaşı|“Rum Sındığı Savaşı” dedi.
10|15|Dumlupınar|TBMM 31 Ağustos 1922’de kime müşirlik (mareşallik) verdi?|Fevzi (Çakmak) Paşa|İsmet Paşa|Kazım Karabekir|Refet Paşa|Fevzi Paşa ikinci mareşal oldu.
10|15|Dumlupınar|Müşirlik hangi rütbenin karşılığıdır?|Mareşallik|Generallik|Albaylık|Amirallik|Müşir mareşal demektir.
10|16|Dumlupınar|“Ordular; ilk hedefiniz Akdeniz’dir, İleri!” emri hangi tarihte verildi?|1 Eylül 1922|30 Ağustos 1922|26 Ağustos 1922|9 Eylül 1922|1 Eylül 1922 beyannamesinde verildi.
10|16|Kurtuluş|Uşak hangi tarihte kurtarıldı?|1 Eylül 1922|2 Eylül 1922|9 Eylül 1922|27 Ağustos 1922|Uşak 1 Eylül’de kurtuldu.
10|16|Kurtuluş|İzmir hangi tarihte kurtarıldı?|9 Eylül 1922|10 Eylül 1922|8 Eylül 1922|18 Eylül 1922|İzmir 9 Eylül 1922’de kurtuldu.
10|16|Kurtuluş|Bursa hangi tarihte kurtarıldı?|10 Eylül 1922|9 Eylül 1922|6 Eylül 1922|2 Eylül 1922|Bursa 10 Eylül 1922’de kurtuldu.
10|16|Kurtuluş|Manisa hangi tarihte kurtarıldı?|8 Eylül 1922|7 Eylül 1922|9 Eylül 1922|3 Eylül 1922|Manisa 8 Eylül’de kurtuldu.
10|16|Kurtuluş|Trakya dışında Anadolu’da düşman askeri kalmadığı tarih hangisidir?|18 Eylül 1922|9 Eylül 1922|30 Ağustos 1922|11 Ekim 1922|18 Eylül’de Anadolu’da düşman kalmadı.
10|17|Zafer|Büyük Zafer’de Yunan ordusunun yaklaşık kaç kişisi ölü, yaralı ya da esir oldu?|120.000-130.000|10.000-20.000|200.000|50.000|200 binlik ordunun 120-130 bini kaybedildi.
10|17|Zafer|Büyük Zafer’in Türk tarafına toplam insan kaybı kaçtır?|13.476|2.318|120.000|5.713|Toplam kayıp 13.476 kişidir.
10|17|Zafer|Büyük Zafer neyi kesin olarak bertaraf etti?|Mondros ile başlayıp Sevr ile tamamlandığı sanılan Türk milletini parçalama planını|Saltanatı|Hilafeti|Kapitülasyonları|Parçalama planı kesin olarak bitti.
10|17|Zafer|Büyük Zafer’in dünya milletlerine gösterdiği nedir?|Özgürlük ve bağımsızlık aşkının önünde hiçbir ordunun duramayacağı|Büyük devletlerin yenilmez olduğu|Savaşın kaçınılmaz olduğu|Sömürgeciliğin haklı olduğu|Esir milletlere umut oldu.
10|18|Zafer|Büyük Zafer’den sonra imzalanan antlaşmalar hangileridir?|Mudanya Mütarekesi ve Lozan Barış Antlaşması|Sevr ve San Remo|Moskova ve Kars|Gümrü ve Ankara İtilafnamesi|Zaferden sonra Mudanya ve Lozan geldi.
`;
