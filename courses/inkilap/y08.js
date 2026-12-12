// EKYS: medya sitesindeki ATİ101 ünite 10 kopyasıdır (ünite no 8 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 10 · Güney, Doğu ve Batı cepheleri. Kaynak: inkilap-tarihi/pdf/ati101_unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Güney, Doğu ve Batı Cepheleri',
  short: 'Cepheler',
  color: '#6B4E2E',
  e: '⚔️',
  cards: [
    { id: '10-guney', e: '🧭', t: 'Güneyde işgaller başlıyor', p: 4,
      s: ['İngilizler Mondros’un **7. maddesini** bahane etti.',
          'Ateşkesin imzasından **72 saat** geçmeden **Musul**’u işgal ettiler.',
          '**9 Kasım 1918**’de İngilizler **İskenderun**’u işgal etti.',
          '**11 Aralık 1918**’de Fransızlar **Dörtyol**’a çıktı.',
          'Fransızlar 17 Aralık’ta Mersin’i, **21 Aralık**’ta Adana’yı aldı. **27 Aralık 1918**’de Pozantı’ya girdiler.'],
      q: 'İngilizler Musul’u hangi maddeyi bahane ederek işgal etti?', a: 'Mondros’un 7. maddesi',
      h: 'Mondros 7. madde: “Güvenlik tehlikede” bahanesi. Musul 72 saatte gitti.' },
    { id: '10-suriye', e: '🤝', t: 'Suriye Anlaşması', p: 4,
      s: ['İngilizler ve Fransızlar bölgeyi paylaştı.',
          'Bunun için **15 Eylül 1919**’da **Suriye Anlaşması** yapıldı.',
          'İngilizler Güneydoğu’dan **çekildi**. Yerlerini **Fransızlar** aldı.',
          'Fransızlar da **Musul**’u İngilizlere bıraktı.',
          'Fransızlar **Çukurova**’yı sömürge yapmak istiyordu.'],
      x: ['Suriye Anlaşması: İngiltere **Musul**’u alır.',
          'Suriye Anlaşması: Fransa **Güneydoğu ve Çukurova**’yı alır.'],
      q: 'İngilizlerin Güneydoğu Anadolu’yu Fransızlara bıraktığı anlaşma hangisidir?', a: 'Suriye Anlaşması (15 Eylül 1919)',
      h: 'Önce İngiliz geldi, Suriye Anlaşması’yla yerini Fransız aldı.' },
    { id: '10-queratte', e: '📢', t: 'General Queratte’in bildirisi', p: 4,
      s: ['Fransız komutanı **General Queratte** halkı korkutmak istedi. Adı Türkçede Keret diye okunur.',
          'Sert bir bildiri yayınladı. Üzerinde **tabanca** bulunan herkes hemen kurşuna dizilecekti.',
          'Bir Fransız ölür ya da yaralanırsa **iki yerli** kurşuna dizilecekti. Kimin öleceği **kurayla** seçilecekti.',
          'Silah atılan **ev yakılacaktı**.',
          'Amaç Türkleri bölgeden kaçırmaktı. Böylece bir **Ermeni devleti** kurulacaktı.',
          'Ama sonuç tersine döndü. Halk **Kuva-yı Milliye** olarak örgütlendi.'],
      q: 'Queratte bildirisine göre ölen bir Fransız’a karşılık kaç yerli kurşuna dizilecekti?', a: 'İki',
      h: 'Queratte bildirisi = Fransız baskısının belgesi; tepki = Kuva-yı Milliye.' },
    { id: '10-maras1', e: '🥛', t: 'Maraş: Sütçü İmam', p: 5,
      s: ['**22 Şubat 1919**’da İngilizler Maraş’ı işgal etti. Yaklaşık **600** asker geldi.',
          '**30 Ekim 1919**’da Fransızlar şehri İngilizlerden teslim aldı.',
          '**31 Ekim 1919**’da sarhoş birkaç Ermeni sokakta bir kadına saldırdı.',
          '**Sütçü İmam** saldırganlardan birini öldürdü. Sonra **Elbistan**’a geçti.',
          'Sütçü İmam’ın asıl adı **Ali** idi. Mesleği sütçülüktü.',
          'Bu olay Maraş’ın kurtuluşunu **başlatan** kıvılcım oldu.'],
      q: 'Maraş’ta direnişi tetikleyen olayın kahramanı kimdir?', a: 'Sütçü İmam',
      h: 'Sütçü İmam = Maraş’ın ilk kurşunu. Asıl adı Ali.' },
    { id: '10-maras2', e: '🚩', t: 'Maraş: Bayrak olayı ve kurtuluş', p: 6,
      s: ['27 Kasım’da Fransız Yüzbaşı **André** bir davette dans etmek istedi. Bunun için **kaledeki Türk bayrağını** indirtti.',
          'Ulu Cami’nin imamı **Rıdvan Hoca** şöyle dedi:',
          '“**Hürriyeti elinden alınmış bir millet Cuma namazı kılamaz.**”',
          'Halk kaleye yürüdü ve **bayrağı yeniden** dikti.',
          'Mustafa Kemal yardım için **Kılıç Ali**, Yörük Selim ve Cemil Cahit’i gönderdi.',
          '**11-12 Şubat 1920**’de Fransızlar Maraş’ı boşalttı. Şehir **kendi gücüyle** kurtuldu.'],
      q: '“Hürriyeti elinden alınmış bir millet Cuma namazı kılamaz.” diyen kimdir?', a: 'Rıdvan Hoca',
      h: 'Bayrak indi. Rıdvan Hoca “namaz yok” dedi. Halk bayrağı dikti. 12 Şubat 1920 kurtuluş.' },
    { id: '10-urfa', e: '🏰', t: 'Urfa Savunması', p: 6,
      s: ['**24 Mart 1919**’da İngilizler Urfa’yı işgal etti. Suriye Anlaşmasıyla şehir **30 Ekim**’de Fransızlara geçti.',
          'Fransız birliklerinin çoğu **Ermenilerden** oluşuyordu.',
          'Jandarma Komutanı **Ali Rıza** ve belediye başkanı Hacı Mustafa **Müdafaa-i Hukuk** cemiyetini kurdu.',
          '**Ali Saip Bey** ve Namık Bey yaklaşık **3 bin** kişilik bir birlik kurdu.',
          '**7 Şubat 1920**’de Fransızlara **24 saatlik ültimatom** verdiler. Ültimatom, yani son uyarıdır.',
          '**11 Nisan 1920**’de Fransızlar çekildi. İşgal **5 ay 10 gün** sürdü.'],
      x: ['Fransız gazeteleri şöyle yazdı: “**Urfa’da ne arıyorduk?**”'],
      q: 'Urfa halkı Fransızlara kaç saat içinde şehri boşaltma ültimatomu verdi?', a: '24 saat',
      h: 'Urfa: Ali Saip, 24 saat ültimatom, 11 Nisan 1920 kurtuluş.' },
    { id: '10-antep', e: '🎖️', t: 'Antep Savunması ve Şahin Bey', p: 7,
      s: ['**15 Ocak 1919**’da İngilizler Antep’i işgal etti. **29 Ekim 1919**’da şehri Fransızlara verdiler.',
          'Fransızlar şehirde bir **Ermeni alayı** kurdu. 21 Ocak 1920’de **Mehmet Kamil** şehit edildi.',
          '**Şahin Bey** **Kilis-Antep yolunu** kesti. Fransız konvoylarını geri püskürttü.',
          'Şahin Bey **26 Mart 1920**’de şehit oldu.',
          'Kuşatma uzun sürdü. Halk **açlık** çekti. Şehir **8 Şubat 1921**’de teslim oldu.',
          '6 Şubat 1921’de TBMM şehrin adını **Gaziantep** yaptı. Şehir **25 Aralık 1921**’de tamamen kurtuldu.'],
      x: ['Antep, sonra **Gazi**antep oldu. Bu adı TBMM verdi.'],
      q: 'Kilis-Antep yolunu kesen ve şehit düşen kahraman kimdir?', a: 'Şahin Bey',
      h: 'Şahin Bey yolu kesti; Antep açlıkla direndi; ödülü “Gazi” unvanı.' },
    { id: '10-adana', e: '🌾', t: 'Adana ve Çukurova', p: 8,
      s: ['Fransızlar sırayla şuraları aldı: **11 Aralık** Dörtyol, 17 Aralık Mersin, 19 Aralık Tarsus, **21 Aralık 1918** Adana.',
          'Osmanlı memurları görevden alındı. Yerlerine **Ermeni memurlar** atandı.',
          'Ermeniler **Kilikya**’da bir devlet kurmak istiyordu. Kilikya, Çukurova’nın eski adıdır.',
          'İstanbul’da **Kilikyalılar Cemiyeti** kuruldu. Bu cemiyet siyasi tepki gösterdi.',
          'Bölgede ise **Karaisalı** teşkilatı kuruldu. Bu teşkilat silahlı mücadele başlattı.',
          '**31 Mart 1920**’de Mustafa Kemal **İtalyan Ajansına** yazdı. Fransız zulmünü dünyaya duyurmak istedi.'],
      q: 'Çukurova’da işgale karşı silahlı mücadelenin ilk adımı olan teşkilat hangisidir?', a: 'Karaisalı teşkilatı',
      h: 'Kilikya = Çukurova. Kilikyalılar Cemiyeti siyasi, Karaisalı silahlı.' },
    { id: '10-pozanti', e: '🏔️', t: 'Pozantı ve Ankara İtilafnamesi', p: 9,
      s: ['Kuva-yı Milliye Pozantı’yı kuşattı. Fransız komutan **Ménile**’in taburunu **esir aldı**.',
          '**28 Mayıs 1920**’de Fransızlarla **20 günlük ateşkes** yapıldı.',
          'Ama Fransızlar **Zonguldak ve Ereğli**’ye çıktı. Bu yüzden ateşkes bozuldu.',
          '**8 Ekim 1920**’de **Pozantı Kongresi** toplandı. Mustafa Kemal de katıldı.',
          '**16 Ekim 1920**’de **Saimbeyli**, yani eski adıyla Haçin kurtarıldı.',
          '20 Ekim 1921’de **Ankara İtilafnamesi** imzalandı. Fransızlar çekildi. Son asker **5 Ocak 1922**’de gitti.'],
      x: ['İtilafname = **anlaşma belgesi**. Ankara İtilafnamesi = Fransa ile **Ankara Anlaşması**.'],
      q: 'Fransızların Güney cephesinden çekilmesini sağlayan antlaşma hangisidir?', a: 'Ankara İtilafnamesi (20 Ekim 1921)',
      h: 'Güney cephesi Fransızla savaştı, Ankara İtilafnamesi ile kapandı.' },
    { id: '10-dogu1', e: '🏔️', t: 'Doğu Cephesi: arka plan', p: 9,
      s: ['**1877-78** Osmanlı-Rus Savaşında Ruslar **Erzurum**’a kadar geldi. Bölgeye Ermenileri yerleştirdiler.',
          '**1917**’de Rusya’da **Bolşevik Devrimi** oldu.',
          'Bu yüzden Rusya **3 Mart 1918**’de **Brest-Litovsk** Antlaşmasını imzaladı ve savaştan çekildi.',
          'Ruslar **Elviye-i Selase**’yi boşalttı. Bu üç yer halkoylamasıyla Osmanlı’ya katıldı.',
          'Sonra Mondros’un **11. maddesi** bahane edildi. İngilizlerin desteklediği **Ermeniler** bölgeyi işgal etmeye başladı.',
          '**Mayıs 1919**’da **Kazım Karabekir** 15. Kolordu Komutanı oldu.'],
      x: ['Elviye-i Selase = **üç sancak**. Bunlar **Kars, Ardahan ve Batum**’dur.'],
      q: 'Elviye-i Selase hangi üç yerdir?', a: 'Kars, Ardahan ve Batum',
      h: 'Brest-Litovsk = Ruslar çekildi, üç sancak döndü. Mondros 11. madde = Doğu’nun işgali.' },
    { id: '10-harbord', e: '🇺🇸', t: 'Harbord Raporu', p: 10,
      s: ['ABD olayları yerinde görmek istedi. **General Harbord** başkanlığında **46 kişilik** bir heyet gönderdi.',
          'Heyetin raporu şöyle diyordu:',
          'Burada Ermeni devleti kurulursa **mutlu bir azınlık** mutlak çoğunluğu yönetir.',
          'Yani bölgede **Türkler çoğunluktaydı**.',
          'Buna rağmen İngiltere **Sevr**’e bir madde koydurdu: Doğu Anadolu’da **Ermeni devleti** kurulacaktı.'],
      q: 'Harbord Raporu’na göre Doğu Anadolu’da çoğunluk kimdedir?', a: 'Türklerde',
      h: 'Harbord = Amerikan gözlemci. “Azınlık çoğunluğu yönetemez.”' },
    { id: '10-gumru', e: '✍️', t: 'Doğu’da zafer: Gümrü Antlaşması', p: 11,
      s: ['**28 Eylül 1920**’de **Kazım Karabekir** ileri harekâta başladı.',
          '**29 Eylül**’de Sarıkamış, **30 Ekim 1920**’de Kars kurtarıldı.',
          'Ermeniler barış teklifini reddetti. Bu yüzden Türk ordusu **7 Kasım**’da **Gümrü**’ye girdi.',
          '**3 Aralık 1920**’de **Gümrü Antlaşması** imzalandı.',
          'Ermenistan **Sevr’in geçersiz** olduğunu kabul etti. Doğu sınırı belirlendi.',
          'Bu, **TBMM’nin ilk siyasi antlaşmasıdır**. Doğudaki askerler artık **batıya** gönderilebildi.'],
      q: 'TBMM’nin imzaladığı ilk siyasi antlaşma hangisidir?', a: 'Gümrü Antlaşması (3 Aralık 1920)',
      h: 'Gümrü = ilk zafer antlaşması. İlk kez bir devlet Sevr’i çöpe attı.' },
    { id: '10-gurcu', e: '🗺️', t: 'Gürcülere karşı: Ardahan, Artvin, Batum', p: 11,
      s: ['**19 Şubat 1921**’de Bolşevikler Gürcistan’a savaş açtı.',
          'Bunun üzerine Karabekir Gürcülere bir **nota**, yani resmi uyarı verdi.',
          '**23 Şubat**’ta Gürcüler **Ardahan ve Artvin**’i Türk ordusuna bıraktı.',
          '**11 Mart**’ta Türk ordusu **Batum**’a girdi.',
          'Ama Sovyetlerle iyi ilişki gerekiyordu. Bu yüzden **28 Mart**’ta **Batum boşaltıldı**.'],
      q: 'Türk ordusu Batum’u neden boşalttı?', a: 'TBMM ile Sovyetler arasındaki siyasi dengeler gözetildiği için',
      h: 'Ardahan-Artvin bizde kaldı; Batum’a girdik ama Sovyetler için çıktık.' },
    { id: '10-bati1', e: '🌊', t: 'Batı Cephesi: Megalo İdea ve ilk işgaller', p: 11,
      s: ['Yunanistan **1829 Edirne Antlaşmasıyla** bağımsız oldu.',
          'Sonra hep Osmanlı topraklarını alarak büyüdü.',
          'Bu büyüme hayalinin adı **Megalo İdea**, yani Büyük Hedefti.',
          '15 Mayıs’ta İzmir işgal edildi. Sonra **26 Mayıs**’ta Manisa, **27 Mayıs**’ta Aydın düştü.',
          '**29 Mayıs**’ta Ayvalık, **4 Haziran**’da Nazilli işgal edildi.',
          '**29 Mayıs 1919**’da **Denizli Redd-i İlhak Cemiyeti** kuruldu ve gönüllü topladı.'],
      x: ['Megalo İdea = **Megalo**, yani büyük, ve **İdea**, yani hedef.'],
      q: 'Yunanistan’ın genişleme hayaline ne ad verilir?', a: 'Megalo İdea (Büyük Hedef)',
      h: 'Megalo = büyük. Yunanistan’ın büyük hayali, Türklerin büyük direnişi.' },
    { id: '10-aydin', e: '⚔️', t: 'Aydın ve Ayvalık direnişleri', p: 12,
      s: ['**29 Haziran 1919**’da Kuva-yı Milliye ani bir saldırıyla Yunanlıları yendi.',
          '**30 Haziran**’da **Aydın** geri alındı.',
          'Ama düzensiz birlikler Aydın’ı **sadece 4 gün** tutabildi. Şehir **3 Temmuz**’da tekrar Yunanlılara geçti.',
          'Savaşa efeler de katıldı: **Demirci Mehmet**, Yörük Ali, Sökeli Ali, İsmail ve Mestan Efe.',
          '**Ayvalık**’ta ilk **düzenli ordu direnişi** başladı.',
          'Bu direnişi **Yarbay Ali Çetinkaya** başlattı. Kendisi **172. Alay** Komutanıydı.'],
      q: 'Yunanlılara karşı ilk düzenli ordu direnişi nerede başladı?', a: 'Ayvalık (Yarbay Ali Çetinkaya)',
      h: 'İlk düzenli direniş: Ayvalık. Aydın 4 gün bizde kaldı.' },
    { id: '10-bergama', e: '🔥', t: 'Bergama baskını ve Menemen', p: 13,
      s: ['**Albay Kazım Özalp** gönüllülerle yeni bir cephe açtı. Kendisi 61. Tümen Komutanıydı.',
          'Bu cephe **Akhisar, Bergama ve Soma** cephesiydi.',
          '**15-16 Haziran 1919** gecesi bir baskın yapıldı. Yunanlılar **Bergama**’yı terk etti.',
          'Yenilen Yunanlılar intikam aldı. **17 Haziran**’da **Menemen**’de kaymakam dahil pek çok sivili öldürdüler.',
          '**19 Haziran**’da Bergama tekrar Yunanlılara geçti.'],
      q: 'Bergama baskınını yapan cepheyi açan komutan kimdir?', a: '61. Tümen Komutanı Albay Kazım (Özalp)',
      h: 'Bergama baskını. Yunan intikamı ise Menemen’de.' },
    { id: '10-ethem', e: '🐎', t: 'Çerkez Ethem ve Kuva-yı Seyyare', p: 13,
      s: ['Batıda pek çok yerel kahraman savaştı.',
          'Ödemiş’te **İsmail Efe**, Bayındır’da **Gökçen Efe** savaştı.',
          'Salihli, Alaşehir ve Uşak’ta ise **Çerkez Ethem** savaştı.',
          'Çerkez Ethem’in **5.000-6.000** kişilik birlikleri vardı. Bu birliklere **Kuva-yı Seyyare** denir.',
          'Kuva-yı Seyyare **iç isyanları** bastırmakta da çok önemli rol oynadı.'],
      x: ['Seyyar = **gezici**. Kuva-yı Seyyare = **gezici kuvvetler**.'],
      q: 'Kuva-yı Seyyare’nin komutanı kimdir?', a: 'Çerkez Ethem',
      h: 'Seyyare = gezen. Çerkez Ethem’in atlı birlikleri hem cephede hem isyanlarda.' },
    { id: '10-milne', e: '📏', t: 'Milne Hattı', p: 13,
      s: ['İngiliz **General Milne** çatışmalar büyümesin istedi.',
          'Türklerle Yunanlılar arasına bir **hat**, yani sınır çizgisi çizilmesini önerdi.',
          '**3 Kasım 1919**’da bu sınır çizildi. Ayvalık’ın kuzeydoğusundan, Akhisar’dan İzmir’in güneyine uzanıyordu.',
          'Bütün **önemli noktalar** Yunanlılarda kaldı.',
          'İstanbul hükümeti ve Yunanlılar bu hattı kabul etti. Ama **Kuva-yı Milliye** tanımadı.'],
      q: 'Türklerle Yunanlılar arasına 3 Kasım 1919’da çizilen sınırın adı nedir?', a: 'Milne Hattı',
      h: 'Milne çizdi, İstanbul kabul etti, Kuva-yı Milliye reddetti.' },
    { id: '10-yunantaarruz', e: '📈', t: 'Haziran 1920 Yunan taarruzu', p: 13,
      s: ['Kasım 1919 ile Haziran 1920 arasında Yunanlılar **yerlerinden çıkmadı**.',
          'Sonra **San Remo** kararları alındı. **TBMM** de açıldı.',
          'Bu yüzden İtilaf devletleri Yunanlılara **ilerleme izni** verdi.',
          '22 Haziran 1920’de büyük Yunan saldırısı başladı. **Balıkesir**, Bandırma, **Bursa** ve İznik işgal edildi.',
          'Yunanlılar **Ankara**’ya ulaşıp **Sevr**’i uygulatmak istiyordu.',
          'Ama askerler yorgundu. Yunanistan’da da kriz vardı. Bu yüzden **Bursa**’da durdular.'],
      q: '22 Haziran 1920 Yunan taarruzunda işgal edilen yerler arasında hangisi vardır?', a: 'Bursa',
      h: 'TBMM açıldı. İtilaf da Yunan’ı saldırttı. Bursa düştü.' },
    { id: '10-trakya', e: '🏞️', t: 'Trakya’nın işgali', p: 14,
      s: ['**Venizelos** çok toprak istedi. **Meis’ten Bandırma’ya** çizilen hattın batısını istedi.',
          'İtilaf devletleri ona Trakya’yı **Çatalca’ya kadar** vermeye razı oldu.',
          'Trakya’da **Trakya-Paşaeli Müdafaa-i Hukuk Cemiyeti** üç kongre topladı.',
          'Bunlar **Ocak 1920**’de I. Edirne, 31 Mart 1920’de Lüleburgaz, **9 Mayıs 1920**’de II. Edirne kongreleridir.',
          'İstanbul işgal edilince Trakya’nın **Anadolu ile bağı** koptu.',
          '**27 Temmuz 1920**’de Trakya Yunan işgaline girdi.'],
      q: 'Trakya hangi tarihte Yunan işgali altına girdi?', a: '27 Temmuz 1920',
      h: 'Trakya’da üç kongre: Edirne, Lüleburgaz, Edirne. Sonu: 27 Temmuz 1920 işgal.' }
  ],
  timeline: [
    [1918.86, '9 Kasım 1918', 'İngilizler İskenderun’u işgal etti'],
    [1918.97, '21 Aralık 1918', 'Fransızlar Adana’yı işgal etti'],
    [1919.38, '26 Mayıs 1919', 'Yunanlılar Manisa’yı işgal etti'],
    [1919.49, '30 Haziran 1919', 'Kuva-yı Milliye Aydın’ı geri aldı'],
    [1919.7, '15 Eylül 1919', 'Suriye Anlaşması'],
    [1919.83, '31 Ekim 1919', 'Sütçü İmam olayı'],
    [1919.84, '3 Kasım 1919', 'Milne Hattı'],
    [1920.12, '12 Şubat 1920', 'Maraş kurtuldu'],
    [1920.28, '11 Nisan 1920', 'Urfa kurtuldu'],
    [1920.47, '22 Haziran 1920', 'Büyük Yunan taarruzu'],
    [1920.57, '27 Temmuz 1920', 'Trakya işgal edildi'],
    [1920.83, '30 Ekim 1920', 'Kars kurtarıldı'],
    [1920.92, '3 Aralık 1920', 'Gümrü Antlaşması'],
    [1921.1, '6 Şubat 1921', 'Antep’e “Gazi” unvanı'],
    [1921.8, '20 Ekim 1921', 'Ankara İtilafnamesi'],
  ],
  pairs: [
    ['Sütçü İmam', 'Maraş'], ['Şahin Bey', 'Antep'], ['Ali Saip Bey', 'Urfa'], ['Rıdvan Hoca', 'Maraş Ulu Cami'],
    ['Karaisalı teşkilatı', 'Adana'], ['Gümrü Antlaşması', 'Ermenistan'], ['Ankara İtilafnamesi', 'Fransa'],
    ['Harbord', 'Amerikan heyeti'], ['Milne', 'Hat çizen İngiliz generali'], ['Ali Çetinkaya', 'Ayvalık'],
    ['Kazım Özalp', 'Bergama baskını'], ['Kuva-yı Seyyare', 'Çerkez Ethem'],
  ],
};

export const rows = `
8|4|Güney|İngilizler Musul’u hangi maddeye dayanarak işgal etti?|Mondros’un 7. maddesi|Mondros’un 24. maddesi|Sevr’in 1. maddesi|Misak-ı Milli|7. madde: stratejik bir noktanın işgali.
8|4|Güney|İngilizler Musul’u Mondros’tan ne kadar süre sonra işgal etti?|72 saat geçmeden|Bir yıl sonra|Bir ay sonra|Altı ay sonra|İmzadan 72 saat geçmeden işgal edildi.
8|4|Güney|İngilizler İskenderun’u hangi tarihte işgal etti?|9 Kasım 1918|11 Aralık 1918|21 Aralık 1918|15 Mayıs 1919|İskenderun 9 Kasım’da işgal edildi.
8|4|Güney|Fransızların Dörtyol’a asker çıkardığı tarih hangisidir?|11 Aralık 1918|9 Kasım 1918|17 Aralık 1918|27 Aralık 1918|Fransızlar 11 Aralık 1918’de Dörtyol’a çıktı.
8|4|Güney|Fransızların güneyin kendilerine vaat edildiğini iddia ettiği gizli anlaşma hangisidir?|Sykes-Picot|Londra|Saint-Jean-de-Maurienne|Brest-Litovsk|Sykes-Picot’a dayandılar.
8|4|Güney|Suriye Anlaşması hangi tarihte imzalandı?|15 Eylül 1919|18 Ocak 1919|20 Ekim 1921|3 Kasım 1919|Suriye Anlaşması 15 Eylül 1919’dadır.
8|4|Güney|Suriye Anlaşması ile ne oldu?|İngilizler Güneydoğu Anadolu’dan çekilip yerini Fransızlara bıraktı|Fransızlar Musul’u aldı|Yunanlılar İzmir’den çekildi|Ermenistan kuruldu|İngilizler çekildi, işgali Fransızlar sürdürdü.
8|4|Güney|Fransızların Musul’u İngilizlere bırakma karşılığında sömürgeleştirmek istediği bölge neresidir?|Çukurova|Trakya|Ege|Karadeniz|Fransızlar Çukurova’yı istedi.
8|4|Güney|Fransızlar Pozantı’yı ilk kez hangi tarihte işgal etti?|27 Aralık 1918|17 Aralık 1918|11 Nisan 1920|5 Ocak 1922|27 Aralık 1918’de Pozantı işgal edildi.
8|4|Güney|Halkı sindirmek için sert bir bildiri yayınlayan Fransız komutan kimdir?|General Queratte|General Milne|General Harbord|Yüzbaşı André|Queratte (Keret) bildirisi yayınlandı.
8|5|Güney|Queratte bildirisine göre üzerinde tabanca bulunan kişiye ne yapılacaktı?|Anında kurşuna dizilecekti|Para cezası verilecekti|Sürgün edilecekti|Uyarılacaktı|Tabanca taşıyan anında kurşuna dizilecekti.
8|5|Güney|Queratte bildirisinde hangisi yoktur?|Türk memurlara maaş artışı|Silah atılan evin yakılması|Bir Fransız’a karşı iki yerlinin kurşuna dizilmesi|Tabanca taşıyanın kurşuna dizilmesi|Bildiri tamamen cezalandırmaya yönelikti.
8|5|Maraş|Maraş’ı ilk işgal eden devlet hangisidir?|İngiltere|Fransa|Yunanistan|İtalya|22 Şubat 1919’da İngilizler işgal etti.
8|5|Maraş|Fransızlar Maraş’ı İngilizlerden hangi tarihte teslim aldı?|30 Ekim 1919|22 Şubat 1919|11 Şubat 1920|15 Eylül 1919|30 Ekim 1919’da teslim aldılar.
8|5|Maraş|Sütçü İmam’ın asıl adı nedir?|Ali|Mehmet|Hasan|Ahmet|Sütçü İmam’ın asıl adı Ali’dir.
8|5|Maraş|Sütçü İmam olayı hangi tarihte yaşandı?|31 Ekim 1919|27 Kasım 1919|22 Şubat 1919|12 Şubat 1920|31 Ekim 1919’da yaşandı.
8|5|Maraş|Sütçü İmam olaydan sonra nereye geçti?|Elbistan|Antep|Adana|Urfa|Olay yerinden Elbistan’a geçti.
8|6|Maraş|Maraş kalesindeki Türk bayrağını indirten Fransız komutan kimdir?|Yüzbaşı André|General Queratte|Ménile|General Milne|Yüzbaşı André indirtti.
8|6|Maraş|“Hürriyeti elinden alınmış bir millet Cuma namazı kılamaz.” sözü kime aittir?|Rıdvan Hoca|Sütçü İmam|Kılıç Ali|Mehmet Rıfat Börekçi|Ulu Cami imamı Rıdvan Hoca söyledi.
8|6|Maraş|Mustafa Kemal’in Maraş’a gönderdiği isimler arasında hangisi yoktur?|Şahin Bey|Kılıç Ali|Yörük Selim|Cemil Cahit|Kılıç Ali, Yörük Selim ve Cemil Cahit gönderildi.
8|6|Maraş|Fransızlar Maraş’ı hangi tarihte boşalttı?|11/12 Şubat 1920|11 Nisan 1920|25 Aralık 1921|5 Ocak 1922|11/12 Şubat 1920 gecesi boşalttılar.
8|6|Urfa|Urfa’yı ilk işgal eden devlet hangisidir?|İngiltere|Fransa|Yunanistan|Ermenistan|24 Mart 1919’da İngilizler işgal etti.
8|6|Urfa|Urfa Müdafaa-i Hukuk Cemiyeti’nin kurulmasına önderlik edenler kimlerdir?|Jandarma Komutanı Ali Rıza Bey ve belediye başkanı Hacı Mustafa|Sütçü İmam ve Rıdvan Hoca|Şahin Bey ve Mehmet Kamil|Kılıç Ali ve Yörük Selim|Ali Rıza Bey ve Hacı Mustafa önderlik etti.
8|6|Urfa|Urfa Kuva-yı Milliyesi Fransızlara hangi tarihte ültimatom verdi?|7 Şubat 1920|11 Nisan 1920|15 Ocak 1920|30 Ekim 1919|7 Şubat 1920’de 24 saatlik ültimatom verildi.
8|6|Urfa|Urfa’daki Türk birliklerinin başında kimler vardı?|Namık Bey ve Ali Saip Bey|Şahin Bey ve Kılıç Ali|Kazım Özalp ve Ali Çetinkaya|Çerkez Ethem ve İsmail Efe|Namık Bey ve Ali Saip Bey 3 bin kişilik birlik kurdu.
8|6|Urfa|Fransızlar Urfa’yı hangi tarihte terk etmeye başladı?|11 Nisan 1920|12 Şubat 1920|8 Şubat 1921|25 Aralık 1921|Fransızlar 11 Nisan 1920’de çekilmeye başladı.
8|7|Urfa|Urfa’daki Fransız işgali ne kadar sürdü?|5 ay 10 gün|1 yıl|2 ay|3 yıl|Fransız işgali 5 ay 10 gün sürdü.
8|7|Antep|Antep’i ilk işgal eden devlet hangisidir?|İngiltere|Fransa|İtalya|Yunanistan|15 Ocak 1919’da İngilizler işgal etti.
8|7|Antep|Antep’te 21 Ocak 1920’de Ermenilerce şehit edilen kimdir?|Mehmet Kamil|Şahin Bey|Sütçü İmam|Ali Saip|Mehmet Kamil’in şehadeti halkı teşkilatlandırdı.
8|7|Antep|Antep’te 1895’te kurulan ve sonra Müdafaa-i Hukuk’a dönüşen cemiyet hangisidir?|Maarif-i Mahalliye Cemiyeti|Kilikyalılar Cemiyeti|Redd-i İlhak Cemiyeti|Milli Kongre|Maarif-i Mahalliye önce Cemiyet-i İslamiye, sonra Müdafaa-i Hukuk oldu.
8|7|Antep|Şahin Bey hangi yolu kesmekle görevlendirildi?|Kilis-Antep yolu|Adana-Mersin yolu|Maraş-Elbistan yolu|Urfa-Mardin yolu|Fransızların ikmal yolu olan Kilis-Antep yolu kesildi.
8|7|Antep|Şahin Bey hangi tarihte şehit oldu?|26 Mart 1920|21 Ocak 1920|8 Şubat 1921|31 Ekim 1919|26 Mart 1920’de şehit düştü.
8|8|Antep|Antep hangi tarihte Fransızlara teslim edildi?|8 Şubat 1921|26 Mart 1920|25 Aralık 1921|11 Nisan 1920|Açlık nedeniyle 8 Şubat 1921’de teslim edildi.
8|8|Antep|TBMM Antep’in adını hangi tarihte Gaziantep yaptı?|6 Şubat 1921|25 Aralık 1921|23 Nisan 1920|20 Ekim 1921|6 Şubat 1921’de Gaziantep oldu.
8|8|Antep|Gaziantep düşman işgalinden hangi tarihte tamamen kurtuldu?|25 Aralık 1921|8 Şubat 1921|12 Şubat 1920|5 Ocak 1922|25 Aralık 1921’de tamamen kurtuldu.
8|8|Adana|Fransızlar Adana’yı hangi tarihte işgal etti?|21 Aralık 1918|11 Aralık 1918|17 Aralık 1918|19 Aralık 1918|Adana 21 Aralık 1918’de işgal edildi.
8|8|Adana|Fransızlar Tarsus’u hangi tarihte işgal etti?|19 Aralık 1918|17 Aralık 1918|21 Aralık 1918|11 Aralık 1918|Tarsus 19 Aralık 1918’de işgal edildi.
8|8|Adana|Ermenilerin Çukurova’da kurmak istediği devletin eskiçağdaki bölge adı nedir?|Kilikya|Pontus|Kapadokya|Frigya|Çukurova eskiçağda Kilikya olarak bilinir.
8|8|Adana|Çukurova işgaline karşı İstanbul’da kurulan cemiyet hangisidir?|Kilikyalılar Cemiyeti|Mavri Mira|Milli Kongre|İngiliz Muhipleri|Kilikyalılar Cemiyeti siyasi tepki oluşturdu.
8|8|Adana|Çukurova’da silahlı mücadele için atılan ilk adım hangisidir?|Karaisalı teşkilatının kurulması|Kuva-yı Seyyare’nin gelmesi|Pozantı Kongresi|Ankara İtilafnamesi|Karaisalı teşkilatı ilk adımdı.
8|8|Adana|Mustafa Kemal 31 Mart 1920’de Fransız zulmünü dünyaya duyurmak için hangi ajansa yazı gönderdi?|İtalyan Ajansı|Reuters|Anadolu Ajansı|Havas|Refet Paşa aracılığıyla İtalyan Ajansı’na yazı gönderildi.
8|9|Pozantı|Pozantı’da esir alınan taburun Fransız komutanı kimdir?|Ménile|André|Queratte|Milne|Komutan Ménile’in taburu esir alındı.
8|9|Pozantı|Fransızlarla 20 günlük ateşkes hangi tarihte imzalandı?|28 Mayıs 1920|8 Ekim 1920|20 Ekim 1921|3 Aralık 1920|28 Mayıs 1920’de imzalandı.
8|9|Pozantı|Fransızlarla yapılan 20 günlük ateşkes neden bozuldu?|Fransızların Zonguldak ve Karadeniz Ereğlisi’ne asker çıkarması|Türklerin Adana’ya saldırması|Ermenilerin ayaklanması|İngilizlerin müdahalesi|Fransızlar Zonguldak ve Ereğli’ye çıkınca ateşkes bozuldu.
8|9|Pozantı|Fransızlarla ateşkes teklifi neden kabul edildi?|Misak-ı Milli’nin dünyaya duyurulmak istenmesi|Ordunun yorgun olması|İngiltere’nin baskısı|Padişahın emri|Misak-ı Milli’yi duyurmak için kabul edildi.
8|9|Pozantı|Pozantı Kongresi hangi tarihte yapıldı?|8 Ekim 1920|28 Mayıs 1920|16 Ekim 1920|20 Ekim 1921|Mustafa Kemal’in de bulunduğu kongre 8 Ekim 1920’dedir.
8|9|Pozantı|Saimbeyli’nin eski adı nedir?|Haçin|Ayıntap|Kilikya|Elbistan|Saimbeyli’nin eski adı Haçin’dir.
8|9|Pozantı|Fransızların bölgeden çekilmeyi kabul ettiği antlaşma hangisidir?|Ankara İtilafnamesi|Gümrü Antlaşması|Suriye Anlaşması|Moskova Antlaşması|20 Ekim 1921 Ankara İtilafnamesi.
8|9|Pozantı|Son Fransız askeri Çukurova’yı hangi tarihte terk etti?|5 Ocak 1922|20 Ekim 1921|25 Aralık 1921|11 Nisan 1920|Son Fransız askeri 5 Ocak 1922’de gitti.
8|9|Doğu|Ruslar 1877-78 savaşında Doğu Anadolu’da nereye kadar ilerlemişti?|Erzurum|Sivas|Trabzon|Van|Ruslar Erzurum’a kadar olan yerleri işgal etmişti.
8|9|Doğu|Rusya’yı I. Dünya Savaşı’ndan çeken antlaşma hangisidir?|Brest-Litovsk|Gümrü|Moskova|Kars|3 Mart 1918 Brest-Litovsk ile Rusya savaştan çekildi.
8|10|Doğu|Elviye-i Selase hangi yerlerdir?|Kars, Ardahan, Batum|Erzurum, Van, Bitlis|Musul, Kerkük, Süleymaniye|Artvin, Rize, Trabzon|Elviye-i Selase üç sancak demektir.
8|10|Doğu|Doğu Anadolu Mondros’un hangi maddesi bahane edilerek işgal edilmeye başlandı?|11. madde|7. madde|24. madde|5. madde|11. madde bahane edildi.
8|10|Doğu|Güneybatı Kafkas Geçici Milli Hükümeti’nin kurulmasını destekleyen komutan kimdir?|Yakup Şevki Paşa|Kazım Karabekir|Ali Fuat Paşa|Cafer Tayyar|Yakup Şevki Paşa destekledi.
8|10|Doğu|Kazım Karabekir 15. Kolordu Komutanlığına ne zaman atandı?|Mayıs 1919|Ocak 1918|Eylül 1920|Mart 1921|Mayıs 1919’da atandı.
8|10|Doğu|Doğu Anadolu’ya gönderilen Amerikan heyetinin başkanı kimdir?|General Harbord|General Milne|Lord Curzon|Wilson|46 kişilik heyetin başkanı General Harbord’dur.
8|10|Doğu|Harbord Raporu’nda Ermeni devleti için ne söylenmiştir?|Mutlu bir azınlığın mutlak çoğunluğa hükmetmesine sebep olunur|Hemen kurulmalıdır|Bölgede Ermeniler çoğunluktadır|Rusya’ya bağlanmalıdır|Bölgede Türkler çoğunluktaydı.
8|10|Doğu|Kazım Karabekir Mart 1920’de hangi devlete nota verdi?|Erivan Cumhuriyeti|Gürcistan|Sovyet Rusya|İngiltere|Ermeni zulmünün durması için Erivan’a nota verdi.
8|11|Doğu|Doğu cephesinde ileri harekât hangi tarihte başladı?|28 Eylül 1920|30 Ekim 1920|7 Kasım 1920|3 Aralık 1920|Kazım Karabekir 28 Eylül 1920’de harekâta başladı.
8|11|Doğu|Kars hangi tarihte kurtarıldı?|30 Ekim 1920|29 Eylül 1920|7 Kasım 1920|3 Aralık 1920|Kars 30 Ekim 1920’de kurtarıldı.
8|11|Doğu|Sarıkamış hangi tarihte kurtarıldı?|29 Eylül 1920|30 Ekim 1920|28 Eylül 1920|17 Kasım 1920|Sarıkamış 29 Eylül’de kurtarıldı.
8|11|Doğu|Gümrü Antlaşması hangi tarihte imzalandı?|3 Aralık 1920|30 Ekim 1920|20 Ekim 1921|16 Mart 1921|3 Aralık 1920’de imzalandı.
8|11|Doğu|Gümrü Antlaşması’nın önemi nedir?|TBMM’nin imzaladığı ilk siyasi antlaşma olması|Saltanatı kaldırması|Lozan’ın yerini alması|Musul’u Türkiye’ye vermesi|Gümrü TBMM’nin ilk siyasi antlaşmasıdır.
8|11|Doğu|Gümrü Antlaşması ile Ermenistan neyi kabul etti?|Sevr Antlaşması’nın geçersizliğini|Misak-ı Milli’yi reddetmeyi|Batum’u almayı|İngiliz mandasını|Ermeniler Sevr’in geçersiz olduğunu kabul etti.
8|11|Doğu|Gümrü Antlaşması’na göre ayrılan Ermenilerden isteyenler kaç yıl içinde geri dönebilirdi?|3|1|5|10|3 yıl içinde geri dönebileceklerdi.
8|11|Doğu|Doğu cephesinin kapanmasının sonucu ne oldu?|Asker ve mühimmat batı cephesine kaydırıldı|Ordu terhis edildi|Ermenistan bağımsızlığını kaybetti|Güney cephesi açıldı|Doğudaki güç batıya aktarıldı.
8|11|Doğu|Gürcüler Ardahan ve Artvin’i hangi tarihte Türk ordusuna bıraktı?|23 Şubat 1921|19 Şubat 1921|11 Mart 1921|28 Mart 1921|23 Şubat 1921’de bıraktılar.
8|11|Doğu|Türk ordusu Batum’a hangi tarihte girdi?|11 Mart 1921|23 Şubat 1921|28 Mart 1921|3 Aralık 1920|11 Mart 1921’de Batum’a girildi.
8|11|Doğu|Türk ordusu Batum’u neden boşalttı?|TBMM ile Sovyetler arasındaki siyasi dengeler nedeniyle|Gürcüler geri aldığı için|İngilizler işgal ettiği için|Halkoylaması kaybedildiği için|Sovyetlerle ilişkiler gözetildi.
8|11|Batı|Yunanistan hangi antlaşma ile bağımsızlığını kazandı?|1829 Edirne Antlaşması|1878 Berlin Antlaşması|1913 Bükreş Antlaşması|1699 Karlofça Antlaşması|1829 Edirne Antlaşması ile bağımsız oldu.
8|11|Batı|Megalo İdea ne demektir?|Büyük Hedef|Kara Baht|Milli Cemiyet|Küçük Asya|Megalo İdea “Büyük Hedef”tir.
8|12|Batı|Yunanlılar Manisa’yı hangi tarihte işgal etti?|26 Mayıs 1919|15 Mayıs 1919|27 Mayıs 1919|4 Haziran 1919|Manisa 26 Mayıs 1919’da işgal edildi.
8|12|Batı|Yunanlılar Aydın’ı hangi tarihte işgal etti?|27 Mayıs 1919|26 Mayıs 1919|30 Haziran 1919|3 Temmuz 1919|Aydın 27 Mayıs 1919’da işgal edildi.
8|12|Batı|29 Mayıs 1919’da Denizli’de kurulan cemiyet hangisidir?|Redd-i İlhak Cemiyeti|Mavri Mira|Kilikyalılar Cemiyeti|Milli Kongre|Denizli’de Redd-i İlhak Cemiyeti kuruldu.
8|12|Batı|Kuva-yı Milliye Aydın’ı hangi tarihte Yunanlılardan aldı?|30 Haziran 1919|27 Mayıs 1919|3 Temmuz 1919|29 Mayıs 1919|30 Haziran 1919’da alındı.
8|12|Batı|Kuva-yı Milliye Aydın’ı kaç gün elinde tutabildi?|4|40|14|1|Düzensiz birlikler Aydın’ı sadece 4 gün tutabildi.
8|12|Batı|Aydın’daki mücadeleye katılan efeler arasında hangisi yoktur?|Çerkez Ethem|Demirci Mehmet Efe|Yörük Ali Efe|Sökeli Ali Efe|Çerkez Ethem bir efe değildir, Kuva-yı Seyyare komutanıdır.
8|12|Batı|Yunanlılar Ayvalık’ı hangi tarihte işgal etti?|29 Mayıs 1919|26 Mayıs 1919|13 Haziran 1919|5 Haziran 1919|Ayvalık 29 Mayıs 1919’da işgal edildi.
8|12|Batı|Ayvalık’ta ilk düzenli ordu direnişini başlatan kimdir?|172. Alay Komutanı Yarbay Ali (Çetinkaya)|61. Tümen Komutanı Kazım (Özalp)|Çerkez Ethem|Demirci Mehmet Efe|Ali Çetinkaya ilk düzenli direnişi başlattı.
8|13|Batı|Akhisar-Bergama-Soma cephesini açan komutan kimdir?|61. Tümen Komutanı Albay Kazım (Özalp)|Yarbay Ali (Çetinkaya)|Kazım Karabekir|Ali Fuat Paşa|Kazım Özalp gönüllülerle cephe açtı.
8|13|Batı|Bergama baskını hangi gece yapıldı?|15/16 Haziran 1919|26/27 Ocak 1920|11/12 Şubat 1920|8/9 Temmuz 1919|15/16 Haziran gecesi baskın yapıldı.
8|13|Batı|Bergama’dan çekilen Yunanlıların kaymakam dahil sivilleri katlettiği yer neresidir?|Menemen|Akhisar|Soma|Turgutlu|17 Haziran’da Menemen’de katliam yapıldı.
8|13|Batı|Salihli, Alaşehir ve Uşak civarında savaşan birliklerin komutanı kimdir?|Çerkez Ethem|İsmail Efe|Gökçen Efe|Yörük Ali Efe|Bu bölgede Çerkez Ethem savaştı.
8|13|Batı|Kuva-yı Seyyare ne demektir?|Gezici kuvvetler|Düzenli ordu|Disiplin kuvvetleri|Milli kuvvetler|Seyyar = gezici.
8|13|Batı|Çerkez Ethem’in Kuva-yı Seyyaresi kaç kişiydi?|5.000-6.000|500-600|50.000|100.000|Yaklaşık 5-6 bin kişilik bir birlikti.
8|13|Batı|Türklerle Yunanlılar arasına hat çizilmesini öneren İngiliz general kimdir?|General Milne|General Harbord|General Queratte|De Robeck|General Milne hattı önerdi.
8|13|Batı|Milne Hattı hangi tarihte çizildi?|3 Kasım 1919|15 Mayıs 1919|22 Haziran 1920|15 Eylül 1919|3 Kasım 1919’da çizildi.
8|13|Batı|Milne Hattı’nı kim tanımadı?|Kuva-yı Milliye|Osmanlı hükümeti|Yunanlılar|İtilaf devletleri|Vatanseverler bu sınırı tanımayacaklarını bildirdi.
8|13|Batı|Büyük Yunan taarruzu hangi tarihte başladı?|22 Haziran 1920|15 Mayıs 1919|3 Kasım 1919|27 Temmuz 1920|22 Haziran 1920’de başladı.
8|13|Batı|İtilaf devletleri Yunanlılara ilerleme izni vermesinin sebeplerinden biri hangisidir?|TBMM’nin açılması|Misak-ı Milli’nin reddi|Gümrü Antlaşması|Maraş’ın kurtuluşu|TBMM’nin açılışı İtilaf’ı tedbir almaya yöneltti.
8|13|Batı|22 Haziran 1920 Yunan taarruzunda işgal edilen yerler arasında hangisi yoktur?|Ankara|Balıkesir|Bursa|İznik|Ankara işgal edilemedi.
8|14|Batı|Yunanlıları Bursa’da kalmaya mecbur eden sebeplerden biri hangisidir?|Yunanistan’daki siyasi kriz|Kuva-yı Seyyare’nin Bursa’yı alması|İngilizlerin yasağı|Fransız saldırısı|Yorgunluk ve siyasi kriz onları durdurdu.
8|14|Trakya|Venizelos Trakya için hangi hattın batısını istedi?|Meis Adası’ndan Bandırma’ya çizilecek hat|Çatalca hattı|Milne hattı|İnebolu-Muğla hattı|Meis’ten Bandırma’ya çizilecek hattın batısını istedi.
8|14|Trakya|İtilaf devletleri Trakya’yı Yunanlılara nereye kadar vermeye razı oldu?|Çatalca|Edirne|Tekirdağ|Kırklareli|Çatalca’ya kadar vermeye razı oldular.
8|14|Trakya|Trakya-Paşaeli Cemiyeti’nin topladığı kongreler arasında hangisi yoktur?|Balıkesir Kongresi|I. Edirne Kongresi|Lüleburgaz Kongresi|II. Edirne Kongresi|Balıkesir Kongresi Batı Anadolu’dadır.
8|14|Trakya|Trakya hangi tarihte Yunan işgali altına girdi?|27 Temmuz 1920|22 Haziran 1920|16 Mart 1920|9 Mayıs 1920|27 Temmuz 1920’de işgal edildi.
`;
