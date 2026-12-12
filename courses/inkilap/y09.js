// EKYS: medya sitesindeki ATİ101 ünite 11 kopyasıdır (ünite no 9 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 11 · 1920-1921 yıllarında siyasi ve askeri olaylar. Kaynak: inkilap-tarihi/pdf/ati101_unite11.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 9,
  title: '1920-1921: Sevr, Düzenli Ordu ve İnönü',
  short: 'Sevr ve İnönü',
  color: '#4A4E8C',
  e: '🎖️',
  cards: [
    { id: '11-londra1', e: '🇬🇧', t: 'I. Londra Konferansı (12 Şubat 1920)', p: 2,
      s: ['Paris’te bazı konular çözülmemişti. Bu yüzden İtilaf devletleri bu kez **Londra**’da toplandı.',
          'Konular şunlardı: Türkiye’nin geleceği, **İstanbul**, İzmir’deki Yunan işgali ve İtalya’ya verilecek toprak.',
          'İstanbul’u aralarında paylaşamadılar. Bu yüzden önce “**İstanbul Türklerde kalacak**” dediler.',
          'Sonra Fransa **Maraş’ta yenildi**. Bu yüzden fikrini değiştirdi ve İngiltere’nin yanına geçti.',
          '**Lloyd George** şöyle dedi: “Türkler Avrupa’ya meydan okudu ve kaybetti. **Sonucuna katlanmalılar**.”'],
      q: 'Fransa’nın İstanbul konusunda fikrini değiştirmesine ne sebep oldu?', a: 'Maraş’taki yenilgisi',
      h: 'Maraş yenilgisi Fransa’yı İngiltere’nin yanına itti.' },
    { id: '11-londra1b', e: '🏙️', t: 'Londra’dan İstanbul’un işgaline', p: 4,
      s: ['İngiltere’nin içinden de itiraz geldi.',
          'Hindistan İşleri Bakanı **Montagu** uyardı: İşgal **Hindistan’da olaylar** çıkarabilirdi.',
          'Ama Lloyd George ısrar etti. Ona göre Türkler **Avrupa’dan hemen çıkarılmalıydı**.',
          '**5 Mart 1920**’de işgal kararı alındı. **16 Mart**’ta İstanbul işgal edildi.',
          'Barış görüşmeleri **San Remo**’ya bırakıldı.'],
      q: 'İstanbul’un işgalinin Hindistan’da olaylara yol açacağını söyleyen İngiliz bakan kimdir?', a: 'Hindistan İşleri Bakanı Montagu',
      h: 'Montagu itiraz etti, Lloyd George ısrar etti: 5 Mart karar, 16 Mart işgal.' },
    { id: '11-sanremo', e: '🌴', t: 'San Remo Konferansı (18-26 Nisan 1920)', p: 5,
      s: ['**San Remo**’ya Osmanlı **davet edilmedi**.',
          'İngiltere, Fransa ve İtalya **başbakanlar** düzeyinde katıldı.',
          '**Irak ve Filistin**’de İngiliz mandası kurulacaktı. Manda, yani bir devletin başka bir ülkeyi yönetmesidir.',
          '**Suriye ve Lübnan**’da ise Fransız mandası kurulacaktı.',
          'Doğuda bir **Ermeni devleti** kurulacaktı. Sınırlarını **ABD** çizecekti. Denize de çıkışı olacaktı.',
          'İngiliz himayesinde, yani koruması altında **özerk bir Kürt devleti** de kurulacaktı.'],
      q: 'San Remo’ya göre Suriye ve Lübnan’da kimin mandası kurulacaktı?', a: 'Fransa’nın',
      h: 'San Remo = Sevr’in taslağı. Irak-Filistin İngiliz, Suriye-Lübnan Fransız.' },
    { id: '11-sanremo2', e: '🗺️', t: 'San Remo: Yunanlılar, Boğazlar ve Osmanlı', p: 5,
      s: ['İzmir, Batı Trakya ve Doğu Trakya’nın çoğu **Yunanlılara** verilecekti.',
          '**Boğazlar** uluslararası bir komisyona bırakılacaktı.',
          '**Kapitülasyonlardan** bütün İtilaf devletleri yararlanacaktı.',
          'Osmanlı çok küçülecekti. Anadolu’nun ortasında **birkaç ilden** oluşan bir devlet olacaktı.'],
      q: 'San Remo kararlarına göre Boğazlar kime bırakılacaktı?', a: 'Uluslararası bir komisyona',
      h: 'San Remo: İzmir ve Trakya Yunan’a, Boğazlar komisyona, Osmanlı birkaç il.' },
    { id: '11-sanremob', e: '😠', t: 'San Remo’ya tepkiler', p: 6,
      s: ['İtalya Başbakanı **Nitti** İzmir’in Yunanistan’a verilmesine **itiraz etti**.',
          'Ama itirazı kabul edilmedi.',
          'Damat Ferit hükümetinden **üç bakan** da karşı çıktı.',
          'Şöyle dediler: “Böyle onur kırıcı bir antlaşmayı kabul etmektense **istifa ederiz**.”',
          'İşbirlikçi basın ve Damat Ferit ise suçu başkasına attı. Ağır şartlardan **Mustafa Kemal’in direnişini** sorumlu tuttular.'],
      q: 'San Remo’da İzmir’in Yunanistan’a verilmesine itiraz eden kimdir?', a: 'İtalya Başbakanı Nitti',
      h: 'Nitti itiraz etti, dinlenmedi. Ferit suçu Ankara’ya attı.' },
    { id: '11-sevrsura', e: '👑', t: 'Sevr’e giden yol: İkinci Saltanat Şûrası', p: 7,
      s: ['Paris’e bir heyet gitti. Heyette **Tevfik Paşa**, Cemal Paşa, Ahmet Reşit Bey ve Fahreddin Bey vardı.',
          '22 Temmuz 1920’de **Saltanat Şûrası** toplandı. Başkanı **Vahdettin** idi.',
          'Şûra **zayıf bir mevcudiyeti mahva tercih** etti.',
          'Bu söz şu demektir: Yok olmaktansa zayıf da olsa var olmak daha iyidir.',
          'Bu yüzden antlaşma onaylandı. Sadece **Rıza Paşa** karşı oy verdi.'],
      x: ['“Zayıf bir mevcudiyeti **mahva** tercih etmek” = **Yok olmaktansa** zayıf yaşamayı seçmek.'],
      q: 'Sevr’in onaylanmasına karşı oy veren tek kişi kimdir?', a: 'Rıza Paşa',
      h: 'Şûra 22 Temmuz 1920. Tek “hayır”: Rıza Paşa.' },
    { id: '11-sevr', e: '📜', t: 'Sevr Antlaşması (10 Ağustos 1920)', p: 8,
      s: ['**Sevr Antlaşması** **10 Ağustos 1920**’de imzalandı. Sevr, Paris’in yakınında bir yerdir.',
          'Osmanlı adına **Hadi Paşa**, Rıza Tevfik ve **Reşat Halis** imzaladı.',
          '**İstanbul** Türklerde kalacaktı. Ama azınlık hakları korunmazsa **geri alınacaktı**.',
          '**Boğazlar** savaşta bile bütün gemilere açık olacaktı. Onları **Boğazlar Komisyonu** yönetecekti.',
          'Fırat’ın doğusunda bir **Kürdistan** devleti kurulacaktı.',
          '**İzmir** kâğıt üstünde Türklerde kalacaktı. Ama **Yunanlılar** yönetecekti. Sonra Yunanistan’a bağlanabilecekti.'],
      q: 'Sevr Antlaşması’nı imzalayan Osmanlı heyetinde kimler vardı?', a: 'Hadi Paşa, Rıza Tevfik ve Reşat Halis',
      h: 'Sevr = Osmanlı’nın idam fermanı. 10 Ağustos 1920.' },
    { id: '11-sevr2', e: '⚖️', t: 'Sevr: ordu ve sınırlar', p: 9,
      s: ['Güney sınırı bir çizgiydi. Bu çizgi **Adana ve Maraş** üzerinden **Mardin**’e uzanıyordu.',
          'Çizginin güneyi ve Suriye **Fransızlara** kalacaktı.',
          'Osmanlı ordusu jandarma dahil **50.700** kişi olacaktı. **Ağır silah** olmayacaktı.',
          'Donanmada 7 küçük ve 6 büyük savaş gemisi olacaktı.',
          '**Denizaltı** ve **hava kuvveti** hiç olmayacaktı.'],
      x: ['Sevr’e göre Osmanlı ordusu: **50.700** kişi.',
          'Versay’a göre Alman ordusu: **100 bin** kişi.'],
      q: 'Sevr’e göre Osmanlı ordusu jandarma dahil kaç kişi olacaktı?', a: '50.700',
      h: '50.700 asker, uçak yok, denizaltı yok: ordu değil, polis gücü.' },
    { id: '11-oludogan', e: '⚰️', t: 'Ölü doğmuş antlaşma', p: 9,
      s: ['Osmanlı anayasasının **7. maddesi** önemliydi. Antlaşmaları **sadece Mebusan Meclisi** onaylayabilirdi.',
          'Ama meclis **18 Mart 1920**’de kapanmıştı. Bu yüzden Sevr **hiç onaylanmadı**.',
          'Bu yüzden Sevr’e **ölü doğmuş** antlaşma denir.',
          '**19 Ağustos 1920**’de TBMM sert bir karar aldı.',
          'Sevr’i imzalayanları ve onaylayan şûra üyelerini **vatan haini** ilan etti. Onları **vatandaşlıktan** çıkardı.',
          'Sevr için şöyle denir: Türkler için yüzyıllardır hazırlanan **büyük bir suikasttır**.'],
      q: 'Sevr neden “ölü doğmuş” bir antlaşma sayılır?', a: 'Onaylama yetkisi olan Mebusan Meclisi kapalı olduğu için hiç onaylanmadı',
      h: 'Meclis yok, onay yok. Bu yüzden Sevr ölü doğdu.' },
    { id: '11-ilisk', e: '🔗', t: 'Ankara-İstanbul ilişkileri', p: 10,
      s: ['**19 Mayıs 1920**’de TBMM **Damat Ferit**’i vatan haini saydı. Onu vatandaşlıktan çıkardı.',
          '17 Ekim 1920’de Ferit sadrazamlıktan alındı. **22 Ekim**’de yerine **Tevfik Paşa** geldi.',
          'Tevfik Paşa iki kişiyi Anadolu’ya gönderdi: **Ahmet İzzet Paşa** ve Salih Paşa.',
          '**5 Aralık 1920**’de **Bilecik**’te Mustafa Kemal ile görüştüler.',
          'Sonra Ankara’ya götürüldüler. Maaşlarını **TBMM** ödedi.',
          'Yaklaşık **3 ay** sonra İstanbul’a geri gönderildiler.'],
      q: 'İstanbul hükümeti temsilcileri Mustafa Kemal ile nerede görüştü?', a: 'Bilecik (5 Aralık 1920)',
      h: 'Bilecik görüşmesi: İzzet ve Salih Paşa geldi, Ankara’da “misafir” edildi.' },
    { id: '11-duzenli', e: '🪖', t: 'Düzenli orduya geçiş', p: 11,
      s: ['Kuva-yı Milliye’nin sorunları vardı. İçinde **askerlik bilen** az kişi vardı.',
          '**Emir-komuta** zayıftı. Birlikler düzenli hareket edemiyordu.',
          'Bu yüzden **Ekim 1920**’den sonra Kuva-yı Milliye **tasfiye** edildi, yani kaldırılmaya başlandı.',
          '8 Kasım’da batı cephesi ikiye ayrıldı. **10 Kasım**’da **İsmet Bey** Batı Cephesi Komutanı oldu.',
          '**11 Kasım**’da **Refet Bey** Güney Cephesi Komutanı oldu.',
          'TBMM’ye başkaldıran birlikler de kaldırıldı. **Demirci Mehmet Efe** ve **Çerkez Ethem** bunlardandı.'],
      x: ['✅ Düzenli ordu: **emir-komuta** zinciri var, subaylar eğitimli.',
          '❌ Kuva-yı Milliye: **herkes kendi başına**, birlikte hareket yok.'],
      q: 'Düzenli orduya geçişte Batı Cephesi Komutanlığına kim atandı?', a: 'Albay İsmet Bey (İnönü)',
      h: 'İsmet batıya, Refet güneye. Çerkez Ethem düzenli orduya karşı çıktı.' },
    { id: '11-inonu1', e: '🏆', t: 'I. İnönü Muharebesi (6-10 Ocak 1921)', p: 13,
      s: ['Savaşın en şiddetli günleri **9-10 Ocak** idi.',
          'Türk ordusu daha güçlü olan Yunan ordusunu **durdurdu** ve geri püskürttü. Yunan ordusu **Bursa**’ya çekildi.',
          'Bu savaş daha çok bir **savunma** savaşıydı.',
          'En önemli yanı şudur: **Düzenli ordunun ilk savaşı ve ilk zaferidir**. Bu yüzden halkın güveni arttı.',
          '**Çerkez Ethem** sorunu çabuk çözüldü. **Kuva-yı Milliye dönemi** sona erdi.',
          'Ankara hükümeti İstanbul’a karşı **üstün** duruma geçti. İçte ve dışta itibarı arttı.'],
      x: ['Asker sayısı: Türk **8.500**, Yunan **15.816**.',
          'Top sayısı: Türk **28**, Yunan **72**.'],
      q: 'I. İnönü Muharebesi’nin en önemli sonucu nedir?', a: 'Düzenli ordunun ilk savaşından başarıyla çıkması',
      h: 'I. İnönü = düzenli ordunun ilk sınavı, geçti. Az askerle çok askeri durdurdu.' },
    { id: '11-anayasa', e: '📘', t: '1921 Teşkilat-ı Esasiye Kanunu (20 Ocak 1921)', p: 14,
      s: ['I. İnönü zaferinden sonra yeni bir anayasa yapıldı. **20 Ocak 1921**’de kabul edildi.',
          'Anayasada **23 madde ve 1 ek madde** vardı.',
          'Eski anayasa **Kanun-ı Esasi** tamamen kalkmadı. Yeniyle çelişmeyen maddeleri yürürlükte kaldı.',
          'En önemli maddesi şudur: “**Hâkimiyet kayıtsız şartsız milletindir.**”',
          'Yasama ve yürütme **TBMM**’de toplanır. Hükümetin adı **Büyük Millet Meclisi Hükümeti** olur.',
          'TBMM, **illerin halkının** seçtiği üyelerden oluşur.'],
      x: ['Teşkilat-ı Esasiye = **temel teşkilat** = **anayasa**.',
          'Hâkimiyet = **egemenlik**. Kayıtsız şartsız = **hiçbir şarta bağlı olmadan**.'],
      q: '1921 Anayasası kaç maddeden oluşur?', a: '23 madde ve 1 ek madde',
      h: '1921 Anayasası: 23+1 madde, “Hâkimiyet kayıtsız şartsız milletindir.”' },
    { id: '11-londra2', e: '🇬🇧', t: 'II. Londra Konferansı (21 Şubat-12 Mart 1921)', p: 15,
      s: ['I. İnönü zaferi TBMM’nin **dış dünyadaki saygınlığını** artırdı.',
          'İtilaf devletleri **Şark Meselesi**ni, yani Doğu Sorununu görüşmek için toplandı.',
          '**İstanbul hükümetini** doğrudan davet ettiler.',
          '**TBMM**’yi ise **İtalya** aracılığıyla davet ettiler.'],
      q: 'II. Londra Konferansı’na TBMM hükümeti hangi devlet aracılığıyla davet edildi?', a: 'İtalya',
      h: 'İstanbul’a doğrudan davet, Ankara’ya İtalya üzerinden davet: ilk kez masaya çağrıldık.' },
    { id: '11-dostluk', e: '🤝', t: 'Afganistan ve Moskova antlaşmaları', p: 16,
      s: ['**1 Mart 1921**’de **Türk-Afgan Dostluk Antlaşması** imzalandı. İki heyet Moskova’da karşılaşıp imzaladı.',
          'Afganistan **1919**’da İngiltere’den bağımsız olmuştu.',
          'TBMM’yi resmen tanıyan **ilk Müslüman devlet** **Afganistan**’dır.',
          '**16 Mart 1921**’de **Moskova Antlaşması** imzalandı. Böylece doğu sınırı güvenceye alındı.',
          'TBMM’nin pazarlık gücü de arttı.',
          'TBMM’yi resmen tanıyan **ilk büyük Avrupa devleti** **Sovyet Rusya**’dır.'],
      x: ['İlk **Müslüman** devlet tanıması: **Afganistan**, 1 Mart 1921.',
          'İlk **büyük Avrupa** devleti tanıması: **Sovyet Rusya**, 16 Mart 1921.'],
      q: 'TBMM’yi resmen tanıyan ilk Müslüman devlet hangisidir?', a: 'Afganistan',
      h: 'Önce Afgan (1 Mart), sonra Moskova (16 Mart). Aynı ay, iki tanıma.' },
    { id: '11-istiklal', e: '🎵', t: 'İstiklal Marşı’nın kabulü', p: 17,
      s: ['**İstiklal Marşı** **12 Mart 1921**’de kabul edildi.',
          'Aynı gün II. Londra Konferansı da sona erdi.'],
      q: 'İstiklal Marşı hangi tarihte kabul edildi?', a: '12 Mart 1921',
      h: '12 Mart 1921: II. Londra Konferansı’nın bittiği gün İstiklal Marşı kabul edildi.' },
    { id: '11-inonu2', e: '🏆', t: 'II. İnönü Muharebesi (23 Mart-1 Nisan 1921)', p: 17,
      s: ['Yunanlılar **23 Mart**’ta Bursa’dan saldırdı.',
          '24 Mart’ta Bilecik’i, **25 Mart**’ta Pazarcık’ı aldılar. **Metristepe**’yi de ele geçirdiler.',
          'Ama savaşı **Türk ordusu** kazandı.',
          'Bu yüzden **İtalya** İngiltere’nin baskısına rağmen **Antalya**’dan askerlerini çekme kararı aldı.',
          '**İngilizlerin** Yunanlılara güveni azaldı.',
          'Milletin **orduya güveni** ve kurtuluş inancı arttı.'],
      q: 'II. İnönü zaferinden sonra hangi devlet Anadolu’dan çekilme kararı aldı?', a: 'İtalya (Antalya bölgesinden)',
      h: 'II. İnönü: İtalya Antalya’dan çekildi, İngiliz Yunan’a şüpheyle baktı.' },
    { id: '11-eskisehir', e: '📉', t: 'Eskişehir-Kütahya Muharebeleri (10-24 Temmuz 1921)', p: 18,
      s: ['Yunanlılar iki yenilgiden sonra itibarlarını kurtarmak istedi.',
          'Bu yüzden **10 Temmuz 1921**’de **daha büyük bir orduyla** saldırdılar.',
          'Türk ordusu direndi ama onları durduramadı.',
          '**Eskişehir, Afyon ve Kütahya** düşmanın eline geçti.',
          'Türk ordusu **Sakarya’nın doğusuna** çekildi.'],
      x: ['Asker sayısı: Türk **116.091**, Yunan **193.994**.',
          'Top sayısı: Türk **162**, Yunan **344**.'],
      q: 'Eskişehir-Kütahya Muharebeleri sonunda Türk ordusu nereye çekildi?', a: 'Sakarya’nın doğusuna',
      h: 'İki İnönü zaferinden sonra ilk büyük geri çekilme: Sakarya’nın doğusu.' }
  ],
  timeline: [
    [1920.12, '12 Şubat 1920', 'I. Londra Konferansı'],
    [1920.3, '18-26 Nisan 1920', 'San Remo Konferansı'],
    [1920.38, '19 Mayıs 1920', 'Damat Ferit vatandaşlıktan çıkarıldı'],
    [1920.56, '22 Temmuz 1920', 'Saltanat Şûrası Sevr’i onayladı'],
    [1920.61, '10 Ağustos 1920', 'Sevr Antlaşması imzalandı'],
    [1920.63, '19 Ağustos 1920', 'Sevr’i imzalayanlar vatan haini ilan edildi'],
    [1920.81, '22 Ekim 1920', 'Tevfik Paşa sadrazam oldu'],
    [1920.86, '10 Kasım 1920', 'İsmet Bey Batı Cephesi Komutanı'],
    [1920.93, '5 Aralık 1920', 'Bilecik görüşmesi'],
    [1921.02, '6-10 Ocak 1921', 'I. İnönü Muharebesi'],
    [1921.05, '20 Ocak 1921', 'Teşkilat-ı Esasiye Kanunu'],
    [1921.16, '1 Mart 1921', 'Türk-Afgan Dostluk Antlaşması'],
    [1921.19, '12 Mart 1921', 'İstiklal Marşı kabul edildi'],
    [1921.2, '16 Mart 1921', 'Moskova Antlaşması'],
    [1921.24, '23 Mart-1 Nisan 1921', 'II. İnönü Muharebesi'],
    [1921.53, '10-24 Temmuz 1921', 'Eskişehir-Kütahya Muharebeleri'],
  ],
  pairs: [
    ['San Remo', 'Sevr’in taslağı'], ['Nitti', 'İtalya Başbakanı'], ['Rıza Paşa', 'Sevr’e hayır diyen'],
    ['Hadi Paşa', 'Sevr imzacısı'], ['Montagu', 'Hindistan İşleri Bakanı'], ['İsmet Bey', 'Batı Cephesi'],
    ['Refet Bey', 'Güney Cephesi'], ['Afganistan', 'İlk tanıyan Müslüman devlet'], ['Moskova', 'İlk tanıyan büyük Avrupa devleti'],
    ['Metristepe', 'II. İnönü'],
  ],
};

export const rows = `
9|2|Londra|I. Londra Konferansı hangi tarihte toplandı?|12 Şubat 1920|18 Ocak 1919|18 Nisan 1920|21 Şubat 1921|12 Şubat 1920’de toplandı.
9|2|Londra|Paris Konferansı’nın gündemini belirleyen asıl devletler hangileridir?|İngiltere, Fransa, İtalya|ABD, Japonya, Rusya|Almanya, Avusturya, Bulgaristan|Yunanistan, Ermenistan, İtalya|Gerçek belirleyiciler İngiltere, Fransa ve İtalya’ydı.
9|2|Londra|İzmir’in Yunanlılara verilmesi hangi iki devletin arasını açtı?|İngiltere ve İtalya|İngiltere ve Fransa|Fransa ve Yunanistan|ABD ve İngiltere|İzmir İtalya’ya vaat edilmişti.
9|3|Londra|I. Londra Konferansı’nın gündeminde hangisi yoktur?|Gümrü Antlaşması|Türkiye’nin geleceği|İstanbul’un durumu|İzmir’deki Yunan işgali|Gümrü daha sonra (Aralık 1920) imzalandı.
9|3|Londra|İtilaf devletleri başta İstanbul için ne karar verdi?|İstanbul’un Türklere bırakılmasına|İstanbul’un Yunanistan’a verilmesine|İstanbul’un Fransa’ya verilmesine|İstanbul’un serbest şehir olmasına|Paylaşamadıkları için Türklere bırakılacağını bildirdiler.
9|3|Londra|Fransa’nın İstanbul konusunda fikrini değiştirmesine yol açan gelişme hangisidir?|Maraş’ta yenilmesi|Sevr’in imzalanması|San Remo Konferansı|Gümrü Antlaşması|Maraş yenilgisi Fransa’yı İngiltere’nin görüşüne yaklaştırdı.
9|4|Londra|“Türkler Avrupa’ya meydan okudular, kaybettiler, sonucuna katlanmalıdırlar.” sözü kime aittir?|Lloyd George|Montagu|Nitti|Venizelos|Lloyd George işgale gerekçe aradı.
9|4|Londra|İstanbul’un işgaline İngiltere içinden itiraz eden bakan kimdir?|Montagu|Lord Curzon|Lloyd George|Calthorpe|Hindistan İşleri Bakanı Montagu itiraz etti.
9|4|Londra|Montagu, İstanbul’un işgalinin nereye olumsuz yansıyacağını söyledi?|Hindistan|Mısır|Kanada|Avustralya|Hindistan’da olaylar çıkacağını söyledi.
9|4|Londra|İstanbul’un işgaline hangi tarihte karar verildi?|5 Mart 1920|16 Mart 1920|12 Şubat 1920|18 Nisan 1920|5 Mart 1920’de karar verildi.
9|4|Londra|Osmanlı ile barış görüşmeleri Londra’dan hangi konferansa bırakıldı?|San Remo|Lozan|Paris|Mudanya|Barış görüşmeleri San Remo’ya bırakıldı.
9|5|San Remo|San Remo Konferansı hangi tarihler arasında toplandı?|18-26 Nisan 1920|12 Şubat-5 Mart 1920|21 Şubat-12 Mart 1921|10-24 Temmuz 1921|San Remo 18-26 Nisan 1920’dir.
9|5|San Remo|San Remo Konferansı için hangisi doğrudur?|Osmanlı Devleti davet edilmedi|Osmanlı müzakereci olarak katıldı|TBMM davet edildi|Konferans İstanbul’da toplandı|Osmanlı davet edilmedi.
9|5|San Remo|San Remo’ya başbakan düzeyinde katılan devletler hangileridir?|İngiltere, Fransa, İtalya|ABD, İngiltere, Japonya|Fransa, Yunanistan, Belçika|İngiltere, Ermenistan, ABD|Üç devlet başbakan düzeyinde katıldı.
9|5|San Remo|San Remo kararlarına göre Irak ve Filistin’de kimin mandası kurulacaktı?|İngiltere|Fransa|İtalya|ABD|Irak ve Filistin İngiliz mandasına bırakıldı.
9|5|San Remo|San Remo kararlarına göre Suriye ve Lübnan’da kimin mandası kurulacaktı?|Fransa|İngiltere|İtalya|ABD|Suriye ve Lübnan Fransız mandasına bırakıldı.
9|5|San Remo|San Remo’ya göre Doğu Anadolu’da kurulacak Ermeni devletinin sınırlarını kim belirleyecekti?|ABD|İngiltere|Fransa|Rusya|Sınırları ABD belirleyecekti.
9|5|San Remo|San Remo’ya göre Güney ve Güneydoğu Anadolu’da hangi devletlerin nüfuz bölgeleri olacaktı?|İtalya ve Fransa|İngiltere ve ABD|Yunanistan ve Ermenistan|Rusya ve İngiltere|İtalyan ve Fransız nüfuz bölgeleri kurulacaktı.
9|6|San Remo|San Remo’ya göre kapitülasyonlardan kim yararlanacaktı?|Bütün İtilaf devletleri|Sadece İngiltere|Sadece Yunanistan|Hiç kimse|Kapitülasyonlardan tüm İtilaf devletleri yararlanacaktı.
9|6|San Remo|San Remo kararlarında hangisi yoktur?|Osmanlı’nın Musul’u alması|Boğazların uluslararası komisyona bırakılması|İzmir’in Yunanlılara verilmesi|İngiliz himayesinde özerk Kürt devleti|Musul gibi bir kazanç yoktu.
9|6|San Remo|San Remo’ya göre Osmanlı Devleti nasıl bir devlet olacaktı?|Anadolu’nun ortasında birkaç ilden oluşan sınırlı bir toprak|Balkanlara kadar uzanan bir imparatorluk|Arap topraklarını koruyan bir devlet|Boğazlara hâkim bir devlet|Osmanlı birkaç ile sıkıştırılacaktı.
9|6|San Remo|San Remo’da İzmir’in Yunanistan’a verilmesine itiraz eden kimdir?|İtalya Başbakanı Nitti|Lloyd George|Clemenceau|Venizelos|Nitti itiraz etti ama kabul edilmedi.
9|6|San Remo|San Remo şartları karşısında Damat Ferit kabinesinden kaç bakan istifa edeceğini söyledi?|Üç|Bir|Beş|Hiçbiri|Üç bakan istifa edeceklerini belirtti.
9|6|San Remo|Damat Ferit ve işbirlikçi basın San Remo’nun ağır şartlarından kimi sorumlu tuttu?|Mustafa Kemal önderliğindeki milli direnişi|İngiltere’yi|Padişahı|İtalya’yı|Ağır şartlardan milli direnişi sorumlu tuttular.
9|7|Sevr|Sevr şartlarını almak için Paris’e gönderilen heyette hangisi yoktur?|Hadi Paşa|Tevfik Paşa|Cemal Paşa|Ahmet Reşit Bey|Paris heyeti Tevfik Paşa, Cemal Paşa, Ahmet Reşit ve Fahreddin Bey’den oluşuyordu.
9|7|Sevr|Sevr’i onaylayan Saltanat Şûrası hangi tarihte toplandı?|22 Temmuz 1920|26 Mayıs 1919|10 Ağustos 1920|19 Ağustos 1920|Şûra 22 Temmuz 1920’de toplandı.
9|8|Sevr|Saltanat Şûrası’nın Sevr için aldığı karar hangi sözle anlatılır?|Zayıf bir mevcudiyeti mahva tercih etmek|Ya istiklal ya ölüm|Hâkimiyet milletindir|Ne mutlu Türk’üm diyene|Yok olmaktansa zayıf var olmayı seçtiler.
9|7|Sevr|Saltanat Şûrası’nda Sevr’in onaylanmasına karşı oy veren kimdir?|Rıza Paşa|Tevfik Paşa|Damat Ferit|Hadi Paşa|Rıza Paşa dışındaki herkes onayladı.
9|8|Sevr|Sevr Antlaşması hangi tarihte imzalandı?|10 Ağustos 1920|22 Temmuz 1920|19 Ağustos 1920|18 Nisan 1920|Sevr 10 Ağustos 1920’de imzalandı.
9|8|Sevr|Sevr Antlaşması’nı imzalayan Osmanlı heyetinde hangisi yoktur?|Tevfik Paşa|Hadi Paşa|Rıza Tevfik|Reşat Halis|İmzacılar Hadi Paşa, Rıza Tevfik ve Reşat Halis’tir.
9|8|Sevr|Sevr’e göre İstanbul hangi durumda Türklerden alınacaktı?|Azınlık hakları gözetilmezse|Vergi ödenmezse|Padişah değişirse|Boğazlar kapanırsa|Azınlık hakları gözetilmezse geri alınacaktı.
9|8|Sevr|Sevr’e göre Boğazlar için hangisi doğrudur?|Savaş ve barışta tüm gemilere açık olacak, Boğazlar Komisyonu yönetecek|Sadece Türk gemilerine açık olacak|Rusya’ya verilecek|Kapatılacak|Boğazlar uluslararası komisyona bırakıldı.
9|8|Sevr|Sevr’e göre Kürdistan devleti nerede kurulacaktı?|Fırat Nehri’nin doğusunda, Ermenistan’ın güneyinde|Karadeniz kıyısında|Ege’de|Trakya’da|Fırat’ın doğusunda Kürdistan öngörüldü.
9|9|Sevr|Sevr’e göre İzmir için hangisi doğrudur?|Türklerde kalacak ama Yunanlılar yönetecek|Hemen Yunanistan’a verilecek|İtalya’ya verilecek|Bağımsız olacak|Sonradan Yunanistan’a bağlanmak için başvuru yapılabilecekti.
9|9|Sevr|Sevr’e göre güney sınırı nasıl çizilecekti?|Adana ve Maraş üzerinden Mardin’e uzanan çizgi|Toros Dağları|Kızılırmak|Milne Hattı|Bu çizginin güneyi Fransızlara verilecekti.
9|9|Sevr|Sevr’e göre Osmanlı ordusu jandarma dahil kaç kişi olacaktı?|50.700|100.000|30.000|25.000|Ordu 50.700 kişiyle sınırlandı.
9|9|Sevr|Sevr’e göre Osmanlı’nın hangi kuvveti olmayacaktı?|Hava kuvveti ve denizaltı|Jandarma|Küçük savaş gemileri|Piyade|Denizaltı ve hava kuvveti yasaklandı.
9|9|Sevr|Osmanlı anayasasına göre antlaşmaları onaylama yetkisi kime aitti?|Mebusan Meclisi|Padişah|Sadrazam|Saltanat Şûrası|7. maddeye göre yetki Mebusan Meclisi’ndeydi.
9|9|Sevr|Sevr neden “ölü doğmuş” bir antlaşmadır?|Mebusan Meclisi kapalı olduğu için hiç onaylanmadı|Padişah imzalamadı|İtilaf devletleri vazgeçti|Lozan’la değiştirildi|Onaylayacak meclis yoktu.
9|9|Sevr|TBMM Sevr’i imzalayanları hangi tarihte vatan haini ilan etti?|19 Ağustos 1920|10 Ağustos 1920|22 Temmuz 1920|19 Mayıs 1920|19 Ağustos 1920’de vatandaşlıktan çıkarma kararı alındı.
9|10|İlişkiler|TBMM Damat Ferit’i hangi tarihte vatan haini sayıp vatandaşlıktan çıkardı?|19 Mayıs 1920|19 Ağustos 1920|17 Ekim 1920|11 Nisan 1920|19 Mayıs 1920’de karar alındı.
9|10|İlişkiler|Damat Ferit’ten sonra kim sadrazam oldu?|Tevfik Paşa|Salih Paşa|Ali Rıza Paşa|Ahmet İzzet Paşa|22 Ekim 1920’de Tevfik Paşa sadrazam oldu.
9|11|İlişkiler|Tevfik Paşa’nın Anadolu’ya gönderdiği nazırlar kimlerdir?|Ahmet İzzet Paşa ve Salih Paşa|Hadi Paşa ve Rıza Tevfik|Cemal Paşa ve Cevat Paşa|Ali Rıza Paşa ve Şerif Paşa|Dahiliye Nazırı İzzet ve Bahriye Nazırı Salih Paşa gönderildi.
9|11|İlişkiler|İstanbul temsilcileri Mustafa Kemal ile hangi tarihte nerede görüştü?|5 Aralık 1920, Bilecik|20 Ekim 1919, Amasya|4 Eylül 1919, Sivas|23 Nisan 1920, Ankara|5 Aralık 1920’de Bilecik’te görüştüler.
9|11|İlişkiler|Bilecik görüşmesinden sonra İstanbul temsilcilerine ne oldu?|Ankara’ya getirildiler, maaşlarını TBMM ödedi|Hemen İstanbul’a döndüler|Tutuklanıp Malta’ya gönderildiler|TBMM’ye üye oldular|Yaklaşık üç ay Ankara’da kaldılar.
9|11|Ordu|Kuva-yı Milliye’nin kaldırılmasını gerekli kılan sebeplerden biri hangisidir?|Emir-komuta zincirinin sağlam olmaması|Halkın desteğini kaybetmesi|Padişahın yasaklaması|Sayılarının çok fazla olması|Askerlik bilenlerin az olması ve düzensizlik sorundu.
9|12|Ordu|Kuva-yı Milliye birlikleri hangi tarihten itibaren tasfiye edilmeye başlandı?|Ekim 1920|Mayıs 1919|Ocak 1921|Ağustos 1922|Ekim 1920’den itibaren tasfiye başladı.
9|12|Ordu|10 Kasım 1920’de Batı Cephesi Komutanlığına kim atandı?|Albay İsmet Bey (İnönü)|Albay Refet Bey (Bele)|Ali Fuat Paşa|Kazım Karabekir|İsmet Bey Batı Cephesi’ne atandı.
9|12|Ordu|11 Kasım 1920’de Güney Cephesi Komutanlığına kim atandı?|Albay Refet Bey (Bele)|Albay İsmet Bey|Fevzi Paşa|Ali Fuat Paşa|Refet Bey Güney Cephesi’ne atandı.
9|12|Ordu|TBMM’ye başkaldırıp tasfiye edilen başıbozuk birliklerin liderleri arasında kimler vardır?|Demirci Mehmet Efe ve Çerkez Ethem|Yörük Ali Efe ve Sütçü İmam|Şahin Bey ve Ali Saip|Kılıç Ali ve Yörük Selim|Demirci Mehmet Efe ve Çerkez Ethem tasfiye edildi.
9|13|İnönü|I. İnönü Muharebesi hangi tarihler arasında yapıldı?|6-10 Ocak 1921|23 Mart-1 Nisan 1921|10-24 Temmuz 1921|23 Ağustos-13 Eylül 1921|I. İnönü 6-10 Ocak 1921’dedir.
9|13|İnönü|I. İnönü’de en şiddetli çarpışmalar hangi günler oldu?|9-10 Ocak|6-7 Ocak|1-2 Ocak|15-16 Ocak|En şiddetli kısım 9-10 Ocak’ta yaşandı.
9|13|İnönü|I. İnönü Muharebesi Türk ordusu açısından nasıl bir savaştı?|Daha çok savunma amaçlı|Kesin taarruz|Deniz savaşı|Kuşatma savaşı|Savunma amaçlı yapıldı.
9|13|İnönü|I. İnönü’de Türk ordusunun er-erbaş sayısı yaklaşık kaçtı?|8.500|15.816|116.091|50.700|Türk ordusu 8.500, Yunan ordusu 15.816 er-erbaştı.
9|13|İnönü|I. İnönü’den sonra Yunan ordusu nereye çekildi?|Bursa bölgesine|İzmir’e|Eskişehir’e|Uşak’a|Yunan ordusu Bursa’ya çekildi.
9|13|İnönü|I. İnönü Muharebesi’nin sonuçları arasında hangisi yoktur?|Yunanlıların Anadolu’dan tamamen çıkması|Düzenli ordunun ilk savaşını kazanması|Kuva-yı Milliye döneminin sona ermesi|Ankara’nın İstanbul’a üstünlük kurması|Yunanlılar ancak 1922’de çıkarıldı.
9|14|Anayasa|1921 Teşkilat-ı Esasiye Kanunu hangi tarihte kabul edildi?|20 Ocak 1921|23 Nisan 1920|29 Ekim 1923|1 Mart 1921|20 Ocak 1921’de kabul edildi.
9|14|Anayasa|1921 Anayasası kaç maddeden oluşur?|23 madde ve 1 ek madde|119 madde|10 madde|50 madde|23 madde ve bir ek maddedir.
9|14|Anayasa|1921 Anayasası Kanun-ı Esasi hakkında ne öngördü?|Çelişmeyen maddelerini yürürlükte bıraktı|Tamamen kaldırdı|Hiç değiştirmedi|Padişaha bıraktı|Çelişmeyen maddeler yürürlükte kaldı.
9|15|Anayasa|1921 Anayasası’nın ilk ilkesi hangisidir?|Hâkimiyet kayıtsız şartsız milletindir|Devletin dini İslam’dır|Padişah kutsaldır|Türkiye Devleti bir cumhuriyettir|Egemenlik kayıtsız şartsız millete aittir.
9|15|Anayasa|1921 Anayasası’na göre hükümetin adı nedir?|Büyük Millet Meclisi Hükümeti|Osmanlı Hükümeti|Cumhuriyet Hükümeti|İcra Hükümeti|Hükümet Büyük Millet Meclisi Hükümeti adını alır.
9|15|Anayasa|1921 Anayasası’na göre yasama ve yürütme nerede toplanır?|Büyük Millet Meclisi’nde|Padişahta|Sadrazamda|Danıştay’da|Kuvvetler birliği ilkesiyle TBMM’de toplanır.
9|15|Londra|II. Londra Konferansı hangi tarihler arasında toplandı?|21 Şubat-12 Mart 1921|12 Şubat-5 Mart 1920|18-26 Nisan 1920|6-10 Ocak 1921|II. Londra 21 Şubat-12 Mart 1921’dir.
9|15|Londra|II. Londra Konferansı hangi meseleyi görüşmek için toplandı?|Şark Meselesi|Balkan Meselesi|Alman Meselesi|Kıbrıs Meselesi|Şark Meselesi görüşüldü.
9|15|Londra|II. Londra Konferansı’na TBMM nasıl davet edildi?|İtalya aracılığıyla|Doğrudan|İstanbul hükümeti aracılığıyla|Davet edilmedi|TBMM İtalya aracılığıyla davet edildi.
9|16|Dostluk|Moskova Antlaşması hangi tarihte imzalandı?|16 Mart 1921|1 Mart 1921|12 Mart 1921|3 Aralık 1920|Moskova Antlaşması 16 Mart 1921’dedir.
9|16|Dostluk|TBMM’yi resmen tanıyan ilk büyük Avrupa devleti hangisidir?|Sovyet Rusya|Fransa|İtalya|İngiltere|Moskova Antlaşması ile Sovyetler tanıdı.
9|16|Dostluk|Moskova Antlaşması’nın sonuçlarından biri hangisidir?|Doğu sınırlarının güvence altına alınması|Boğazların Rusya’ya verilmesi|Batum’un Türkiye’ye geçmesi|Ermenistan’ın kurulması|Doğu sınırları teminat altına alındı.
9|16|Dostluk|Türk-Afgan Dostluk Antlaşması hangi tarihte imzalandı?|1 Mart 1921|16 Mart 1921|12 Mart 1921|20 Ocak 1921|1 Mart 1921’de imzalandı.
9|16|Dostluk|TBMM’yi resmen tanıyan ilk Müslüman devlet hangisidir?|Afganistan|İran|Mısır|Azerbaycan|Afganistan ilk tanıyan Müslüman devlettir.
9|16|Dostluk|Türk ve Afgan heyetleri nerede karşılaştı?|Moskova|Ankara|Kabil|Londra|Heyetler Moskova’da karşılaştı.
9|16|Dostluk|Afganistan bağımsızlığını hangi yıl kazandı?|1919|1921|1878|1923|Afganistan 1919’da bağımsız oldu.
9|17|İstiklal|İstiklal Marşı hangi tarihte kabul edildi?|12 Mart 1921|23 Nisan 1920|20 Ocak 1921|29 Ekim 1923|12 Mart 1921’de kabul edildi.
9|17|İnönü|II. İnönü Muharebesi hangi tarihler arasında yapıldı?|23 Mart-1 Nisan 1921|6-10 Ocak 1921|10-24 Temmuz 1921|26-30 Ağustos 1922|II. İnönü 23 Mart-1 Nisan 1921’dedir.
9|17|İnönü|II. İnönü’de Yunanlıların zapt ettiği stratejik tepe hangisidir?|Metristepe|Kocatepe|Dumlupınar|Duatepe|Yunanlılar Metristepe’yi aldı.
9|17|İnönü|II. İnönü zaferinden sonra İtalya ne yaptı?|Antalya bölgesinden askerlerini çekme kararı aldı|Yunanistan’a asker gönderdi|İstanbul’u işgal etti|Sevr’i onayladı|İtalya Anadolu’daki macerasından vazgeçti.
9|17|İnönü|II. İnönü’nün sonuçları arasında hangisi vardır?|İngilizlerin Yunanlılara güveninin azalması|Saltanatın kaldırılması|Lozan’ın imzalanması|Musul’un alınması|İngilizlerin Yunan’a güveni azaldı.
9|18|Eskişehir|Eskişehir-Kütahya Muharebeleri hangi tarihte başladı?|10 Temmuz 1921|23 Mart 1921|6 Ocak 1921|23 Ağustos 1921|Yunan genel taarruzu 10 Temmuz 1921’de başladı.
9|18|Eskişehir|Eskişehir-Kütahya Muharebeleri sonunda hangi şehirler düşman eline geçti?|Eskişehir, Afyon, Kütahya|Bursa, Bilecik, İznik|Ankara, Polatlı, Sivrihisar|Uşak, Denizli, Aydın|Eskişehir, Afyon ve Kütahya kaybedildi.
9|18|Eskişehir|Eskişehir-Kütahya Muharebelerinden sonra Türk ordusu nereye çekildi?|Sakarya’nın doğusuna|İzmir’e|Bursa’ya|Kızılırmak’ın batısına|Ordu Sakarya’nın doğusuna çekildi.
9|18|Eskişehir|Eskişehir-Kütahya’da Yunan ordusunun asker sayısı yaklaşık kaçtı?|193.994|116.091|50.700|15.816|Yunan Küçük Asya Ordusu 193.994 kişiydi.
`;
