// EKYS: medya sitesindeki ATİ101 ünite 6 kopyasıdır (ünite no 4 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 6 · Paris Barış Konferansı, İzmir’in işgali ve cemiyetler. Kaynak: inkilap-tarihi/pdf/ati101_unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'Paris Konferansı, İzmir’in İşgali ve Cemiyetler',
  short: 'Paris ve cemiyetler',
  color: '#3B5B7A',
  e: '🕊️',
  cards: [
    { id: '6-paris', e: '🕊️', t: 'Paris Barış Konferansı', p: 4,
      s: ['I. Dünya Savaşı’ndan sonra **yeni bir düzen** kurmak için Paris’te bir konferans toplandı.',
          'Konferans **18 Ocak 1919**’da başladı ve 21 Ocak 1920’de bitti. Yaklaşık bir yıl sürdü.',
          'Konferansa **32 devlet** katıldı.',
          'Savaşı **kaybeden** devletler çağrılmadı. Sadece hazırlanan antlaşmayı imzalamak için çağrıldılar.',
          'Konferans Mondros’tan iki-iki buçuk ay sonra açıldı. Çünkü İtilaf devletleri önce kendi aralarında anlaşmaya çalıştı.'],
      q: 'Paris Barış Konferansı hangi tarihte başladı?', a: '18 Ocak 1919',
      h: '18 Ocak 1919 başladı, 21 Ocak 1920 bitti. 32 devlet var, yenilenler yok.' },
    { id: '6-18ocak', e: '📅', t: 'Neden 18 Ocak?', p: 4,
      s: ['**18 Ocak 1871**’de Fransa Prusya’ya yenildi. Aynı gün **Alman İmparatorluğu** kuruldu.',
          'İtilaf devletleri konferansı bilerek bu güne denk getirdi.',
          'Bunu Fransa adına Almanlardan bir **rövanş**, yani intikam olarak gördüler.'],
      q: 'Konferansın 18 Ocak’ta başlatılmasının sebebi nedir?', a: 'Alman İmparatorluğu’nun kuruluş yıldönümüne denk getirilip Almanlara rövanş alınmak istenmesi',
      h: '18 Ocak = Almanya’nın doğum günü. Fransa o gün intikamını aldı.' },
    { id: '6-konsey', e: '🏛️', t: 'Konseyler: Onlar, Beşler, Dörtler, Üçler', p: 4,
      s: ['Konferansta asıl söz sahibi 5 devletti: **ABD, İngiltere, Fransa, İtalya, Japonya**.',
          '**Onlar Konseyi**: Bu 5 devletin liderleri ve dışişleri bakanları. Toplam 10 kişi.',
          '**Beşler Konseyi**: Sadece bu 5 devletin liderleri.',
          'Japonya Avrupa sorunlarına karışmak istemedi ve ayrıldı. Geriye **Dörtler Konseyi** kaldı.',
          'Sonra İtalya da ayrıldı. Geriye **Üçler Konseyi** kaldı: ABD, İngiltere ve Fransa.'],
      x: ['Onlar: 5 lider ve 5 dışişleri bakanı, **10 kişi**.',
          'Dörtler: Beşler’den **Japonya** çıktı.',
          'Üçler: Dörtler’den **İtalya** çıktı. Kalanlar ABD, İngiltere, Fransa.'],
      q: 'Japonya’nın ayrılmasıyla oluşan konsey hangisidir?', a: 'Dörtler Konseyi',
      h: 'Her konseyde bir ülke düşer: önce Japonya, sonra İtalya. Son kalan üç: ABD-İngiltere-Fransa.' },
    { id: '6-gundem', e: '📋', t: 'Konferansın gündemi ve manda', p: 5,
      s: ['Konferansın üç büyük konusu vardı: **Orta Avrupa barışı**, **manda meselesi** ve Türkiye barışı.',
          'Osmanlı’yı en çok ilgilendiren konu **manda** idi.',
          'Yenilen devletlerden ayrılan ülkeler **Milletler Cemiyeti**’ne bağlı manda yönetimine verilecekti.',
          'Bunu en çok ABD Başkanı **Wilson** istiyordu.',
          '**30 Ocak 1919**’da şu karar alındı: Ermenistan, Suriye, Irak, Kürdistan, Filistin ve Arabistan Osmanlı’dan **tamamen ayrılacak**.'],
      x: ['Manda: Bir ülkeyi, **kendini yönetebilene kadar** büyük bir devletin yönetmesi.',
          '30 Ocak listesi: Ermenistan, Suriye, Irak, Kürdistan, Filistin, **Arabistan**.'],
      q: 'Paris Konferansı’nda Osmanlı’yı en yakından ilgilendiren konu hangisidir?', a: 'Manda meselesi',
      h: 'Manda = Milletler Cemiyeti + Wilson. 30 Ocak 1919 = altı bölge ayrılsın kararı.' },
    { id: '6-venizelos', e: '🇬🇷', t: 'Venizelos’un istekleri', p: 5,
      s: ['**3-4 Şubat 1919**’da Yunan Başbakanı **Venizelos** isteklerini anlattı.',
          'Bütün **Trakya**’yı ve Batı Anadolu’nun bir kısmını istedi.',
          'Kıbrıs, On İki Ada, Rodos, Meis ve Bozcaada’yı da istedi.',
          'İtalya itiraz etti. Çünkü bu topraklar ona **Londra** ve **Saint-Jean-de-Maurienne** gizli antlaşmalarıyla söz verilmişti.',
          'İngilizler ise açıkça **Yunanistan**’ı destekledi. İtalya’yı Antalya ile yetinmeye zorladı.'],
      q: 'İtalya, Venizelos’un istediği toprakların kendisine hangi antlaşmalarla verildiğini söyledi?', a: 'Londra ve Saint-Jean-de-Maurienne gizli antlaşmaları',
      h: 'Venizelos çok istedi; İtalya “bunlar bana söz verildi” dedi; İngiltere Yunanistan’ın yanında durdu.' },
    { id: '6-izmirkarar', e: '⚖️', t: 'İzmir’in Yunanistan’a verilmesi kararı', p: 5,
      s: ['İtalya **24 Nisan 1919**’da konferanstan bir süre ayrıldı.',
          'İngiliz Başbakanı **Lloyd George** Yunanistan’ı destekledi. Lord Curzon ise karşıydı.',
          '5 Mayıs 1919’da Lloyd George şöyle dedi: İtalyanların doğudaki hareketleri **şüpheli**. İzmir Yunanistan’a verilsin.',
          '**7 Mayıs 1919**’da Yunanistan’ın **İzmir’i işgal etmesine** karar verildi.',
          'İngiltere güçlü İtalya yerine **zayıf** ve kendisine **muhtaç** Yunanistan’ı seçti. Bu, İngiliz diplomasisinin başarısıydı.'],
      q: 'İzmir’in Yunanlılarca işgaline hangi tarihte karar verildi?', a: '7 Mayıs 1919',
      h: '24 Nisan İtalya çekildi, 5 Mayıs Lloyd George önerdi, 7 Mayıs karar, 15 Mayıs işgal.' },
    { id: '6-talepler', e: '🗺️', t: 'Ermeni, Pontus ve Kürt talepleri', p: 6,
      s: ['**Ermeni** temsilciler Doğu Anadolu’yu, Diyarbakır’ı, Maraş’ı, Adana’yı ve İskenderun’u istedi.',
          'Bu yerlerin **20 yıl** büyük devletlerin korumasına verilmesini istediler.',
          'Konferans bu istekleri **aşırı** buldu. Ermenistan’ın bir manda altında olmasını önerdi.',
          'Trabzon Metropoliti **Hrisantos**, Trabzon, Amasya, Sinop, Kastamonu ve Sivas’ı istedi.',
          'Hrisantos bu bölgeye **Pontus** dedi ve bir Rum memleketi olmasını istedi.',
          'Bazı **Kürt** temsilciler de bağımsız bir Kürdistan istedi.'],
      q: 'Konferansta Pontus bölgesinin Rum memleketi olmasını isteyen kimdir?', a: 'Trabzon Metropoliti Hrisantos',
      h: 'Hrisantos = Pontus. Ermeniler 20 yıl himaye istedi, konferans “aşırı” dedi.' },
    { id: '6-ferit', e: '🎩', t: 'Damat Ferit Paşa Paris’te', p: 6,
      s: ['**30 Mayıs 1919**’da konferans, Osmanlı heyetini dinlemeye karar verdi. Bunu Şehzade **Abdülmecid Efendi** sağladı.',
          'Heyette Damat Ferit, Ali Kemal, Rıza Tevfik ve İzzet Fuat Paşa vardı. Tevfik Paşa da seçilmişti ama **gitmedi**.',
          '**17 Haziran 1919**’da Damat Ferit, Onlar Meclisi’nde bir konuşma yaptı.',
          'Doğu Anadolu’da bir **Ermenistan** kurulmasına **itiraz etmedi**. Ama Hicaz’ın Osmanlı’ya bağlı kalmasını istedi.',
          'Bu tavır, Mustafa Kemal’in **Türk milliyetçiliğine** dayanan hareketine tamamen tersti.'],
      q: 'Damat Ferit Paşa Paris’te hangi konuya itiraz etmedi?', a: 'Doğu Anadolu’da Ermenistan kurulmasına',
      h: 'Ferit: Doğu’yu verdi, Hicaz’ı istedi. Anadolu hareketinin tam tersi.' },
    { id: '6-versay', e: '🇩🇪', t: 'Versay Antlaşması: Almanya', p: 6,
      s: ['Paris’te imzalanan **ilk** barış antlaşması **Versay**’dır. Almanya ile 28 Haziran 1919’da imzalandı.',
          'Almanya savaşın **tek suçlusu** sayıldı. Antlaşma ona zorla imzalatıldı.',
          'Antlaşma **440 maddeydi**. Almanya bütün **sömürgelerini** kaybetti.',
          '**Mecburi**, yani zorunlu askerlik kaldırıldı. Alman ordusu **100 bin** kişiyle sınırlandı.',
          'Almanya’nın Avusturya ile birleşmesi yasaklandı. Ödenemeyecek kadar büyük bir **savaş tazminatı** yüklendi.'],
      q: 'Versailles Antlaşması’na göre Alman ordusu kaç kişiyle sınırlandı?', a: '100 bin',
      h: 'Versay = Almanya, ilk antlaşma, 440 madde, 100 bin asker.' },
    { id: '6-digerleri', e: '📜', t: 'Saint Germain, Neuilly, Trianon', p: 7,
      s: ['**Saint Germain** Antlaşması **Avusturya** ile 10 Eylül 1919’da imzalandı. Avusturya ordusu 30 bin kişiyle sınırlandı.',
          'Avusturya’nın toprağı 576.000 km²’den 84.000 km²’ye indi. Nüfusu 50 milyondan **7 milyona** düştü.',
          '**Neuilly** Antlaşması **Bulgaristan** ile 27 Kasım 1919’da imzalandı. Bulgar ordusu 25 bin kişiyle sınırlandı.',
          'Bulgaristan Batı Trakya’yı Yunanistan’a verdi. Böylece **Ege Denizi** ile bağı koptu.',
          '**Trianon** Antlaşması **Macaristan** ile 4 Haziran 1920’de imzalandı. Macar ordusu 35 bin kişiyle sınırlandı.'],
      x: ['Versay: **Almanya**, 440 madde, 100 bin asker.',
          'Saint Germain: **Avusturya**, 381 madde, 30 bin asker.',
          'Neuilly: **Bulgaristan**, 296 madde, 25 bin asker.',
          'Trianon: **Macaristan**, 364 madde, 35 bin asker.'],
      q: 'Bulgaristan ile imzalanan barış antlaşması hangisidir?', a: 'Neuilly (Nöyyi)',
      h: 'Sıra: Versay (Haziran 1919), Saint Germain (Eylül), Neuilly (Kasım), Trianon (Haziran 1920).' },
    { id: '6-trianon', e: '💔', t: 'Trianon: Macaristan’ın yarası', p: 8,
      s: ['Macaristan’ın toprağı 330.000 km²’den 92.000 km²’ye indi. Nüfusu 22 milyondan **7,5 milyona** düştü.',
          'Sanayisinin yüzde 80’ini, ormanlarının yüzde 83’ünü kaybetti.',
          'Macarlar için bu acı ancak **1526 Mohaç** yenilgisiyle karşılaştırılabilir.',
          'Paris kararlarını uygulatmayan **tek ülke**, Mustafa Kemal’in Türkiyesi oldu. Türkiye bağımsızlığını millet ve ordu gücüyle aldı.',
          'Bu ağır şartlar ileride **II. Dünya Savaşı**’na yol açacaktı.'],
      q: 'Paris Konferansı kararlarını uygulatmayan tek ülke hangisidir?', a: 'Mustafa Kemal Paşa liderliğindeki Türkiye',
      h: 'Herkes imzaladı, Türkiye savaştı ve kazandı.' },
    { id: '6-izmironcesi', e: '📰', t: 'İzmir’in işgaline doğru', p: 8,
      s: ['**3 Mart 1919**’da Tevfik Paşa istifa etti. **Damat Ferit** sadrazam oldu.',
          'Gizli **St. Jean de Maurienne** Anlaşması’na göre İzmir aslında **İtalya**’ya verilmişti.',
          '**23 Ocak 1919** tarihli **Anadolu gazetesi**, İzmir’in Yunanlılarca işgal edileceğini yazdı. Halk endişelendi.',
          'Halk **İzmir Müdafaa-i Hukuk-ı Osmaniye Cemiyeti**’ni kurdu.',
          '17. Kolordu Komutanı **Nurettin Paşa** İstanbul’a sordu. Cevap “Söylentiler **asılsız**” oldu.',
          'Mart’taki kongrede **redd-i ilhak** kararı alındı.'],
      x: ['Redd-i ilhak: Toprağın başka bir devlete **katılmasını reddetmek**.'],
      q: 'İzmir’in işgal edileceğini yazan gazete hangisidir?', a: 'Anadolu gazetesi (23 Ocak 1919)',
      h: 'Gazete haber verdi, halk cemiyet kurdu, redd-i ilhak dedi.' },
    { id: '6-nurettin', e: '🔁', t: 'Nurettin Paşa’nın görevden alınması ve İtalya', p: 8,
      s: ['Damat Ferit hükümeti **Nurettin Paşa**’yı görevden aldı.',
          'Yerine 17. Kolordu’ya **Ali Nadir Paşa** geldi. İzmir valiliğine de **Kambur İzzet Bey** atandı.',
          'İtalya, İzmir kararının **St. Jean de Maurienne**’e aykırı olduğunu söyledi. Ama itirazı reddedildi.',
          'Çünkü bu anlaşmayı **Çarlık Rusya imzalamamıştı**.',
          'İngiltere ve Fransa Doğu Akdeniz’de **güçlü** bir devlet istemiyordu.',
          'İtalya da Fethiye, Marmaris, Bodrum ve Kuşadası’nı işgal etti.'],
      q: 'İtalya’nın St. Jean de Maurienne itirazı neden reddedildi?', a: 'Anlaşmayı Çarlık Rusya imzalamadığı için geçersiz sayıldı',
      h: 'Rusya imzası yok = anlaşma yok. İtalya da güneyde dört kıyı kentini aldı.' },
    { id: '6-iknota', e: '📨', t: 'İki aşamalı hile: iki nota', p: 9,
      s: ['İzmir’in işgali Mondros’a ve devletler hukukuna **aykırıydı**. Bir **hileyle**, iki adımda yapıldı.',
          '12 Mayıs’ta İngiliz Amiral **Calthorpe** İzmir’e gelip hazırlıkları denetledi.',
          '14 Mayıs sabahı birinci **nota** verildi.',
          'Buna göre şehir değil, şehrin **savunma yerleri**, yani tabyalar İtilaf askerlerince alınacaktı.',
          'Hükümet bunu mütarekeye aykırı bulmadı.',
          'Aynı akşam ikinci nota verildi: İzmir şehri **15 Mayıs** sabahı **Yunanlılarca** işgal edilecek. Hükümet şoke oldu.'],
      x: ['Birinci nota, sabah: “**Savunma yerlerini** alacağız.”',
          'İkinci nota, akşam: “**Şehri Yunanlılar** alacak.”'],
      q: 'İzmir’in işgalinde verilen ilk notada ne bildirildi?', a: 'Şehrin değil, koruma sistemlerinin İtilaf birliklerince işgal edileceği',
      h: 'Sabah tabyalar, akşam şehir. Önce kapıyı aldılar, sonra evi verdiler.' },
    { id: '6-isgal', e: '🔥', t: '15 Mayıs 1919: İzmir işgal edildi', p: 9,
      s: ['Haber gelince halk **Bahri Baba Parkı**’nda toplandı. Burada **redd-i ilhak** kararı aldı.',
          '**15 Mayıs 1919** sabahı **Yunan** askerleri İzmir’e çıktı.',
          'İngiliz, Fransız ve ABD donanmaları bu çıkarmayı destekledi.',
          'Birçok sivil tutuklandı ya da öldürüldü. Dükkânlar yağmalandı.',
          'Türk halkı büyük **tepki** gösterdi. Her yerde **mitingler** yapıldı ve işgali kınayan telgraflar çekildi.'],
      q: 'İzmir’in işgalinden önce halk nerede toplanıp redd-i ilhak kararı aldı?', a: 'Bahri Baba Parkı',
      h: 'Bahri Baba = son itiraz. Ertesi sabah 15 Mayıs işgal.' },
    { id: '6-miting', e: '📣', t: 'Mitingler ve Havza', p: 9,
      s: ['İstanbul’da 19 Mayıs’ta Harbiye’de, **23 Mayıs**’ta **Sultanahmet**’te büyük mitingler yapıldı. On binlerce kişi katıldı.',
          'Hükümet 25 Mayıs’ta mitingleri **yasakladı**. Halk “şehitlere dua” toplantıları yaparak devam etti.',
          'Mustafa Kemal **28 Mayıs**’ta **Havza Genelgesi**’ni yayımladı. Her yerde mitinglerle işgallerin kınanmasını istedi.',
          '30 Mayıs’ta **Havza**’da da bir miting yaptırdı.',
          'Halkın öfkesinin iki sebebi vardı: işgalin **kalıcı** olması ve **katliam** korkusu. Yunanistan komşuydu ve kalmak istiyordu.'],
      q: 'Mustafa Kemal’in mitinglerle işgallerin kınanmasını istediği genelge hangisidir?', a: 'Havza Genelgesi (28 Mayıs 1919)',
      h: 'Harbiye 19, Sultanahmet 23, yasak 25, Havza Genelgesi 28, Havza mitingi 30 Mayıs.' },
    { id: '6-sura', e: '👑', t: 'Saltanat Şûrası (26 Mayıs 1919)', p: 10,
      s: ['**Saltanat Şûrası**, padişahın da katıldığı bir **danışma** toplantısıdır. Anayasada yeri yoktur. Kararları bağlayıcı değildir.',
          'Milli Mücadele’de **iki kez** toplandı: 26 Mayıs 1919’da İzmir’in işgali için, **22 Temmuz 1920**’de Sevr için.',
          'İkisinde de padişah **Vahdettin**, sadrazam **Damat Ferit**’ti. Meclis kapalıydı.',
          'Konuşulan konular: İzmir’in durumu, **Amerikan mandası**, **İngiliz himayesi** ve Ermeni sorunu.',
          'Kararlar: Bir **milli şûra** kurulsun ve hükümet **millet iradesine** dayansın. Türk hakları Paris’te iyi savunulsun.'],
      q: 'Saltanat Şûrası’nın kararları neden bağlayıcı değildir?', a: 'Anayasal bir kurum olmadığı, danışma kurulu niteliğinde olduğu için',
      h: 'Şûra = danışma. İki şûra: İzmir (1919) ve Sevr (1920). 4 gündem, 2 karar.' },
    { id: '6-tepki', e: '✊', t: 'Türk milletinin iki yoldan tepkisi', p: 10,
      s: ['Padişah ve hükümet işgalleri durduramadı. Bunun üzerine millet **iki yoldan** harekete geçti.',
          '**Siyasi** yol: Müdafaa-i Hukuk cemiyetleri kuruldu ve **kongreler** yapıldı.',
          '**Askeri** yol: Halk silahlandı ve **Kuva-yı Milliye** kuruldu.'],
      x: ['Siyasi yol: cemiyet kur, **kongre** topla.',
          'Askeri yol: silahlan, **Kuva-yı Milliye** ol.'],
      q: 'İşgallere karşı askeri alandaki tepki hangisidir?', a: 'Kuva-yı Milliye’nin oluşturulması',
      h: 'Kalemle Müdafaa-i Hukuk, silahla Kuva-yı Milliye.' },
    { id: '6-rumlar', e: '⛪', t: 'Rumların faaliyetleri', p: 11,
      s: ['Rumları örgütleyenler **din adamları** ve **Patrikhane**’ydi.',
          '**Mavri Mira Cemiyeti** emirleri doğrudan **Venizelos**’tan aldı. Rumları silahlandırdı.',
          '**Yunan Kızılhaç**’ı ilaç yardımı yapar gibi görünüp **silah ve cephane** gönderdi.',
          'Patrikhanede bir **Rum Mahkemesi** kuruldu. Rumlara Türk mahkemelerine gitmemeleri ve **vergi vermemeleri** söylendi.',
          '**Pontus Cemiyeti** Rize’den İstanbul Boğazı’na kadar bir Pontus devleti kurmak istedi.'],
      q: 'Rumları silahlandıran ve Venizelos’tan doğrudan emir alan cemiyet hangisidir?', a: 'Mavri Mira Cemiyeti',
      h: 'Mavri Mira = Venizelos’un eli. Pontus = Rize’den Boğaz’a.' },
    { id: '6-ermeniler', e: '🔔', t: 'Ermeni komiteleri', p: 12,
      s: ['Ermeni Patriği **Zaven Efendi**, Mavri Mira ile birlikte çalıştı.',
          '**Hınçak** komitesi 1887’de kuruldu. Doğu Anadolu’yu, merkezi **Erivan** olan bir Ermenistan’a katmak istedi.',
          '**Taşnak** komitesini Ruslar **Tiflis**’te kurdu. Bu bir ihtilal komitesiydi.',
          'İki komite birleşti ve **Taşnak-Sutyun** oldu. Hedefleri Hazar’dan Antalya’ya kadar bir **Birleşik Ermenistan** idi.',
          'Zaven Efendi Şubat 1919’da şöyle dedi: Büyük Ermenistan’ın başkenti **Erzurum** olacaktır.'],
      x: ['Hınçak: anlamı **çan sesi**. 1887’de kuruldu.',
          'Taşnak: anlamı **hançer**. Tiflis’te kuruldu.'],
      q: '“Hınçak” kelimesinin anlamı nedir?', a: 'Çan sesi',
      h: 'Hınçak çan çalar, Taşnak hançer saplar.' },
    { id: '6-musevi', e: '✡️', t: 'Museviler', p: 12,
      s: ['Museviler Türkiye’den **toprak istemedi**.',
          'Çünkü **Filistin**’in kendilerine verileceğine güveniyorlardı.',
          'Ticaret, din ve kültür haklarını korumak için bir cemiyet kurdular. Adı **Makabi**.'],
      q: 'Musevilerin kurduğu cemiyet hangisidir?', a: 'Makabi',
      h: 'Museviler toprak istemedi; Makabi ile haklarını korudu.' },
    { id: '6-milli1', e: '🛡️', t: 'Milli cemiyetler: Trakya', p: 13,
      s: ['İşgallere karşı Türkler de **milli cemiyetler** kurdu.',
          '**Trakya-Paşaeli Müdafaa-i Hukuk Cemiyeti** Aralık 1918’de kuruldu.',
          'Cemiyeti I. Kolordu Komutanı **Cafer Tayyar** destekledi.',
          'Cemiyet 9-13 Mayıs 1920’de **Edirne Kongresi**’ni yaptı.',
          'Temmuz 1920’de Trakya işgal edilince cemiyet dağıldı.'],
      q: 'Trakya-Paşaeli Cemiyeti’ni destekleyen komutan kimdir?', a: 'Cafer Tayyar',
      h: 'Trakya = Cafer Tayyar + Edirne Kongresi.' },
    { id: '6-milli1b', e: '🏔️', t: 'Milli cemiyetler: Kars', p: 13,
      s: ['**Kars Milli İslam Şûrası** Kasım 1918’de kuruldu. Onu 9. Ordu Komutanı **Yakup Şevki Paşa** destekledi.',
          '17 Ocak 1919’daki büyük kongrede bir hükümet kurdu: **Cenub-i Garbi Kafkas Hükümeti**.',
          '**13 Nisan 1919**’da İngilizler meclisi bastı ve hükümeti dağıttı.',
          'Önemli kişiler **Malta**’ya sürüldü. Yönetim **Ermenilere** verildi.'],
      x: ['Cenub-i Garbi = **güneybatı**. Yani Güneybatı Kafkas Hükümeti.'],
      q: 'Cenub-i Garbi Kafkas Hükümeti’ni kuran cemiyet hangisidir?', a: 'Kars Milli İslam Şûrası',
      h: 'Kars = hükümet kurdu, İngilizler dağıttı. Trakya = Cafer Tayyar + Edirne Kongresi.' },
    { id: '6-milli2', e: '🛡️', t: 'Milli cemiyetler: Doğu ve Trabzon', p: 13,
      s: ['**Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti** Aralık 1918’de **İstanbul**’da kuruldu.',
          'Amacı **altı vilayetin** Ermenilere verilmesini önlemekti.',
          '10 Mart 1919’da Erzurum’da şubesi açıldı. Cemiyeti **Kazım Karabekir** destekledi.',
          '**Trabzon Muhafaza-i Hukuk Cemiyeti** Şubat 1919’da kuruldu.',
          'Bu iki cemiyet birlikte **Erzurum Kongresi**’ni yaptı.'],
      q: 'Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti nerede kuruldu?', a: 'İstanbul',
      h: 'Doğu + Trabzon = Erzurum Kongresi. Doğu’nun destekçisi Karabekir.' },
    { id: '6-milli2b', e: '🌊', t: 'Milli cemiyetler: İzmir', p: 13,
      s: ['**İzmir Müdafaa-i Hukuk-ı Osmaniye Cemiyeti** 1918 sonunda kuruldu. Onu **Nurettin Paşa** destekledi.',
          'Cemiyet 17 Mart 1919’da bir kongre yaptı.',
          '**Redd-i ilhak** fikrini ilk yayan bu cemiyettir.',
          'Bölgedeki başka cemiyetler de bu sözü adlarına ekledi.',
          'İzmir işgal edilince cemiyet dağıldı.'],
      q: 'Redd-i ilhak ilkesini ilk benimseyip yayan cemiyet hangisidir?', a: 'İzmir Müdafaa-i Hukuk-ı Osmaniye Cemiyeti',
      h: 'Doğu + Trabzon, Erzurum Kongresi. İzmir, redd-i ilhak.' },
    { id: '6-milli3', e: '👩', t: 'Milli Kongre ve Anadolu Kadınları', p: 14,
      s: ['**Milli Kongre Cemiyeti** Kasım 1918’de İstanbul’da kuruldu. Kurucusu göz doktoru **Esat Paşa**’dır.',
          'Amacı Türk milletinin haklı sesini **dünyaya duyurmaktı**. 7 Aralık 1918’de bir bildiri yayımladı, 29 Ocak 1919’da kongre yaptı.',
          '**Anadolu Kadınları Müdafaa-i Vatan Cemiyeti** Aralık 1919’da **Sivas**’ta kuruldu.',
          'Kurucusu Sivas Valisi Reşit Paşa’nın eşi **Melek Reşit Hanım**’dır.',
          'Cemiyet Mustafa Kemal ile telgrafla haberleşti ve milli orduya **para desteği** verdi.'],
      q: 'Anadolu Kadınları Müdafaa-i Vatan Cemiyeti nerede kuruldu?', a: 'Sivas',
      h: 'Kadınlar = Sivas, Melek Reşit Hanım. Milli Kongre = göz hekimi Esat Paşa.' },
    { id: '6-zararli1', e: '⚠️', t: 'Zararlı cemiyetler: Eterya ve Pontus', p: 14,
      s: ['**Etniki Eterya**, yani Milli Cemiyet, 1814’te **Odesa**’da kuruldu. Onu Çarlık Rusya destekledi.',
          'Eterya’nın hedefi üç adımdı. Önce Mora bağımsız olacak, sonra Yunan yarımadası alınacaktı.',
          'En sonunda iki kıtada, beş denize açılan **büyük bir Yunanistan** kurulacaktı.',
          'Eterya 1904’te **Pontus Cemiyeti**’nin kurulmasını sağladı.',
          'Pontus Cemiyeti Karadeniz kıyısında bir **Pontus devleti** kurmak istedi. 4 Mart 1919’dan itibaren bir gazete çıkardı.'],
      x: ['Etniki Eterya: anlamı **milli cemiyet**. 1814, Odesa.'],
      q: 'Etniki Eterya Cemiyeti nerede kuruldu?', a: 'Odesa',
      h: 'Eterya anne (1814), Pontus kızı (1904), Mavri Mira kara baht (1918).' },
    { id: '6-zararli1b', e: '🖤', t: 'Zararlı cemiyetler: Mavri Mira', p: 14,
      s: ['**Mavri Mira** Aralık 1918’de Rum kilisesi çevresinde kuruldu.',
          'Başkanı Rum **patrik vekiliydi**.',
          'Hedefi, **İnebolu-Muğla** çizgisinin batısını Yunanistan’a katmaktı.'],
      x: ['Mavri Mira: anlamı **kara baht**, yani kara talih.'],
      q: '“Kara baht” anlamına gelen cemiyet hangisidir?', a: 'Mavri Mira',
      h: 'Eterya anne (1814), Pontus kızı (1904), Mavri Mira kara baht (1918).' },
    { id: '6-zararli2', e: '🇺🇸', t: 'Zararlı cemiyetler: Wilson Prensipleri', p: 15,
      s: ['**Wilson Prensipleri Cemiyeti** 4 Aralık 1918’de **Vakit** gazetesinin binasında kuruldu.',
          'Kurucuları arasında **Halide Edip**, Bekir Sami, Kara Vasıf ve Yunus Nadi vardı.',
          'Amaçları Türkiye’nin **Amerikan mandası** altına girmesiydi.',
          'Erzurum ve Sivas Kongrelerine mektup yazıp manda kararı istediler. **Olumlu cevap alamadılar**.'],
      x: ['Wilson Prensipleri: **Amerikan** mandası.',
          'İngiliz Muhipleri: **İngiliz** himayesi.'],
      q: 'Amerikan mandasını savunan cemiyet hangisidir?', a: 'Wilson Prensipleri Cemiyeti',
      h: 'Wilson = Amerika. Muhip = seven. Teali = yükselme.' },
    { id: '6-zararli2b', e: '🚫', t: 'Zararlı cemiyetler: Teali ve Muhipler', p: 15,
      s: ['**İslam Teali Cemiyeti** Şubat 1919’da bir grup **medreseli** tarafından kuruldu. Teali, yükselme demektir.',
          'Onlara göre kurtuluş, **dine bağlı** kalmaktaydı.',
          '**Kürt Teali Cemiyeti** Mayıs 1919’da İstanbul’da kuruldu. Güneydoğuda bir Kürt devleti istedi.',
          '**İngiliz Muhipleri Cemiyeti** 20 Mayıs 1919’da kuruldu. Muhip, seven demektir.',
          'Bu cemiyet İngilizleri “soylu millet” olarak görüyordu. **Hürriyet ve İtilaf** partisiyle bağlantılıydı.'],
      x: ['Muhip = **seven**. İngiliz Muhipleri = İngilizleri **sevenler**.'],
      q: 'İngiliz himayesini isteyen cemiyet hangisidir?', a: 'İngiliz Muhipleri Cemiyeti',
      h: 'Muhip = seven. Teali = yükselme.' },
    { id: '6-hurriyet', e: '🎭', t: 'Hürriyet ve İtilaf ve Nutuk’taki karar', p: 16,
      s: ['**Hürriyet ve İtilaf Fırkası** 1911’de İttihat ve Terakki’ye karşı kurulmuş bir **muhalefet** partisiydi.',
          'Mütarekeden sonra İstanbul’a döndüler. Muhalefeti **düşmanla işbirliğine** kadar götürdüler.',
          'Milli Mücadele’yi bir **İttihatçı** hareket sandılar.',
          'Atatürk Nutuk’ta üç kurtuluş fikrini anlatır: **İngiliz himayesi**, **Amerikan mandası** ve yerel kurtuluş çareleri.',
          'Ama kendi kararı başkaydı: Milli egemenliğe dayanan, **tam bağımsız yeni bir Türk Devleti** kurmak.'],
      q: 'Atatürk’ün Nutuk’ta açıkladığı kendi kararı nedir?', a: 'Milli egemenliğe dayanan, kayıtsız şartsız bağımsız yeni bir Türk Devleti kurmak',
      h: 'Üç yanlış çare (İngiliz, Amerikan, yerel) + bir doğru: tam bağımsız yeni Türk Devleti.' },
  ],
  timeline: [
    [1918.92, '4 Aralık 1918', 'Wilson Prensipleri Cemiyeti kuruldu'],
    [1919.05, '18 Ocak 1919', 'Paris Barış Konferansı başladı'],
    [1919.08, '30 Ocak 1919', 'Altı bölgenin Osmanlı’dan ayrılması kararı'],
    [1919.17, '3 Mart 1919', 'Damat Ferit sadrazam oldu'],
    [1919.31, '24 Nisan 1919', 'İtalya konferanstan çekildi'],
    [1919.35, '7 Mayıs 1919', 'İzmir’in Yunanlılarca işgaline karar verildi'],
    [1919.37, '15 Mayıs 1919', 'İzmir işgal edildi'],
    [1919.4, '26 Mayıs 1919', 'Saltanat Şûrası toplandı'],
    [1919.41, '28 Mayıs 1919', 'Havza Genelgesi'],
    [1919.49, '28 Haziran 1919', 'Versailles Antlaşması (Almanya)'],
    [1919.69, '10 Eylül 1919', 'Saint Germain Antlaşması (Avusturya)'],
    [1919.91, '27 Kasım 1919', 'Neuilly Antlaşması (Bulgaristan)'],
    [1920.05, '21 Ocak 1920', 'Paris Barış Konferansı sona erdi'],
    [1920.43, '4 Haziran 1920', 'Trianon Antlaşması (Macaristan)'],
  ],
  pairs: [
    ['Versailles', 'Almanya'], ['Saint Germain', 'Avusturya'], ['Neuilly', 'Bulgaristan'], ['Trianon', 'Macaristan'],
    ['Mavri Mira', 'Kara baht'], ['Hınçak', 'Çan sesi'], ['Taşnak', 'Hançer'], ['Makabi', 'Museviler'],
    ['Melek Reşit Hanım', 'Anadolu Kadınları Müdafaa-i Vatan'], ['Esat Paşa', 'Milli Kongre'],
    ['Cafer Tayyar', 'Trakya-Paşaeli'], ['Yakup Şevki Paşa', 'Kars Milli İslam Şûrası'],
  ],
};

export const rows = `
4|4|Paris|Paris Barış Konferansı hangi tarihte başladı?|18 Ocak 1919|30 Ekim 1918|15 Mayıs 1919|28 Haziran 1919|Konferans 18 Ocak 1919’da başladı.
4|8|Paris|Paris Barış Konferansı hangi tarihte tamamlandı?|21 Ocak 1920|18 Ocak 1919|10 Ağustos 1920|24 Temmuz 1923|Bir yıllık faaliyetten sonra 21 Ocak 1920’de bitti.
4|4|Paris|Paris Barış Konferansı’na kaç devletten temsilci katıldı?|32|5|14|52|Konferansa 32 devletten temsilci katıldı.
4|4|Paris|Paris Barış Konferansı için hangisi doğrudur?|Yenilen devletler müzakereye çağrılmadı|Yenilen devletler eşit söz hakkıyla katıldı|Osmanlı Devleti en baştan konsey üyesiydi|Konferans Mondros’tan hemen bir gün sonra açıldı|Mağluplar sadece antlaşmayı imzalamaya çağrıldı.
4|4|Paris|Konferansın başlangıcı için 18 Ocak’ın seçilmesinin sebebi nedir?|Alman İmparatorluğu’nun kuruluş yıldönümüne rövanş olarak denk getirilmesi|Wilson’un doğum günü olması|Mondros’un imzalandığı gün olması|Rusya’da devrimin yıldönümü olması|18 Ocak 1871 Alman İmparatorluğu’nun kuruluş günüdür.
4|4|Paris|Konferansın Mondros’tan uzun süre sonra açılmasının başlıca sebebi nedir?|İtilaf devletlerinin kendi aralarında uzlaşma çabaları ve hazırlıkların uzaması|Osmanlı’nın konferansı reddetmesi|ABD’nin savaşa yeni girmesi|Paris’te salgın çıkması|Yöntem konusunda uzlaşma çabaları süreci uzattı.
4|4|Konsey|Paris Konferansı’nda en önemli konularda söz sahibi olan beş devlet hangi seçenekte doğru verilmiştir?|ABD, İngiltere, Fransa, İtalya, Japonya|ABD, İngiltere, Fransa, Rusya, Japonya|İngiltere, Fransa, Almanya, İtalya, Japonya|ABD, İngiltere, Fransa, İtalya, Yunanistan|Beş büyük: ABD, İngiltere, Fransa, İtalya, Japonya.
4|4|Konsey|Beş devletin başkan veya başbakanları ile dışişleri başkanlarından oluşan kurul hangisidir?|Onlar Konseyi|Beşler Konseyi|Dörtler Konseyi|Üçler Konseyi|5 başkan + 5 dışişleri = Onlar Konseyi.
4|4|Konsey|Sadece beş devletin başkan veya başbakanlarından oluşan kurul hangisidir?|Beşler Konseyi|Onlar Konseyi|Dörtler Konseyi|Üçler Konseyi|Dışişleri başkanları olmadan beş lider: Beşler Konseyi.
4|4|Konsey|Dörtler Konseyi hangi devletin ayrılmasıyla oluştu?|Japonya|İtalya|ABD|Fransa|Avrupa sorunlarına karışmak istemeyen Japonya ayrıldı.
4|4|Konsey|Üçler Konseyi hangi devletin çekilmesiyle oluştu?|İtalya|Japonya|İngiltere|ABD|İtalyanlar çekilince ABD, İngiltere ve Fransa kaldı.
4|4|Konsey|Üçler Konseyi’ni oluşturan devletler hangileridir?|ABD, İngiltere, Fransa|İngiltere, Fransa, İtalya|ABD, İngiltere, Japonya|Fransa, İtalya, Japonya|Üçler: ABD, İngiltere ve Fransa.
4|4|Konsey|İtalya’nın neden yeterince dikkate alınmadığı belirtilir?|Savaşta müttefiklerine beklenen yardımı sağlayamadığı için|Savaşa hiç katılmadığı için|Konferansa geç geldiği için|Osmanlı’yı desteklediği için|İtalya müttefiklerine beklenen yardımı sağlayamamıştı.
4|5|Manda|Paris Konferansı’nın gündemindeki üç önemli mesele hangi seçenekte verilmiştir?|Orta Avrupa Barışı, Manda Meselesi, Türkiye Barışı|Boğazlar, Kapitülasyonlar, Musul|Silahsızlanma, Ticaret, Sömürgeler|Rusya Barışı, Balkanlar, Kafkasya|Üç mesele: Orta Avrupa Barışı, Manda, Türkiye Barışı.
4|5|Manda|Konferansta Osmanlı Devleti’ni en yakından ilgilendiren konu hangisidir?|Manda meselesi|Orta Avrupa Barışı|Silahsızlanma|Alman sömürgeleri|Osmanlı’yı en çok manda meselesi ilgilendiriyordu.
4|5|Manda|Manda yönetimi konusunda en kararlı olan devlet adamı kimdir?|ABD Başkanı Wilson|Lloyd George|Clemenceau|Venizelos|Wilson Milletler Cemiyeti ve manda konusunda kararlıydı.
4|5|Manda|Yenilen devletlerden ayrılacak ülkeler hangi örgüte bağlı manda rejimine konulacaktı?|Milletler Cemiyeti|Birleşmiş Milletler|NATO|Avrupa Konseyi|Kurulması planlanan Milletler Cemiyeti’ne bağlı olacaklardı.
4|5|Manda|30 Ocak 1919 görüşmelerinde Türk İmparatorluğu’ndan tamamen ayrılması kararlaştırılan bölgeler arasında hangisi yoktur?|Trakya|Suriye|Irak|Filistin|Liste: Ermenistan, Suriye, Irak, Kürdistan, Filistin, Arabistan.
4|5|Venizelos|Venizelos isteklerini hangi tarihlerde bildirdi?|3-4 Şubat 1919|18 Ocak 1919|7 Mayıs 1919|17 Haziran 1919|Venizelos 3-4 Şubat 1919’da taleplerini bildirdi.
4|5|Venizelos|Venizelos’un istekleri arasında hangisi yoktur?|Antalya|Bütün Trakya|Kıbrıs|Bozcaada|Antalya İtalya’ya bırakılmak istenen bölgeydi.
4|5|Venizelos|İtalya, Venizelos’un istediği toprakların kendisine hangi antlaşmalarla vaat edildiğini ileri sürdü?|Londra ve Saint-Jean-de-Maurienne|Sykes-Picot ve Londra|Mondros ve Sevr|Versailles ve Trianon|İtalya, Londra ve Saint-Jean-de-Maurienne gizli antlaşmalarına dayandı.
4|5|Venizelos|İngilizler Venizelos’un istekleri karşısında İtalya’yı hangi bölgeyle sınırlandırdı?|Antalya|İzmir|Trakya|Kıbrıs|İngilizler İtalyanları daha çok Antalya bölgesinde sınırlandırdı.
4|5|İzmir kararı|İtalya konferanslardan hangi tarihte bir süre çekildi?|24 Nisan 1919|18 Ocak 1919|15 Mayıs 1919|28 Haziran 1919|İtalya 24 Nisan’da çekildi.
4|5|İzmir kararı|İzmir’in Yunanistan’a verilmesini Üçler Konseyi’nde öneren kimdir?|Lloyd George|Lord Curzon|Wilson|Calthorpe|Lloyd George 5 Mayıs 1919’da bunu önerdi.
4|5|İzmir kararı|Yunanistan’ı desteklemeyen İngiliz kabine üyesi kimdir?|Lord Curzon|Lloyd George|Calthorpe|Townshend|Lloyd George, Lord Curzon’un aksine Yunanistan’ı destekledi.
4|5|İzmir kararı|Yunanistan’ın İzmir’i işgaline hangi tarihte karar verildi?|7 Mayıs 1919|5 Mayıs 1919|15 Mayıs 1919|30 Ekim 1918|7 Mayıs 1919’da karar verildi.
4|5|İzmir kararı|İngilizlerin Batı Anadolu için Yunanistan’ı seçmesi neyi gösterir?|Zayıf ve kendine muhtaç bir devleti tercih eden İngiliz diplomasisinin başarısını|İtalya ile ittifak kurduklarını|Fransa’nın konferansa hâkim olduğunu|ABD’nin Yunanistan’ı yönettiğini|Güçlü İtalya yerine zayıf Yunanistan yeğlendi.
4|5|Talepler|Ermeni delegeler istedikleri bölgelerin kaç yıl büyük devletlerin ortak himayesinde kalmasını istedi?|20 yıl|5 yıl|50 yıl|100 yıl|20 yıl süreyle ortak himaye istediler.
4|5|Talepler|Konferans üyeleri Ermenilerin istekleri için hangi öneriyi yaptı?|Ermenistan’ın bir manda altında bulunmasını|Ermenistan’ın hemen bağımsız olmasını|Bütün isteklerin kabulünü|İsteklerin Osmanlı’ya sorulmasını|İstekler aşırı bulundu, manda önerildi.
4|6|Talepler|Trabzon, Amasya, Sinop gibi illeri Pontus bölgesi olarak tanımlayan kimdir?|Trabzon Metropoliti Hrisantos|Patrik Zaven Efendi|Venizelos|Kokalidis|Hrisantos bu illerin Rum memleketi olmasını istedi.
4|6|Ferit|Osmanlı heyetinin Paris’te dinlenmesi kimin girişimiyle sağlandı?|Şehzade Abdülmecid Efendi|Vahdettin|Mustafa Kemal|Rauf Bey|Şehzade Abdülmecid Efendi’nin girişimleri etkili oldu.
4|6|Ferit|Paris’e giden Osmanlı heyetinin başkanı kimdir?|Damat Ferit Paşa|Tevfik Paşa|Ali Kemal|Rıza Tevfik|Heyete sadrazam Damat Ferit başkanlık etti.
4|6|Ferit|Osmanlı heyetinde olup Paris’e gitmeyen kimdir?|Tevfik Paşa|Damat Ferit Paşa|Ali Kemal|Rıza Tevfik|Tevfik Paşa dışındaki delegeler Paris’e gitti.
4|6|Ferit|Damat Ferit Paşa Paris’te hangi bölgenin Osmanlı sınırları içinde özerk vilayet olarak kalmasını savundu?|Hicaz|Doğu Anadolu|Trakya|İzmir|Kutsal şehirlerin bulunduğu Hicaz’ın kalmasını savundu.
4|6|Ferit|Damat Ferit’in Paris’teki tutumu hangi hareketle çelişiyordu?|Mustafa Kemal liderliğindeki Anadolu hareketi|Hürriyet ve İtilaf Fırkası|Wilson Prensipleri Cemiyeti|İngiliz Muhipleri Cemiyeti|Türk milliyetçiliğine dayanan Anadolu hareketiyle tam çelişkideydi.
4|6|Versay|Paris’te imzalanan ilk barış antlaşması hangisidir?|Versailles|Saint Germain|Neuilly|Trianon|İlk antlaşma Almanya ile Versailles’dır.
4|6|Versay|Versailles Antlaşması hangi tarihte imzalandı?|28 Haziran 1919|10 Eylül 1919|27 Kasım 1919|4 Haziran 1920|Versailles 28 Haziran 1919’da imzalandı.
4|6|Versay|Versailles Antlaşması kaç maddeden oluşur?|440|381|296|364|Versailles 440 maddelik bir antlaşmadır.
4|7|Versay|Versailles Antlaşması ile Alman ordusu kaç kişiyle sınırlandı?|100 bin|30 bin|25 bin|35 bin|Almanya 100 bin kişilik orduyla yetinecekti.
4|7|Versay|Versailles Antlaşması’na göre Almanya’nın hangi ülkeyle birleşmesi yasaklandı?|Avusturya|Macaristan|Bulgaristan|Polonya|Almanya’nın Avusturya ile birleşmesi yasaklandı.
4|6|Versay|Versailles ile Almanya’nın sömürgeleri ne oldu?|Galip devletlerin mandası altına girdi|Almanya’da kaldı|Bağımsız oldu|Osmanlı’ya verildi|Sömürgeler İngiltere, Fransa, Japonya mandasına girdi.
4|7|Antlaşmalar|Avusturya ile imzalanan antlaşma hangisidir?|Saint Germain|Versailles|Neuilly|Trianon|Avusturya ile Saint Germain imzalandı.
4|7|Antlaşmalar|Saint Germain Antlaşması ile Avusturya ordusu kaç kişiye indirildi?|30 bin|100 bin|25 bin|35 bin|Avusturya ordusu 30 bin kişiye indi.
4|7|Antlaşmalar|Saint Germain ile Avusturya’nın nüfusu kaç milyona geriledi?|7 milyon|22 milyon|50 milyon|84 milyon|Nüfus 50 milyondan 7 milyona düştü.
4|7|Antlaşmalar|Bulgaristan ile imzalanan antlaşma hangisidir?|Neuilly|Trianon|Saint Germain|Versailles|Bulgaristan ile Neuilly imzalandı.
4|7|Antlaşmalar|Neuilly Antlaşması hangi tarihte imzalandı?|27 Kasım 1919|10 Eylül 1919|28 Haziran 1919|4 Haziran 1920|Neuilly 27 Kasım 1919’da imzalandı.
4|7|Antlaşmalar|Neuilly Antlaşması’nın Bulgaristan için en önemli sonucu hangisidir?|Ege ile bağının kalmaması|Avusturya ile birleşmesi|Ordusunun 100 bine çıkması|Romanya’dan toprak alması|Batı Trakya Yunanistan’a geçince Ege bağı koptu.
4|7|Antlaşmalar|Neuilly ile Bulgar ordusu kaç kişiye indirildi?|25 bin|30 bin|35 bin|100 bin|Bulgar ordusu 25 bine indi.
4|7|Antlaşmalar|Macaristan ile imzalanan antlaşma hangisidir?|Trianon|Neuilly|Saint Germain|Sevr|Macaristan ile Trianon imzalandı.
4|7|Antlaşmalar|Trianon Antlaşması neden geç kalmıştır?|Mütarekeden sonra Macaristan’da çıkan ayaklanma nedeniyle|Macaristan savaşa devam ettiği için|ABD itiraz ettiği için|Konferans dağıldığı için|Ülkedeki ayaklanma antlaşmayı geciktirdi.
4|7|Antlaşmalar|Trianon Antlaşması ile Macar ordusu kaç kişiye indirildi?|35 bin|25 bin|30 bin|100 bin|Macar ordusu 35 bine indi.
4|7|Antlaşmalar|Paris antlaşmalarının hepsinde ortak olan hüküm hangisidir?|Mecburi askerliğin kaldırılması|Ordunun 100 bine çıkarılması|Almanya ile birleşme izni|Tazminattan muaf tutulma|Hepsinde mecburi askerlik kaldırıldı.
4|8|Trianon|Macarların Trianon travması tarihte hangi yenilgiyle karşılaştırılır?|1526 Mohaç Savaşı|1683 Viyana Kuşatması|1071 Malazgirt|1878 Berlin|Trianon travması Mohaç’la karşılaştırılabilir.
4|8|Trianon|Paris Konferansı kararlarını hiç uygulatmayan ve bağımsızlığını millet-ordu gücüyle alan ülke hangisidir?|Mustafa Kemal liderliğindeki Türkiye|Almanya|Bulgaristan|Macaristan|Bunu yalnızca Türkiye başarabildi.
4|8|Trianon|Paris antlaşmalarının ağır şartları neye sebep olacaktır?|Yeni bir dünya savaşına|Kalıcı barışa|Milletler Cemiyeti’nin güçlenmesine|Osmanlı’nın yeniden büyümesine|Ağır şartlar II. Dünya Savaşı’na zemin hazırladı.
4|8|İzmir|Ahmet Tevfik Paşa’nın istifasından sonra kim sadrazam oldu?|Damat Ferit Paşa|Ali Rıza Paşa|Ahmet İzzet Paşa|Salih Paşa|3 Mart 1919’da Damat Ferit sadrazam oldu.
4|8|İzmir|St. Jean de Maurienne Anlaşması’na göre İzmir kime bırakılmıştı?|İtalya|Yunanistan|İngiltere|Fransa|İzmir ve çevresi İtalyanlara bırakılmıştı.
4|8|İzmir|İzmir’in Yunanlılarca işgal edileceğini 23 Ocak 1919’da yazan gazete hangisidir?|Anadolu|Vakit|Pontus|İrade-i Milliye|Anadolu gazetesi bu haberi yazdı.
4|8|İzmir|İzmir’deki işgal söylentilerini İstanbul’a soran kimdir?|17. Kolordu Komutanı Nurettin Paşa|Ali Nadir Paşa|Kambur İzzet Bey|Cafer Tayyar|Nurettin Paşa durumu İstanbul’a bildirdi.
4|8|İzmir|İstanbul hükümeti İzmir’deki işgal söylentilerine nasıl cevap verdi?|Söylentilerin asılsız olduğunu, Türkleri bölgeden çıkarmak için uydurulduğunu söyledi|İşgali onayladı|Askerin savaşmasını emretti|Halkı göçe çağırdı|Cevap: söylentilerin esası yoktur.
4|8|İzmir|Nurettin Paşa’nın yerine 17. Kolordu Komutanlığına kim atandı?|Ali Nadir Paşa|Kambur İzzet Bey|Kazım Karabekir|Yakup Şevki Paşa|Ali Nadir Paşa atandı; valiliğe Kambur İzzet geldi.
4|9|İzmir|İtalya’nın St. Jean de Maurienne’e dayanan itirazı hangi gerekçeyle reddedildi?|Anlaşmayı Çarlık Rusya imzalamadığı için|Anlaşma gizli olduğu için|ABD imzalamadığı için|Anlaşmanın süresi dolduğu için|Bir müttefik (Çarlık Rusya) imzalamamıştı.
4|9|İzmir|İtalya’nın işgal ettiği yerler arasında hangisi yoktur?|İzmir|Fethiye|Marmaris|Bodrum|İtalya Fethiye, Marmaris, Bodrum ve Kuşadası’nı işgal etti.
4|9|İki nota|İzmir’in işgali için İzmir’e gelip hazırlıkları denetleyen İngiliz yetkili kimdir?|Amiral Calthorpe|Lloyd George|General Townshend|Lord Curzon|Calthorpe 12 Mayıs’ta İzmir’e geldi.
4|9|İki nota|14 Mayıs sabahı verilen ilk notada ne bildirildi?|Şehrin değil, koruma sistemlerinin İtilaf birliklerince işgal edileceği|Şehrin Yunanlılarca işgal edileceği|Osmanlı ordusunun terhis edileceği|Mebuslar Meclisi’nin kapatılacağı|İlk notada sadece koruma sistemleri söz konusuydu.
4|9|İki nota|14 Mayıs akşamı verilen ikinci notada ne bildirildi?|İzmir şehrinin 15 Mayıs sabahından itibaren Yunanlılarca işgal edileceği|Tabyaların İngilizlerce alınacağı|Saltanat Şûrası’nın toplanacağı|İtalyanların Antalya’ya çıkacağı|İkinci nota hükümette şok etkisi yarattı.
4|9|İki nota|İzmir’in işgali için hangisi doğrudur?|Mondros’a ve devletler hukukuna aykırı, hileli iki aşamalı bir planla yapıldı|Mondros’un 7. maddesine tamamen uygundu|Osmanlı hükümetinin isteğiyle yapıldı|İtalyan askerleriyle yapıldı|İşgal hileli ve aldatmacalı bir planla gerçekleşti.
4|9|İşgal|İzmir’in işgalinden önce halkın toplanıp redd-i ilhak kararı aldığı yer neresidir?|Bahri Baba Parkı|Sultanahmet Meydanı|Harbiye|Mantika Palas|Halk Bahri Baba Parkı’nda toplandı.
4|9|İşgal|İzmir’e Yunan kuvvetleri hangi tarihte çıkarıldı?|15 Mayıs 1919|7 Mayıs 1919|19 Mayıs 1919|9 Eylül 1922|15 Mayıs 1919 sabahı işgal edildi.
4|9|Miting|İzmir’in işgalinden sonra İstanbul’da yapılan mitingler hangileridir?|Harbiye ve Sultanahmet|Havza ve Amasya|Erzurum ve Sivas|Bahri Baba ve Kordon|19 Mayıs Harbiye, 23 Mayıs Sultanahmet mitingleri yapıldı.
4|9|Miting|Hükümet mitingleri hangi tarihte yasakladı?|25 Mayıs 1919|19 Mayıs 1919|30 Mayıs 1919|15 Mayıs 1919|Hükümet 25 Mayıs’ta mitingleri yasakladı.
4|9|Miting|Mustafa Kemal’in işgallerin mitinglerle kınanmasını istediği genelge hangisidir?|Havza Genelgesi|Amasya Genelgesi|Erzurum Genelgesi|Sivas Genelgesi|28 Mayıs 1919 Havza Genelgesi.
4|9|Miting|Havza mitingi hangi tarihte yapıldı?|30 Mayıs 1919|19 Mayıs 1919|23 Mayıs 1919|28 Mayıs 1919|Mustafa Kemal 30 Mayıs’ta Havza mitingini düzenletti.
4|9|Miting|Türk halkının İzmir’in işgaline büyük tepki göstermesinin sebeplerinden biri hangisidir?|Yunanistan’ın komşu olup kalıcı olmak istemesi|Yunanistan’ın uzak bir ülke olması|İşgalin geçici olacağının bilinmesi|İtalya’nın şehri koruması|Diğerleri çekilip giderdi ama Yunanistan kalıcı olmak isterdi.
4|10|Şûra|Saltanat Şûrası nedir?|Önemli konularda padişahın da katıldığı danışma toplantısı|Anayasal bir yasama meclisi|Askeri bir mahkeme|Bir milli cemiyet|Bilgi ve ehliyet sahiplerinin görüşüne başvurulan toplantıdır.
4|10|Şûra|Milli Mücadele yıllarında ilk Saltanat Şûrası hangi tarihte toplandı?|26 Mayıs 1919|22 Temmuz 1920|15 Mayıs 1919|18 Ocak 1919|İlki İzmir’in işgali üzerine 26 Mayıs 1919’da toplandı.
4|10|Şûra|İkinci Saltanat Şûrası hangi konuyla ilgili toplandı?|Sevr Antlaşması süreci|İzmir’in işgali|Mondros Mütarekesi|Paris Konferansı’nın açılışı|22 Temmuz 1920 şûrası Sevr ile ilgiliydi.
4|10|Şûra|Saltanat Şûrası’nın kararları neden bağlayıcı değildir?|Anayasal bir kurum olmadığı için|Padişah katılmadığı için|Gizli yapıldığı için|Yabancılar katıldığı için|Anayasal olmadığından bağlayıcı karar alamazdı.
4|10|Şûra|İlk Saltanat Şûrası’nın gündeminde hangisi yoktur?|Hilafetin kaldırılması|Amerikan mandası|İngiliz himayesi|Ermeni sorunu|Gündem: İzmir, Amerikan mandası, İngiliz himayesi, Ermeni sorunu.
4|10|Şûra|Saltanat Şûrası’nda alınan kararlardan biri hangisidir?|Bir milli şûra kurulmalı, hükümet millet iradesine dayanmalıdır|Ordu hemen terhis edilmelidir|Amerikan mandası kabul edilmelidir|Mustafa Kemal geri çağrılmalıdır|İki karar: milli şûra ve Paris’te hakların savunulması.
4|10|Şûra|Saltanat Şûrası nerede toplandı?|Yıldız Sarayı|Dolmabahçe Sarayı|Topkapı Sarayı|Babıali|Toplantı Yıldız Sarayı’nda saat 15.00’te açıldı.
4|10|Tepki|Türk milletinin işgallere karşı siyasi alandaki tepkisi hangisidir?|Müdafaa-i Hukuk hareketi ve kongreler|Kuva-yı Milliye|Saltanat Şûrası|Mebuslar Meclisi|Siyasi alanda Müdafaa-i Hukuk ve kongreler vardı.
4|10|Tepki|Türk milletinin işgallere karşı askeri alandaki tepkisi hangisidir?|Kuva-yı Milliye’nin oluşturulması|Müdafaa-i Hukuk cemiyetleri|Saltanat Şûrası|Paris’e heyet gönderilmesi|Askeri alanda Kuva-yı Milliye oluşturuldu.
4|11|Rumlar|Venizelos’tan doğrudan direktif alıp Rumları silahlandıran cemiyet hangisidir?|Mavri Mira|Makabi|Hınçak|Milli Kongre|Mavri Mira Venizelos’tan direktif alıyordu.
4|11|Rumlar|İlaç yardımı maskesi altında silah ve cephane gönderen kuruluş hangisidir?|Yunan Kızılhaç’ı|Patrikhane|Pontus Cemiyeti|Makabi|Yunan Kızılhaç’ı silah ve cephane gönderiyordu.
4|11|Rumlar|Venizelos’un temsilcilerinin Patrikhanede kurdukları Rum Mahkemesi’nin kararları arasında hangisi yoktur?|Rumların Türk ordusuna katılması|Rumların Türk mahkemelerine gitmemesi|Türklere vergi verilmemesi|Cezaevlerindeki Rumların serbest bırakılması|Rumların Türk ordusuna katılması kararlar arasında yoktur.
4|11|Rumlar|Pontus Cemiyeti’nin amacı nedir?|Rize’den İstanbul Boğazı’na kadar bir Pontus devleti kurmak|İzmir’i Yunanistan’a katmak|Trakya’yı savunmak|Filistin’i almak|Kuzey Anadolu’da Pontus devleti kurmak istiyordu.
4|11|Rumlar|Beyoğlu’ndaki Yunan Kulübünde demeç veren Yunan amirali kimdir?|Kokalidis|Hrisantos|Venizelos|Calthorpe|18 Kasım 1918’de Amiral Kokalidis demeç verdi.
4|12|Ermeniler|Hınçak cemiyetinin adının anlamı nedir?|Çan sesi|Hançer|Kara baht|Milli cemiyet|Hınçak “çan sesi” demektir.
4|12|Ermeniler|Taşnak cemiyetinin adının anlamı nedir?|Hançer|Çan sesi|Kara baht|Soylu millet|Taşnak “hançer” demektir.
4|12|Ermeniler|Hınçak cemiyeti hangi yıl kuruldu?|1887|1814|1904|1911|Hınçak 1887’de kuruldu.
4|12|Ermeniler|Taşnak komitesini kim, nerede kurdu?|Ruslar, Tiflis’te|İngilizler, Londra’da|Fransızlar, Paris’te|Ermeniler, Erivan’da|Ruslar Tiflis’te Taşnak komitesini kurdu.
4|12|Ermeniler|Hınçak ve Taşnak’ın birleşmesiyle oluşan yapı hangisidir?|Taşnak-Sutyun|Mavri Mira|Etniki Eterya|Makabi|İkisi Taşnak-Sutyun adıyla birleşti.
4|12|Ermeniler|“Büyük Ermenistan’ın başkenti Erzurum olacaktır.” diyen kimdir?|Patrik Zaven Efendi|Hrisantos|Venizelos|Kokalidis|Zaven Efendi Şubat 1919’da bu beyanatı verdi.
4|12|Musevi|Musevilerin Türkiye’den toprak istememelerinin sebebi nedir?|Filistin’in kendilerine verileceğine güvenmeleri|Osmanlı’yı desteklemeleri|Sayılarının az olması|Avrupa’ya göç etmeleri|Filistin’e güvendikleri için toprak istemediler.
4|12|Musevi|Musevilerin imtiyazlarını korumak için kurdukları cemiyet hangisidir?|Makabi|Hınçak|Mavri Mira|Pontus|Musevilerin cemiyeti Makabi’dir.
4|13|Milli cemiyet|Trakya-Paşaeli Müdafaa-i Hukuk Cemiyeti’ni destekleyen komutan kimdir?|Cafer Tayyar Bey|Kazım Karabekir|Nurettin Paşa|Yakup Şevki Paşa|I. Kolordu Komutanı Cafer Tayyar destekledi.
4|13|Milli cemiyet|Trakya-Paşaeli Cemiyeti’nin topladığı kongre hangisidir?|Edirne Kongresi|Erzurum Kongresi|Sivas Kongresi|Balıkesir Kongresi|9-13 Mayıs 1920’de Edirne Kongresi toplandı.
4|13|Milli cemiyet|Kars Milli İslam Şûrası’nı destekleyen komutan kimdir?|Yakup Şevki Paşa|Cafer Tayyar Bey|Kazım Karabekir|Ali Fuat Paşa|9. Ordu Komutanı Yakup Şevki Paşa destekledi.
4|13|Milli cemiyet|Kars’ta kurulan geçici milli hükümetin adı nedir?|Cenub-i Garbi Kafkas Hükümeti|Pontus Hükümeti|Heyet-i Temsiliye|Milli Kongre|17 Ocak 1919 kongresinde bu hükümet kurulmasına karar verildi.
4|13|Milli cemiyet|Cenub-i Garbi Kafkas Hükümeti’nin sonu nasıl oldu?|İngilizler meclisi basıp hükümeti dağıttı|Kendiliğinden feshedildi|TBMM’ye katıldı|Ruslar tarafından tanındı|13 Nisan 1919’da İngilizler baskınla dağıttı.
4|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti nerede kuruldu?|İstanbul|Erzurum|Trabzon|Kars|Aralık 1918’de İstanbul’da kuruldu.
4|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti’nin amacı nedir?|Altı vilayetin işgalini ve Ermenilere bırakılmasını önlemek|Trakya’yı savunmak|Amerikan mandasını sağlamak|İzmir’i korumak|Altı vilayetin Ermenilere verilmesini önlemek istedi.
4|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti’ni destekleyen komutan kimdir?|Kazım Karabekir Paşa|Cafer Tayyar Bey|Nurettin Paşa|Ali Nadir Paşa|15. Kolordu Komutanı Kazım Karabekir destekledi.
4|14|Milli cemiyet|Erzurum Kongresi’ni hangi iki cemiyet birlikte yaptı?|Doğu Vilayetleri Müdafaa-i Hukuk ve Trabzon Muhafaza-i Hukuk|Trakya-Paşaeli ve Milli Kongre|İzmir Müdafaa-i Hukuk ve Kars İslam Şûrası|Wilson Prensipleri ve İslam Teali|Erzurum’daki cemiyet ile Trabzon cemiyeti birlikte yaptı.
4|14|Milli cemiyet|Redd-i ilhak ilkesini yayan cemiyet hangisidir?|İzmir Müdafaa-i Hukuk-ı Osmaniye|Milli Kongre|Trakya-Paşaeli|Kars Milli İslam Şûrası|Bu ilke İzmir cemiyetinden her yere yayıldı.
4|14|Milli cemiyet|Milli Kongre Cemiyeti’ni kuran kimdir?|Göz hekimi Esat Paşa|Melek Reşit Hanım|Halide Edip|Cafer Tayyar|Kasım 1918’de İstanbul’da Esat Paşa kurdu.
4|14|Milli cemiyet|Milli Kongre Cemiyeti’nin amacı nedir?|Türk milletinin haklı sesini dünyaya duyurmak|Amerikan mandasını sağlamak|Pontus devleti kurmak|Trakya’yı Yunanistan’a katmak|Bütün cemiyetlerin ortak kongresini yapıp sesi duyurmaktı.
4|14|Milli cemiyet|Anadolu Kadınları Müdafaa-i Vatan Cemiyeti’ni kuran kimdir?|Melek Reşit Hanım|Halide Edip|Nene Hatun|Kara Fatma|Vali Reşit Paşa’nın eşi Melek Reşit Hanım kurdu.
4|14|Milli cemiyet|Anadolu Kadınları Müdafaa-i Vatan Cemiyeti nerede ve ne zaman kuruldu?|Sivas, Aralık 1919|İstanbul, Kasım 1918|İzmir, Mayıs 1919|Erzurum, Mart 1919|Aralık 1919’da Sivas’ta kuruldu.
4|14|Zararlı|“Milli Cemiyet” anlamına gelen ve 1814’te Odesa’da kurulan cemiyet hangisidir?|Etniki Eterya|Mavri Mira|Pontus|Taşnak|Etniki Eterya 1814’te Odesa’da kuruldu.
4|14|Zararlı|Etniki Eterya’yı destekleyen devlet hangisidir?|Çarlık Rusya|İngiltere|Fransa|ABD|Cemiyet Çarlık Rusya’sı tarafından destekleniyordu.
4|14|Zararlı|Etniki Eterya’nın planının ilk aşaması hangisidir?|Mora’nın bağımsızlığı|İstanbul’un alınması|Pontus devleti|İzmir’in işgali|Planın ilk aşaması Mora’nın bağımsızlığıydı.
4|14|Zararlı|Etniki Eterya 1904’te hangi cemiyetin kurulmasını sağladı?|Pontus Cemiyeti|Mavri Mira|Hınçak|Makabi|1904’te Pontus Cemiyeti’ni kurdurdu.
4|15|Zararlı|“Kara baht” anlamına gelen cemiyet hangisidir?|Mavri Mira|Etniki Eterya|Taşnak|Hınçak|Mavri Mira “kara baht” demektir.
4|15|Zararlı|Mavri Mira’nın başkanlığını kim yapıyordu?|Rum patrik vekili|Venizelos|Hrisantos|Zaven Efendi|Başkanlığı Rum patrik vekili yapıyordu.
4|15|Zararlı|Mavri Mira hangi hattın batısının Yunanistan’a katılmasını amaçlıyordu?|İnebolu-Muğla|Rize-Hatay|Samsun-Antalya|Trabzon-Adana|İnebolu-Muğla hattının batısı hedeflendi.
4|15|Zararlı|Pontus Cemiyeti İstanbul’da hangi tarihten itibaren gazete çıkardı?|4 Mart 1919|18 Ocak 1919|15 Mayıs 1919|4 Aralık 1918|4 Mart 1919’dan itibaren Pontus gazetesi çıktı.
4|15|Zararlı|Wilson Prensipleri Cemiyeti’nin amacı nedir?|ABD’ye dayanarak Osmanlı’nın kurtuluşunu sağlamak|İngiliz himayesini sağlamak|Dini esaslara dönmek|Kürt devleti kurmak|Amerikan mandası istiyorlardı.
4|15|Zararlı|Wilson Prensipleri Cemiyeti nerede kuruldu?|Vakit gazetesinin idarehanesinde|Yıldız Sarayı’nda|Patrikhanede|Bahri Baba Parkı’nda|4 Aralık 1918’de Vakit gazetesi idarehanesinde kuruldu.
4|15|Zararlı|Wilson Prensipleri Cemiyeti’nin kurucuları arasında hangisi yoktur?|Melek Reşit Hanım|Halide Edip|Yunus Nadi|Kara Vasıf|Melek Reşit Hanım Anadolu Kadınları cemiyetini kurdu.
4|15|Zararlı|Wilson Prensipleri Cemiyeti mensupları hangi kongrelere mektup yazdı?|Erzurum ve Sivas|Edirne ve Balıkesir|Havza ve Amasya|Paris ve Londra|Erzurum ve Sivas Kongrelerine Amerikan mandası için yazdılar.
4|15|Zararlı|Bir grup medreseli tarafından kurulan cemiyet hangisidir?|İslam Teali|Kürt Teali|Wilson Prensipleri|İngiliz Muhipleri|İslam Teali Şubat 1919’da medreselilerce kuruldu.
4|15|Zararlı|Güneydoğuda bir Kürt devleti kurmayı amaçlayan cemiyet hangisidir?|Kürt Teali|İslam Teali|İngiliz Muhipleri|Milli Kongre|Kürt Teali Mayıs 1919’da kuruldu.
4|16|Zararlı|İngilizleri “kavm-i necip” (soylu millet) sayan cemiyet hangisidir?|İngiliz Muhipleri|Wilson Prensipleri|İslam Teali|Hürriyet ve İtilaf|İngiliz Muhipleri 20 Mayıs 1919’da kuruldu.
4|16|Zararlı|İngiliz Muhipleri Cemiyeti hangi partiyle bağlantılıydı?|Hürriyet ve İtilaf Fırkası|İttihat ve Terakki|Cumhuriyet Halk Fırkası|Terakkiperver Fırka|Hürriyet ve İtilaf ile bağlantılı olduğu bilinmektedir.
4|16|Zararlı|Hürriyet ve İtilaf Fırkası hangi yıl kuruldu?|1911|1889|1918|1923|1911’de İttihat ve Terakki’ye karşı kuruldu.
4|16|Zararlı|Hürriyet ve İtilafçılar Milli Mücadele’yi nasıl görüyordu?|İttihatçı bir hareket olarak|Milli bir kurtuluş olarak|Padişahın hareketi olarak|Amerikan projesi olarak|Milli Mücadele’yi İttihatçı bir hareket saydılar.
4|16|Nutuk|Atatürk’ün Nutuk’ta saydığı kurtuluş çareleri arasında hangisi yoktur?|Rus himayesi|İngiliz himayesi|Amerikan mandası|Yerel kurtuluş çareleri|Üç çare: İngiliz himayesi, Amerikan mandası, yerel çareler.
4|16|Nutuk|Atatürk’ün Nutuk’ta açıkladığı kendi kararı hangisidir?|Milli egemenliğe dayanan, kayıtsız şartsız bağımsız yeni bir Türk Devleti kurmak|Amerikan mandasını kabul etmek|İngiliz himayesine girmek|Osmanlı’yı eski haliyle korumak|Karar: bağımsız yeni bir Türk Devleti kurmak.
`;
