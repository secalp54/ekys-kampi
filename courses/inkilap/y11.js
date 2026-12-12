// EKYS: medya sitesindeki ATİ101 ünite 13 kopyasıdır (ünite no 11 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 13 · Büyük Zaferin sonuçları: Mudanya ve Lozan. Kaynak: inkilap-tarihi/pdf/ati101_unite13.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 11,
  title: 'Mudanya Mütarekesi ve Lozan Barışı',
  short: 'Mudanya ve Lozan',
  color: '#1F6F8B',
  e: '✒️',
  cards: [
    { id: '13-ingiliz', e: '🇬🇧', t: 'İngiltere neden savaşmak istemedi?', p: 2,
      s: ['Türk ordusu İstanbul’a doğru ilerledi. Bu yüzden İngilizlerle bir **savaş tehlikesi** doğdu.',
          'Ama İngiltere savaşmak istemedi. Çünkü Yunan ordusu artık **kazanamazdı**. **Fransa ve İtalya** da savaşı bırakmıştı.',
          'İngiliz **ekonomisi** yeni bir savaşı kaldıramazdı. Sadece İstanbul işgalinin masrafı bile çok büyüktü.',
          'İngiliz askerlerinin **savaşma isteği** kalmamıştı.',
          'İngiliz halkı, yani **kamuoyu** da savaşı desteklemiyordu.',
          'Üstelik **İspanyol Gribi** cephe gerisinde çok insan öldürüyordu.'],
      q: 'İngiltere’nin Türk ordusuyla yeni bir savaşa girmek istememesinin sebeplerinden biri hangisidir?', a: 'İngiliz ekonomisinin savaş maliyetini kaldıramaması',
      h: 'Para yok, müttefik yok, moral yok, kamuoyu yok, üstelik grip var.' },
    { id: '13-mudanya1', e: '🤝', t: 'Mudanya görüşmeleri', p: 2,
      s: ['Konferans **3 Ekim 1922 Salı** günü saat 15.00’te **Mudanya**’da toplandı.',
          'Yunanistan’ı **General Mazarakis** temsil etti.',
          'Ama Mazarakis masaya oturmadı. Açıktaki bir **gemide** bekledi ve yazılı talimatla bilgi aldı.',
          '**Doğu Trakya**’nın Türklere verilmesi ilke olarak kabul edildi.',
          'Ama **Boğazlar ve İstanbul** konusunda tartışma çıktı. Bu yüzden **5 Ekim**’de ara verildi.',
          'İngilizler konferansta savaşı **Yunanistan kazanmış gibi** davrandı.'],
      q: 'Mudanya’da Yunanistan’ı temsil eden kimdir?', a: 'General Mazarakis',
      h: 'Mazarakis masaya oturmadı, gemide bekledi.' },
    { id: '13-mudanya2', e: '✍️', t: 'Mudanya Mütarekesi (11 Ekim 1922)', p: 3,
      s: ['Mustafa Kemal sert bir uyarı yaptı. Yunan ordusu **Meriç’in batısına** çekilmeliydi.',
          'Çekilmezse **6 Ekim saat 6**’da savaşı durdurma emrini **geri alacaktı**.',
          'Kriz **Fransız diplomatların** çabasıyla aşıldı. **9 Ekim**’de görüşmeler yeniden başladı.',
          '**11 Ekim 1922**’de **Mudanya Mütarekesi** imzalandı. 14-15 Ekim gece yarısı yürürlüğe girdi.',
          '**Doğu Trakya**’yı teslim almak için **Refet Paşa** görevlendirildi.',
          'Böylece Doğu Trakya **silah kullanılmadan**, yani diplomasiyle kazanıldı.'],
      q: 'Doğu Trakya’yı teslim almakla görevlendirilen kimdir?', a: 'Refet Paşa',
      h: 'Mudanya: 3 Ekim başladı, 11 Ekim imza. Doğu Trakya kurşun atmadan geldi.' },
    { id: '13-mudanyasonuc', e: '🏁', t: 'Mudanya’nın sonuçları', p: 4,
      s: ['**Mondros ve Sevr** Anadolu için **geçersiz** oldu.',
          'İngiltere’de **Lloyd George** hükümeti **istifa etti**. Onun doğu politikası çökmüştü.',
          'Milli Mücadele’nin **askeri bölümü** sona erdi.',
          '**İstanbul**’un yönetimi tamamen **TBMM**’ye bırakıldı.',
          'İngiltere o güne kadar TBMM’yi tanımıyordu. Artık **tanımak zorunda** kaldı.'],
      x: ['Mütareke = **ateşkes**. Savaş durur ama barış henüz yoktur.',
          'Antlaşma = **barış**. Savaş resmen biter.'],
      q: 'Mudanya Mütarekesi’nden sonra hangi İngiliz hükümeti istifa etti?', a: 'Lloyd George hükümeti',
      h: 'Mudanya’nın kurbanı Lloyd George oldu: Yunan’a güvendi, kaybetti.' },
    { id: '13-davet', e: '📨', t: 'Neden Lozan? Neden iki davet?', p: 5,
      s: ['TBMM barış görüşmelerinin **20 Ekim**’de **İzmir**’de yapılmasını istedi. Yunanlıların yaptığı yıkımı dünyaya göstermek istiyordu.',
          '**Lord Curzon** bunu reddetti. Ona göre başkan Türk olurdu, **tarafsızlık** bozulurdu, Venizelos da incinirdi.',
          'Müttefikler **13 Kasım 1922**’de İsviçre’nin **Lozan** şehrinde toplanmaya karar verdi.',
          '**27 Ekim**’de TBMM davet aldı. Ama İngiltere **İstanbul hükümetini de** davet ettirdi.',
          'İngiltere’nin amacı şuydu: İki hükümetin **anlaşmazlığından** yararlanmak.',
          'Böylece **Sevr’e yakın** bir antlaşma yaptırmak istiyordu.'],
      q: 'İngiltere Lozan’a İstanbul hükümetini de neden davet etti?', a: 'İki hükümet arasındaki anlaşmazlıktan yararlanıp Sevr’e yakın bir antlaşma yapmak için',
      h: 'İki davet = böl ve yönet. Bu oyun saltanatın sonunu getirdi.' },
    { id: '13-ismet', e: '🎩', t: 'Türk heyeti ve yönerge', p: 7,
      s: ['**Tevfik Paşa**, İstanbul hükümetinin de Lozan’a katılmak istediğini bildirdi.',
          'TBMM’de tartışma çıktı. Türkiye’yi **kim temsil edecekti**?',
          '**İsmet Paşa** heyet başkanı oldu. Çünkü Mudanya’daki **sinir savaşına** dayanmıştı.',
          'Heyete **14 maddelik bir yönerge**, yani talimat verildi. Misak-ı Milli’den **asla taviz** verilmeyecekti.',
          'Özellikle şu konulara dikkat edilecekti: Sınırlar, adalar, **kapitülasyonlar**, azınlıklar ve **Düyun-u Umumiye**.',
          'Güçlük çıkarsa bakanlar kurulundan talimat alınacaktı. Gerekirse görüşme **kesilecekti**.'],
      q: 'Lozan’da Türk heyetinin başkanı kimdir?', a: 'İsmet Paşa',
      h: 'Mudanya’nın sabırlı adamı Lozan’a gitti: İsmet Paşa, 14 maddelik yönerge.' },
    { id: '13-katilim', e: '🌐', t: 'Lozan’a katılanlar', p: 8,
      s: ['Konferansa şu devletler katıldı: Türkiye, **İngiltere**, Fransa, İtalya ve **Yunanistan**.',
          'Japonya, Romanya ve Sırp-Hırvat-Sloven Devleti de katıldı.',
          '**ABD**’nin Roma büyükelçisi **gözlemci** olarak katıldı.',
          'Bazı devletler sadece kendi konularında katıldı: **Sovyetler**, Gürcistan, Ukrayna ve Bulgaristan.',
          'Ticaret ve yerleşme konusunda **Belçika ve Portekiz** de katıldı.',
          'Görüşmeler **Ouchy Şatosunda** yapıldı.'],
      q: 'ABD Lozan’a hangi statüyle katıldı?', a: 'Gözlemci',
      h: 'Lozan = yüzyılların sorunları tek masada. ABD sadece izledi.' },
    { id: '13-birinci', e: '❄️', t: 'Lozan’ın birinci dönemi', p: 9,
      s: ['Konferans **20 Kasım 1922**’de açıldı. İsviçre cumhurbaşkanı ve **Lord Curzon** konuştu.',
          'İtilaf devletleri Lozan’ı **Mondros’un** sonucu sayıyordu. Mudanya’nın sonucu saymıyorlardı.',
          'Bu yüzden hava çok **soğuktu**.',
          'Şu konularda anlaşılamadı: **Batı sınırı ve adalar**, Irak sınırı yani **Musul**, kapitülasyonlar ve mali konular.',
          'Türkiye **Batı Trakya** ve **Ege adalarını** istedi. Ama hiçbir devlet kabul etmedi.'],
      q: 'İtilaf devletlerine göre Lozan neyin sonucuydu?', a: 'Mondros Mütarekesi’nin (Mudanya’nın değil)',
      h: 'Onlar “yenilmiş Osmanlı” gördü, biz “galip Türkiye” idik.' },
    { id: '13-musul', e: '🛢️', t: 'Musul, kapitülasyonlar, borçlar', p: 10,
      s: ['Türkiye **Musul**’u tarihi ve etnik sebeplerle istedi.',
          'İngiltere Musul’u zaten **Mondros’a aykırı** şekilde işgal etmişti.',
          'Musul konusu ertelendi. Barıştan **9 ay sonra** iki ülke kendi arasında çözecekti.',
          '**Kapitülasyonlar** konusunda İtilaf devam etmesini istedi. Hatta **bütün müttefiklerin** yararlanmasını istedi.',
          '**Borçlar** konusunda İtilaf hepsini Türkiye’nin ödemesini istedi.',
          'Türkiye ise sadece **kendi payını** ödemekte direndi.'],
      q: 'Musul meselesinin Lozan’da nasıl çözülmesi kararlaştırıldı?', a: 'Barıştan sonra 9 ay içinde Türkiye ile İngiltere arasında ikili görüşmelerle',
      h: 'Musul Lozan’dan çözümsüz çıktı: “9 ay içinde ikili çözün.”' },
    { id: '13-kesinti', e: '✋', t: '4 Şubat 1923: “Kabul edemem!”', p: 11,
      s: ['Müttefikler **31 Ocak 1923**’te maddeleri verdi. **4 Şubat**’a kadar onay istedi.',
          'Lord Curzon şöyle dedi: “**Ben bu doğuluları bilirim.** Pazarlık ederler ama sonunda dediğinize gelirler.”',
          '4 Şubat’ta **İsmet Paşa** cevap verdi: “Önerilen bu anlaşmayı **kabul edemem**.”',
          'Birinci dönem **hiçbir şey imzalanmadan** dağıldı.',
          '**23 Nisan 1923**’te görüşmeler yeniden başladı.',
          'İngiltere bu kez **Horace Rumbold**’u gönderdi.'],
      x: ['1. dönem İngiliz temsilcisi: **Lord Curzon**. 20 Kasım 1922 ile 4 Şubat 1923 arası.',
          '2. dönem İngiliz temsilcisi: **Horace Rumbold**. 23 Nisan ile 24 Temmuz 1923 arası.'],
      q: 'Lozan’ın birinci dönemi neden dağıldı?', a: 'İsmet Paşa Misak-ı Milli’den taviz vermeyerek önerilen anlaşmayı kabul etmedi',
      h: 'Curzon “gelirler” dedi, İsmet “gelmem” dedi. 4 Şubat’ta masa dağıldı.' },
    { id: '13-imza', e: '📜', t: 'Lozan Barış Antlaşması (24 Temmuz 1923)', p: 12,
      s: ['Çalışmalar **17 Temmuz**’a kadar sürdü.',
          '**Lozan Barış Antlaşması** **24 Temmuz 1923**’te imzalandı.',
          'Antlaşmada **143 madde** ve **beş bölüm** vardı.',
          'TBMM antlaşmayı **23 Ağustos 1923**’te onayladı.'],
      q: 'Lozan Barış Antlaşması kaç maddeden oluşur?', a: '143',
      h: 'Lozan: 24 Temmuz 1923, 143 madde, 23 Ağustos’ta TBMM onayı.' },
    { id: '13-sinir', e: '🏝️', t: 'Lozan: adalar', p: 12,
      s: ['**Gökçeada, Bozcaada** ve **Tavşan Adası** Türkiye’ye verildi.',
          'Sebebi şuydu: Bu adalar **Çanakkale’nin güvenliği** için önemliydi.',
          'Diğer Kuzey Ege adaları **Yunanistan**’a verildi.',
          'Ama Yunanistan bu adalarda **asker ve silah** bulunduramayacaktı.',
          '**Rodos ve On İki Ada** İtalya’ya bırakıldı.'],
      x: ['Türkiye’ye kalan adalar: **G**ökçeada, **B**ozcaada, **T**avşan Adası.'],
      q: 'Lozan’la Türkiye’ye bırakılan adalar hangileridir?', a: 'Gökçeada, Bozcaada ve Tavşan Adası',
      h: 'Çanakkale’nin ağzındaki üç ada bizde; On İki Ada İtalya’da.' },
    { id: '13-sinir2', e: '🗺️', t: 'Lozan: güney sınırları', p: 12,
      s: ['**Suriye sınırı** Ankara İtilafnamesindeki gibi kaldı.',
          '**Caber Kalesi** Türkiye’nin malı sayıldı. Burada **Süleyman Şah’ın mezarı** vardır.',
          '**Irak sınırı**, yani Musul sorunu çözülemedi.',
          'Türkiye **Kıbrıs, Mısır** ve Sudan üzerindeki haklarından vazgeçti.'],
      q: 'Lozan’a göre Süleyman Şah’ın mezarının bulunduğu yer hangisidir?', a: 'Caber Kalesi',
      h: 'Suriye sınırı Ankara İtilafnamesi gibi; Caber Kalesi bizim; Musul çözülemedi.' },
    { id: '13-bogaz', e: '⚓', t: 'Lozan: Boğazlar ve kapitülasyonlar', p: 13,
      s: ['Boğazların kıyılarında askersiz bölgeler kuruldu. Çanakkale’de sahilden **20 km**, İstanbul Boğazının iki yakasında **15 km**.',
          'Savaş tehlikesi olursa bu bölge **silahlandırılabilirdi**.',
          'Boğazların yönetimi bir **komisyona** bırakıldı. Bu komisyon **Milletler Cemiyetinin** denetimindeydi. Başkanı Türk’tü.',
          'Bu yüzden Türkiye Boğazlarda **tam hâkimiyet** kuramadı.',
          '**Kapitülasyonlar** tamamen kaldırıldı.',
          'Sadece gümrük tarifesi **1929**’a kadar değişmeyecekti. Sebebi bir ticaret sözleşmesiydi.'],
      q: 'Lozan’a göre Boğazların yönetimi kime bırakıldı?', a: 'Milletler Cemiyeti denetimindeki bir komisyona',
      h: 'Boğazlar yarım kaldı (komisyon); kapitülasyonlar tam bitti.' },
    { id: '13-azinlik', e: '👥', t: 'Lozan: azınlıklar, borçlar, tazminat', p: 15,
      s: ['Bütün azınlıklar **Türk vatandaşı** sayıldı. Böylece Avrupa’nın **iç işlerimize karışması** önlendi.',
          'Bir **nüfus mübadelesi** yapıldı. İstanbul dışındaki Rumlar Yunanistan’a gitti.',
          'Yunanistan’daki Türkler de Anadolu’ya geldi. Ama **Batı Trakya** Türkleri yerinde kaldı.',
          'Türkiye borçlardan sadece kendi payını ödeyecekti. Bu pay **15 milyon altın liraydı**.',
          'Türkiye bu borcu **37 yılda** ödemeyi kabul etti. Borç **1954**’te bitti.',
          'Türkiye ağır tazminat isteklerinden vazgeçti. Yunanistan’dan tazminat olarak **Karaağaç Köyü** alındı.'],
      x: ['Mübadele = **karşılıklı değiş tokuş**. Burada insanların yer değiştirmesi demektir.',
          'Düyun-u Umumiye = **Genel Borçlar** İdaresi. 1881’de kurulmuştu.'],
      q: 'Lozan’da Yunanistan’dan savaş tazminatı olarak ne alındı?', a: 'Meriç’in batısındaki Karaağaç Köyü',
      h: 'Tazminat = Karaağaç. Borç = 15 milyon altın, 37 yıl, 1954’te bitti.' },
    { id: '13-onem', e: '⭐', t: 'Lozan’ın önemi', p: 16,
      s: ['Türk milleti Sevr’i kabul etmedi. Sevr bir **idam fermanı** gibiydi.',
          'Türkiye Lozan’da masaya **galip devlet** olarak oturdu.',
          'Osmanlı’nın **yüzyıllık sorunları** çözüldü. **Kapitülasyonlar** kalktı.',
          'Borçlar bir düzene bağlandı. Bu yüzden **ekonomik ve siyasi baskı** bitti.',
          'Sınırlar kesinleşti. Böylece **Anadolu’yu parçalama** oyunları sona erdi.'],
      q: 'Lozan’ın önemi bakımından hangisi doğrudur?', a: 'Türkiye masaya galip devlet olarak oturdu ve kapitülasyonlar kaldırıldı',
      h: 'Sevr = idam fermanı, Lozan = tapu senedi.' },
    { id: '13-lehaleyh', e: '⚖️', t: 'Lehine, aleyhine, çözülemeyen', p: 18,
      s: ['Lozan’ın bazı sonuçları Türkiye’nin **aleyhine**, yani zararınaydı.',
          'Bunlar şunlardı: Suriye sınırı yani **Hatay**, Boğazlar, Patrikhane ve Adalar.',
          'Bazı sonuçlar ise Türkiye’nin **lehineydi**, yani yararınaydı.',
          'Bunlar şunlardı: **Kapitülasyonlar**, Ermeni yurdu, azınlıklar, savaş tazminatı ve Osmanlı borçları.',
          'İstanbul’un boşaltılması ve yabancı okullar da lehine olan konulardı.',
          '**Musul** ise çözülemedi.'],
      x: ['✅ Lehine örnek: **Kapitülasyonlar** kaldırıldı.',
          '❌ Aleyhine örnek: **Hatay** Suriye tarafında kaldı.',
          '⏳ Çözülemeyen: **Musul**.'],
      q: 'Lozan’da çözülemeyen mesele hangisidir?', a: 'Musul',
      h: 'Aleyhe dört: Hatay, Boğazlar, Patrikhane, Adalar. Çözülemeyen bir: Musul.' }
  ],
  timeline: [
    [1922.75, '3 Ekim 1922', 'Mudanya Konferansı başladı'],
    [1922.77, '11 Ekim 1922', 'Mudanya Mütarekesi imzalandı'],
    [1922.79, '15 Ekim 1922', 'Mudanya yürürlüğe girdi'],
    [1922.82, '27 Ekim 1922', 'Lozan’a iki davet'],
    [1922.88, '20 Kasım 1922', 'Lozan Konferansı açıldı'],
    [1923.08, '31 Ocak 1923', 'Müttefikler taslağı verdi'],
    [1923.09, '4 Şubat 1923', 'İsmet Paşa reddetti, görüşmeler kesildi'],
    [1923.31, '23 Nisan 1923', 'Lozan görüşmeleri yeniden başladı'],
    [1923.56, '24 Temmuz 1923', 'Lozan Barış Antlaşması imzalandı'],
    [1923.64, '23 Ağustos 1923', 'TBMM Lozan’ı onayladı'],
  ],
  pairs: [
    ['Mazarakis', 'Yunan temsilcisi (Mudanya)'], ['Refet Paşa', 'Doğu Trakya’yı teslim aldı'], ['Lord Curzon', 'Lozan 1. dönem'],
    ['Horace Rumbold', 'Lozan 2. dönem'], ['İsmet Paşa', 'Türk heyeti başkanı'], ['Karaağaç', 'Savaş tazminatı'],
    ['Musul', 'Çözülemedi'], ['Hatay', 'Aleyhe çözüldü'], ['Caber Kalesi', 'Süleyman Şah’ın mezarı'], ['143', 'Lozan’ın madde sayısı'],
  ],
};

export const rows = `
11|2|Mudanya|İngiltere’nin Türk ordusuyla yeni bir savaşa girmek istememesinin sebepleri arasında hangisi yoktur?|Yunan ordusunun İstanbul’u alması|İngiliz ekonomisinin savaşı kaldıramaması|Fransa ve İtalya’nın savaşa son vermesi|İspanyol Gribinin çok ölüme yol açması|Yunan ordusu artık zafer kazanamazdı.
11|2|Mudanya|İngiltere’nin savaşmak istememesinde rol oynayan salgın hangisidir?|İspanyol Gribi|Veba|Kolera|Tifüs|İspanyol Gribi cephe gerisinde çok ölüme yol açtı.
11|2|Mudanya|Mudanya Konferansı hangi tarihte toplandı?|3 Ekim 1922|11 Ekim 1922|9 Eylül 1922|20 Kasım 1922|3 Ekim Salı saat 15.00’te toplandı.
11|3|Mudanya|Mudanya’da Yunanistan’ı temsil eden kimdir?|General Mazarakis|Venizelos|Rumbold|Hrisantos|General Mazarakis temsil etti.
11|3|Mudanya|General Mazarakis görüşmeleri nasıl takip etti?|Mudanya açıklarındaki gemiden yazılı talimatlarla|Masaya oturarak|Atina’dan telefonla|Hiç takip etmedi|Görüşmelere katılmadı, gemiden takip etti.
11|3|Mudanya|Mudanya’da prensip olarak hangi konuda anlaşıldı?|Doğu Trakya’nın Türklere bırakılması|Musul’un Türkiye’ye verilmesi|Boğazların Türk hâkimiyetine geçmesi|Kapitülasyonların kaldırılması|Doğu Trakya’nın Türklere bırakılması kabul edildi.
11|3|Mudanya|Mudanya’da 5 Ekim’de ara verilmesine yol açan konu nedir?|Boğazlar ve İstanbul’un barışa kadarki statüsü|Musul|Ermeni yurdu|Tazminat|Boğazlar ve İstanbul tartışma yarattı.
11|3|Mudanya|Mustafa Kemal Yunan ordusu nereye çekilmezse harekâtı durdurma emrini geri çekeceğini açıkladı?|Meriç Nehri’nin batısına|Sakarya’nın doğusuna|Kızılırmak’ın batısına|Ege adalarına|Yunan ordusu Meriç’in batısına çekilmeliydi.
11|4|Mudanya|Mudanya’daki kriz kimlerin çabasıyla aşıldı?|Fransız diplomatların|İtalyan diplomatların|Amerikan diplomatların|Sovyet diplomatların|Kriz Fransız diplomatların mücadelesiyle aşıldı.
11|4|Mudanya|Mudanya Mütarekesi hangi tarihte imzalandı?|11 Ekim 1922|3 Ekim 1922|15 Ekim 1922|24 Temmuz 1923|11 Ekim 1922’de imzalandı.
11|4|Mudanya|Mudanya Mütarekesi hangi tarihte yürürlüğe girdi?|14-15 Ekim gece yarısı|11 Ekim|3 Ekim|1 Kasım|14-15 Ekim gece yarısından itibaren yürürlüğe girdi.
11|4|Mudanya|Doğu Trakya’yı teslim almakla görevlendirilen kimdir?|Refet Paşa|İsmet Paşa|Fevzi Paşa|Kazım Karabekir|Refet Paşa görevlendirildi.
11|4|Mudanya|Doğu Trakya nasıl kazanıldı?|Silah kullanılmadan, diplomasi yoluyla|Büyük bir savaşla|Halkoylamasıyla|Satın alınarak|Mudanya ile diplomasi yoluyla kazanıldı.
11|5|Mudanya|Mudanya Mütarekesi’nin sonuçları arasında hangisi yoktur?|Saltanatın kaldırılması|Mondros ve Sevr’in Anadolu için geçersiz olması|Lloyd George hükümetinin istifası|İstanbul yönetiminin TBMM’ye bırakılması|Saltanat daha sonra (1 Kasım 1922) kaldırıldı.
11|5|Mudanya|Mudanya Mütarekesi ile Milli Mücadele’nin hangi safhası sona erdi?|Askeri safhası|Siyasi safhası|Ekonomik safhası|Kültürel safhası|Askeri safha sona erdi.
11|5|Lozan|TBMM barış görüşmelerinin nerede yapılmasını istedi?|İzmir|Ankara|İstanbul|Lozan|TBMM İzmir’i önerdi.
11|5|Lozan|TBMM barış görüşmelerinin İzmir’de yapılmasını neden istedi?|Yunanlıların yaptığı yıkımı dünyaya göstermek için|İzmir başkent olduğu için|İngiltere önerdiği için|Ulaşım kolay olduğu için|Yunan mezalimini göstermek istedi.
11|6|Lozan|Konferansın İzmir’de yapılmasını reddeden kimdir?|Lord Curzon|Lloyd George|Rumbold|Venizelos|Lord Curzon reddetti.
11|6|Lozan|Lord Curzon’un İzmir’i reddetme gerekçelerinden biri hangisidir?|Başkanın Türk olacağı ve bunun tarafsızlığa aykırı olacağı|İzmir’in küçük olması|Salgın olması|İzmir’in uzak olması|Tarafsızlık ve Venizelos’un incinmesi gerekçe gösterildi.
11|6|Lozan|Müttefikler barış konferansının hangi tarihte nerede yapılmasına karar verdi?|13 Kasım 1922, Lozan|20 Ekim 1922, İzmir|3 Ekim 1922, Mudanya|18 Ocak 1919, Paris|13 Kasım 1922’de Lozan’da yapılacaktı.
11|6|Lozan|Lozan Konferansı boyunca görüşmelere ev sahipliği yapan yer neresidir?|Ouchy Şatosu|Versay Sarayı|Yıldız Sarayı|Lausanne Palace Oteli|Görüşmeler Ouchy Şatosu’nda yapıldı.
11|6|Lozan|TBMM Lozan davetini hangi tarihte aldı?|27 Ekim 1922|13 Kasım 1922|11 Ekim 1922|20 Kasım 1922|27 Ekim 1922’de davet aldı.
11|6|Lozan|Lozan’a TBMM’nin yanında hangi hükümet de davet edildi?|İstanbul hükümeti|Yunan hükümeti|Ermeni hükümeti|Kürt hükümeti|İngiliz politikasıyla İstanbul hükümeti de davet edildi.
11|6|Lozan|İngiltere’nin iki hükümeti birden davet etmesinin amacı nedir?|Anlaşmazlıktan yararlanıp Sevr’e yakın bir antlaşma yapmak|Türkiye’yi güçlendirmek|Barışı hızlandırmak|Saltanatı korumak için padişahı ödüllendirmek|İki hükümeti birbirine düşürmek istedi.
11|7|Lozan|İstanbul hükümeti adına Lozan’a katılmak istediğini bildiren sadrazam kimdir?|Tevfik Paşa|Damat Ferit|Ali Rıza Paşa|Salih Paşa|Tevfik Paşa telgraflarla bunu bildirdi.
11|7|Lozan|İsmet Paşa’nın Lozan’a heyet başkanı olarak seçilmesinin sebebi nedir?|Mudanya’daki sinir harbine iyi dayanması ve tutarlı olması|Osmanlı diplomatı olması|İngilizce bilmesi|Padişahın önermesi|Mudanya’daki başarısı etkili oldu.
11|8|Lozan|Lozan’a katılan devletler arasında hangisi yoktur?|Almanya|İngiltere|Romanya|Japonya|Almanya katılmadı.
11|8|Lozan|Lozan’a gözlemci olarak katılan devlet hangisidir?|ABD|Sovyetler Birliği|Belçika|Bulgaristan|ABD’nin Roma büyükelçisi gözlemci oldu.
11|8|Lozan|Lozan’a ticaret ve yerleşme konularında katılan devletler hangileridir?|Belçika ve Portekiz|Gürcistan ve Ukrayna|Romanya ve Japonya|İran ve Afganistan|Belçika ve Portekiz bu konularda katıldı.
11|8|Lozan|Lozan’a giden Türk heyetine kaç maddelik yönerge verildi?|14|23|143|5|14 maddelik yönerge verildi.
11|8|Lozan|Türk heyetine verilen yönergenin temel ilkesi nedir?|Misak-ı Milli’den asla taviz verilmemesi|Her şartın kabul edilmesi|Musul’dan vazgeçilmesi|Boğazların verilmesi|Misak-ı Milli’den taviz verilmeyecekti.
11|9|Lozan|Lozan Konferansı hangi tarihte açıldı?|20 Kasım 1922|13 Kasım 1922|24 Temmuz 1923|23 Nisan 1923|20 Kasım 1922’de açıldı.
11|9|Lozan|İtilaf devletlerine göre Lozan neyin sonucuydu?|Mondros Mütarekesi’nin|Mudanya Mütarekesi’nin|Sevr Antlaşması’nın|Büyük Zafer’in|Onlar Lozan’ı Mondros’un sonucu sayıyordu.
11|9|Lozan|Türkiye Lozan’da nüfus yapısı sebebiyle hangi bölgeyi istedi?|Batı Trakya|Kıbrıs|Rodos|Halep|Batı Trakya’nın da dahil edilmesini istedi.
11|10|Lozan|Lozan’da sınırlar konusunda en çok tartışılan mesele hangisidir?|Musul|Hatay|Kars|Edirne|Türkiye-Irak sınırı yani Musul en çok tartışıldı.
11|10|Lozan|Türkiye Musul’u hangi gerekçelerle istedi?|Tarihi ve etnik nedenlerle|Petrol bulunduğu için|Denize kıyısı olduğu için|Sovyetler istediği için|Musul’da önemli Türk nüfusu vardı.
11|10|Lozan|İngiltere Musul’u nasıl işgal etmişti?|Mondros’a aykırı bir şekilde|Sevr’e göre|Halkoylamasıyla|Satın alarak|Musul Mondros’a aykırı işgal edilmişti.
11|10|Lozan|İtilaf devletleri kapitülasyonlar konusunda ne istiyordu?|Devam etmesini ve tüm müttefiklerin yararlanmasını|Tamamen kalkmasını|Sadece İngiltere’ye verilmesini|Türkiye’nin karar vermesini|Kapitülasyonların sürmesini istediler.
11|10|Lozan|Türk heyeti Osmanlı borçları konusunda ne istedi?|Sadece Türkiye’ye düşen payın ödenmesini|Hiç borç ödenmemesini|Tüm borcun ödenmesini|Borçların İngiltere’ye devrini|Türkiye kendi payını ödemekte direndi.
11|11|Lozan|Müttefikler anlaşma maddelerini Türk heyetine hangi tarihte teslim etti?|31 Ocak 1923|4 Şubat 1923|20 Kasım 1922|23 Nisan 1923|31 Ocak 1923’te teslim ettiler.
11|11|Lozan|“Ben bu doğuluları bilirim, pazarlık ederler ama en sonunda dediğinize gelirler.” sözü kime aittir?|Lord Curzon|Lloyd George|Horace Rumbold|Venizelos|Lord Curzon böyle demişti.
11|11|Lozan|Lozan’ın birinci dönemi hangi tarihte dağıldı?|4 Şubat 1923|31 Ocak 1923|23 Nisan 1923|17 Temmuz 1923|4 Şubat’ta anlaşma imzalanmadan dağıldı.
11|11|Lozan|“Önerilen bu anlaşmayı kabul edemem.” diyen kimdir?|İsmet Paşa|Mustafa Kemal|Rauf Bey|Tevfik Paşa|İsmet Paşa Misak-ı Milli’den taviz vermedi.
11|11|Lozan|Lozan görüşmeleri hangi tarihte yeniden başladı?|23 Nisan 1923|4 Şubat 1923|24 Temmuz 1923|20 Kasım 1922|23 Nisan 1923’te yeniden başladı.
11|11|Lozan|Lozan’ın ikinci döneminde İngiltere’yi kim temsil etti?|Horace Rumbold|Lord Curzon|Lloyd George|Calthorpe|İngiltere Horace Rumbold’u gönderdi.
11|12|Lozan|Lozan Barış Antlaşması hangi tarihte imzalandı?|24 Temmuz 1923|23 Ağustos 1923|29 Ekim 1923|11 Ekim 1922|24 Temmuz 1923’te imzalandı.
11|12|Lozan|Lozan Antlaşması kaç madde ve kaç bölümden oluşur?|143 madde, beş bölüm|440 madde, on bölüm|23 madde, bir bölüm|50 madde, üç bölüm|143 madde ve beş bölümdür.
11|12|Sınır|Lozan ile Türkiye’ye bırakılan adalar arasında hangisi yoktur?|Midilli|Gökçeada|Bozcaada|Tavşan Adası|Midilli Yunanistan’a bırakıldı.
11|12|Sınır|Gökçeada, Bozcaada ve Tavşan Adası neden Türkiye’ye bırakıldı?|Çanakkale Boğazı’nın güvenliği için|Nüfusları Türk olduğu için|Petrol bulunduğu için|İtalya istediği için|Çanakkale’nin güvenliği için Türkiye’ye bırakıldı.
11|12|Sınır|Lozan’a göre Yunanistan’a bırakılan Kuzey Ege adaları için hangisi doğrudur?|Yunanistan burada asker ve silah bulunduramaz|Tamamen silahlandırılabilir|İtalya’ya devredilecektir|Ortak yönetilecektir|Adalarda asker ve silah bulunduramaz.
11|12|Sınır|Rodos ve On İki Ada Lozan’da kime bırakıldı?|İtalya|Yunanistan|Türkiye|İngiltere|Rodos ve On İki Ada İtalya’ya bırakıldı.
11|12|Sınır|Lozan’da Türkiye-Suriye sınırı nasıl belirlendi?|1921 Ankara İtilafnamesi’ndeki gibi bırakıldı|Yeni bir halkoylamasıyla|Misak-ı Milli’ye göre|Sevr’e göre|Ankara İtilafnamesi sınırı korundu.
11|13|Sınır|Süleyman Şah’ın mezarının bulunduğu yer hangisidir?|Caber Kalesi|Ouchy Şatosu|Karaağaç|Metristepe|Caber Kalesi Türkiye’nin malı olarak kaldı.
11|13|Sınır|Lozan’a göre Türkiye hangi yerler üzerindeki haklarından vazgeçti?|Kıbrıs, Mısır ve Sudan|Musul, Kerkük ve Hatay|Batı Trakya ve Midilli|Kars ve Ardahan|Kıbrıs, Mısır ve Sudan’dan vazgeçildi.
11|13|Boğazlar|Lozan’a göre Çanakkale’de sahilden içeri kaç km’lik alan askerden arındırıldı?|20 km|15 km|50 km|5 km|Çanakkale’de 20 km, İstanbul’da 15 km.
11|13|Boğazlar|Lozan’a göre İstanbul Boğazı’nın iki yakasında kaç km’lik alan askerden arındırıldı?|15 km|20 km|30 km|10 km|İstanbul Boğazı’nda 15 km askerden arındırıldı.
11|14|Boğazlar|Lozan’a göre Boğazların yönetimi kime bırakıldı?|Milletler Cemiyeti denetimindeki bir komisyona|Türkiye’ye|İngiltere’ye|Sovyetlere|Uluslararası bir komisyona bırakıldı.
11|14|Boğazlar|Boğazlar komisyonunun başkanı kim olacaktı?|Bir Türk|Bir İngiliz|Bir Fransız|Bir İtalyan|Komisyonun başkanı Türk olacaktı.
11|14|Kapitülasyon|Lozan’da kapitülasyonlar ne oldu?|Her türlü sonuçlarıyla birlikte kaldırıldı|Devam etti|Sadece İngiltere için kaldı|Askıya alındı|Kapitülasyonlar tamamen kaldırıldı.
11|14|Kapitülasyon|Lozan’a göre gümrük tarifelerinde hangi yıla kadar değişiklik yapılamayacaktı?|1929|1923|1936|1954|Ticaret sözleşmesi nedeniyle 1929’a kadar değişiklik yoktu.
11|15|Azınlık|Lozan’a göre Türkiye’deki azınlıkların durumu nedir?|Türk vatandaşı kabul edildiler|Avrupa’nın korumasına verildiler|Ayrı devlet kurdular|Sürgün edildiler|Azınlıklar Türk vatandaşı sayıldı.
11|15|Azınlık|Lozan’a göre hangi Rumlar Yunanistan’a gönderilecekti?|İstanbul dışında yaşayan bütün Rumlar|İstanbul’daki Rumlar|Sadece Ege’deki Rumlar|Hiçbiri|İstanbul dışındaki Rumlar mübadeleye tabi tutuldu.
11|15|Azınlık|Yunanistan’daki hangi Türkler mübadele dışında tutuldu?|Batı Trakya Türkleri|Girit Türkleri|Atina Türkleri|Selanik Türkleri|Batı Trakya’daki Türkler hariç tutuldu.
11|15|Borç|Düyun-u Umumiye İdaresi hangi yıl kuruldu?|1881|1923|1854|1908|1881’de kuruldu.
11|15|Borç|Türkiye kendi payına düşen borcu ne kadardı?|15 milyon altın lira|143 milyon altın lira|2 milyar frank|1 milyon sterlin|15 milyon altın lira borç Türkiye’ye düştü.
11|15|Borç|Türkiye Osmanlı borcunu hangi yıla kadar ödedi?|1954|1929|1938|1923|Borç 1954’e kadar ödendi.
11|16|Tazminat|İsmet Paşa savaş tazminatı konusunda ne savundu?|Türkiye galip olduğu için tazminat ödemeyeceğini, Yunanistan’ın ödemesi gerektiğini|Türkiye’nin tazminat ödemesini|Tazminatın İngiltere’ye ödenmesini|Konunun ertelenmesini|Galip devlet tazminat ödemezdi.
11|16|Tazminat|Lozan’da Yunanistan’dan savaş tazminatı olarak ne alındı?|Karaağaç Köyü|Midilli Adası|Batı Trakya|Selanik|Meriç’in batısındaki Karaağaç alındı.
11|16|Önem|Lozan’da Türkiye masaya hangi statüde oturdu?|Galip devlet|Yenik devlet|Gözlemci|Manda yönetimi|Türkiye galip devlet statüsündeydi.
11|17|Önem|Lozan’ın Türk tarihi bakımından önemi hangisidir?|Osmanlı’nın asırlardan beri gelen sorunlarının çözülmesi|Saltanatın güçlenmesi|Kapitülasyonların genişlemesi|Musul’un kesin olarak alınması|Asırlık sorunlar çözüldü.
11|18|Önem|Lozan’da Türkiye’nin aleyhine çözülen meseleler arasında hangisi vardır?|Hatay (Suriye sınırı)|Kapitülasyonlar|Savaş tazminatı|Osmanlı borçları|Hatay Suriye tarafında kaldı.
11|18|Önem|Lozan’da Türkiye’nin lehine çözülen meseleler arasında hangisi vardır?|Kapitülasyonlar|Boğazlar|Patrikhane|Adalar|Kapitülasyonların kaldırılması lehe çözüldü.
11|18|Önem|Lozan’da çözülemeyen mesele hangisidir?|Musul|Hatay|Boğazlar|Batı Trakya|Musul sorunu çözülemedi.
11|18|Önem|Lozan TBMM tarafından hangi tarihte onaylandı?|23 Ağustos 1923|24 Temmuz 1923|29 Ekim 1923|23 Nisan 1923|TBMM 23 Ağustos 1923’te onayladı.
`;
