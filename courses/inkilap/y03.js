// EKYS: medya sitesindeki ATİ101 ünite 5 kopyasıdır (ünite no 3 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 5 · Mondros Mütarekesi ve Mustafa Kemal Paşa’nın İstanbul günleri. Kaynak: inkilap-tarihi/pdf/ati101_unite5.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Mondros Mütarekesi ve Samsun’a Çıkış',
  short: 'Mondros',
  color: '#7A3B3B',
  e: '📝',
  cards: [
    { id: '5-surec', e: '🧨', t: 'Mondros’a giden süreç', p: 4,
      s: ['1918 yazından itibaren İttifak devletleri güç kaybetti. **Bulgar cephesi** çöktü.',
          'Bulgaristan **Selanik Mütarekesi** ile savaştan çekildi. Artık Trakya’yı savunacak asker kalmadı.',
          'Bu yüzden **İstanbul** işgal tehlikesine girdi.',
          'Cemil Bilsel’e göre 4 yıllık dünya savaşında **30 milyon** kişi öldü ya da yaralandı. Ölenler 11 milyonu geçti.',
          'Osmanlı 6.162.778 km² toprak kaybetti. Bu, bugünkü Türkiye’nin yaklaşık **7,5 katıdır**.',
          'Bu topraklarda **52 devlet** kuruldu. OPEC’in 13 üyesinden 8’i bu topraklardadır.'],
      x: ['52 devlet: Balkanlarda 16, Kafkaslarda 4, Ortadoğu’da 16, **Afrika’da 16**.',
          'Karşılaştırma: 22 yıllık Napolyon savaşlarında **3 milyon** kişi ölüp yaralandı.'],
      q: 'I. Dünya Savaşı sonunda Osmanlı topraklarında kaç bağımsız devlet kuruldu?', a: '52',
      h: '52 devlet = 16+4+16+16. Kaybedilen toprak = 7,5 Türkiye.' },
    { id: '5-heyet', e: '🧑‍✈️', t: 'Mütareke heyeti', p: 4,
      s: ['Talat Paşa istifa etti. **11 Ekim 1918**’de **Ahmet İzzet Paşa** sadrazam oldu.',
          'Esir İngiliz General **Townshend**, İngiliz Amiral **Calthorpe** ile aracılık yapmayı teklif etti.',
          'Padişah heyete Damat Ferit’i, hükümet Nurettin Paşa’yı istedi. İkisi de olmadı.',
          'Heyetin başkanı Bahriye Nazırı **Rauf Bey** oldu. Rauf Bey’in soyadı Orbay’dır.',
          'Heyetin üyeleri Reşat Hikmet, Yarbay Sadullah ve Ali Fuat Türkgeldi’ydi.',
          'Padişahın isteği şuydu: **saltanat ve halifelik** korunsun. Bazı bölgelere **özerklik** verilebilir.'],
      q: 'Mondros’a giden Osmanlı heyetinin başkanı kimdir?', a: 'Bahriye Nazırı Rauf (Orbay) Bey',
      h: 'Rauf = Mondros’un imzacısı. Townshend (Kût esiri) arabulucu, Calthorpe karşı taraf.' },
    { id: '5-imza', e: '🚢', t: 'Mondros imzalanıyor', p: 5,
      s: ['Heyet **26 Ekim 1918**’de **Limni Adası**’ndaki Mondros limanına vardı.',
          'Görüşmeler bir İngiliz savaş gemisinde yapıldı: **H.M.S. Agamemnon**. İtilaf adına **Amiral Calthorpe** konuştu.',
          'Calthorpe şöyle dedi: **İlk dört madde** değiştirilemez.',
          '**30 Ekim 1918**’de **25 maddelik** mütareke imzalandı.',
          'Mondros, barış yapılana kadar sürecek bir ateşkesti. Bu yüzden bir **ön barış** sayılır.'],
      x: ['Kısa mütareke: 24-48 saat sürer. Yaralılar toplanır, sonra savaş devam eder.',
          'Uzun mütareke, örneğin Mondros: **barış antlaşmasına kadar** sürer. Bu yüzden ön barıştır.'],
      q: 'Mondros Mütarekesi hangi gemide imzalandı?', a: 'H.M.S. Agamemnon',
      h: '30 Ekim 1918, 25 madde, Agamemnon gemisi, Limni adası. “30-25-A-L.”' },
    { id: '5-maddeler', e: '📜', t: 'Mondros’un ağır maddeleri', p: 6,
      s: ['**1. madde**: Çanakkale ve Karadeniz **Boğazları** işgal edilecek.',
          '**5. madde**: Düzeni korumaya yetecek asker dışında **ordu terhis** edilecek. Terhis, askeri evine göndermek demektir.',
          '**6. madde**: **Savaş gemileri** teslim edilecek.',
          '**7. madde**: İtilaf devletleri kendilerini tehlikede görürse **istedikleri yeri** işgal edebilecek.',
          'En tehlikeli maddeler **7. ve 24. maddelerdir**. Bunlar bütün ülkeyi işgale açtı.'],
      x: ['7. madde: “**Nereyi istersem** işgal ederim” maddesi.',
          '24. madde: “**Altı vilayette** karışıklık olursa işgal ederim” maddesi.'],
      q: 'Mondros’un hangi maddesi müttefiklere herhangi bir stratejik noktayı işgal hakkı verdi?', a: '7. madde',
      h: '7 = her yere anahtar. 24 = doğunun altı ili. 1 = Boğazlar. 5 = ordu dağıt.' },
    { id: '5-maddeler2', e: '📡', t: 'Ulaşım, haberleşme ve doğu', p: 7,
      s: ['**10. madde**: **Toros Tünelleri** işgal edilecek. Bu tüneller Orta Anadolu’yu Akdeniz’e bağlıyordu.',
          '**15. madde**: Bütün **demiryollarına** İtilaf kontrol subayları konacak.',
          '**12. madde**: Hükümetinkiler dışındaki **telsiz ve telgraf** hatları İtilaf kontrolüne geçecek.',
          'Atatürk’e “Zaferi nasıl kazandınız?” diye sorulmuş. O da **“Telgraf hatlarıyla”** demiş.',
          '24. madde: Doğudaki **altı vilayette** karışıklık çıkarsa buralar işgal edilebilecek. Amaç bir **Ermeni devleti** kurmaktı.'],
      x: ['Altı vilayet, yani **Vilayat-ı Sitte**: Erzurum, Van, Elazığ, Sivas, Bitlis, Diyarbakır.'],
      q: 'Mondros’un 24. maddesi hangi bölgeyle ilgilidir?', a: 'Doğudaki altı vilayet (Vilayat-ı Sitte)',
      h: 'Altı vilayet: “EVE SıBıDı” (Erzurum, Van, Elazığ, Sivas, Bitlis, Diyarbakır).' },
    { id: '5-rauf', e: '😊', t: 'Rauf Bey’in iyimserliği', p: 8,
      s: ['Halk mütarekeye **sevindi**. Çünkü savaş bitmişti.',
          'Rauf Bey, Calthorpe’un kendisine verdiği **sözlere** güvendi.',
          'Halka İstanbul’a **düşman askeri çıkmayacağını** söyledi.',
          'Ona göre bu mütareke ile devletin bağımsızlığı ve saltanat **kurtarılmıştı**.',
          'Oysa mütareke aslında bir **teslim belgesiydi**. Sonunda **Sevr**’e götürdü.'],
      q: 'Rauf Bey Mondros Mütarekesi’ni kamuoyuna nasıl sundu?', a: 'Büyük bir başarı olarak; İstanbul’a düşman askeri çıkmayacağını söyleyerek',
      h: 'Rauf mutlu döndü, 13 gün sonra 61 düşman gemisi İstanbul’daydı.' },
    { id: '5-mk', e: '⚡', t: 'Mustafa Kemal’in tepkisi', p: 8,
      s: ['Mütarekenin imzalandığı gün Mustafa Kemal **Yıldırım Orduları Grup Komutanı** oldu.',
          'Bu görevi **Adana**’da **Liman von Sanders**’ten devraldı.',
          'Ona göre devlet kendini **kayıtsız şartsız** düşmana teslim ediyordu.',
          'İstanbul’a uyarı **telgrafları** çekti. Her şeye “başüstüne” demenin bütün Türkiye’nin işgali demek olduğunu yazdı.',
          '**5 Kasım 1918** telgrafında şöyle dedi: Mütareke şartlarını iki taraf **farklı** anlıyor.',
          'İngilizler **İskenderun**’a gelirse onlara **silahla** karşı koyacağını bildirdi.'],
      q: 'Mondros imzalandığında Mustafa Kemal hangi görevdeydi?', a: 'Yıldırım Orduları Grup Komutanı',
      h: 'Yıldırım gibi tepki: Adana’dan telgraf yağmuru. “Başüstüne demek = teslim olmak.”' },
    { id: '5-istanbul', e: '🚂', t: 'Mustafa Kemal İstanbul’a dönüyor', p: 9,
      s: ['**7 Kasım 1918**’de Yıldırım Orduları Grup Komutanlığı **kaldırıldı**. Mustafa Kemal, Harbiye Nezareti emrine verildi.',
          '11 Kasım’da Adana’dan trenle yola çıktı.',
          '**13 Kasım 1918**’de **İstanbul**’a vardı.',
          'Aynı gün **61 İtilaf savaş gemisi** İstanbul’a demir attı. 15 Kasım’da gemi sayısı **167** oldu.',
          '3.126 İtilaf askeri İstanbul’a çıktı.'],
      q: 'Mustafa Kemal hangi tarihte İstanbul’a geldi?', a: '13 Kasım 1918',
      h: '13 Kasım: aynı gün hem Mustafa Kemal hem düşman donanması İstanbul’a geldi.' },
    { id: '5-isgaller', e: '🗺️', t: 'Mondros sonrası işgaller', p: 10,
      s: ['Mondros’tan sonra İtilaf devletleri Anadolu’yu işgale başladı.',
          '**İngilizler** Musul’u, **Urfa, Antep ve Maraş**’ı, doğuda Batum’u aldı. Samsun, Merzifon ve Konya’ya da asker gönderdiler.',
          '**Fransızlar** Dörtyol, **Adana**, Mersin ve Afyon’u aldı.',
          '**İtalyanlar** **Antalya**, Fethiye, Bodrum, Marmaris ve Kuşadası’nı aldı.',
          'Sonra **Yunanlılar** da işgale katıldı. **Ermeniler** de doğudaki altı vilayeti istiyordu.',
          'Mondros, Osmanlı topraklarını paylaşmanın **resmi belgesi** oldu.'],
      x: ['İngiliz: **Urfa, Antep, Maraş**. Sonra buraları Fransızlara bıraktı.',
          'Fransız: **Adana**, Mersin, Dörtyol.',
          'İtalyan: **Antalya** ve Ege kıyıları.'],
      q: 'Mondros sonrası Antalya’yı hangi devlet işgal etti?', a: 'İtalya',
      h: 'İngiliz güneydoğu, Fransız Çukurova, İtalyan Akdeniz-Ege kıyısı.' },
    { id: '5-teceddut', e: '🔄', t: 'Teceddüt Fırkası ve Tevfik Paşa', p: 10,
      s: ['İttihat ve Terakki, **1-3 Kasım 1918** kongresinde kendini **kapattı**.',
          'Aynı kişiler yeni bir parti kurdu: **Teceddüt Fırkası**. Teceddüt, yenilenme demektir.',
          'İttihatçıların önderleri **yurt dışına** kaçtı.',
          'Milli Mücadele dönemindeki altı hükümetin **ilki** kuruldu: **Ahmet Tevfik Paşa Hükümeti**.',
          'Bu hükümet 11 Kasım 1918’den 3 Mart 1919’a kadar sürdü.',
          'Mustafa Kemal bu hükümetin **güvenoyu** almaması için çalıştı. Ama hükümet 19 Kasım’da güvenoyu aldı.'],
      q: 'İttihat ve Terakki’nin yerine kurulan parti hangisidir?', a: 'Teceddüt Fırkası',
      h: 'Teceddüt = yenilenme. Aynı kadro, yeni tabela.' },
    { id: '5-meclis', e: '🔒', t: 'Mebuslar Meclisi kapatılıyor', p: 10,
      s: ['Hükümet ile meclis birbirini suçladı. Hükümet “Meclis kanun çıkarmıyor” dedi. Meclis “Hükümet işgali önlemiyor” dedi.',
          'Padişah meclisin eleştirilerini **İttihatçılık** saydı. İtilaf devletleri de meclisin kapanmasını istedi.',
          'Padişah 21 Aralık 1918’de meclisi **kapattı**. Bunu anayasanın **7. maddesine** dayanarak yaptı.',
          'Tevfik Paşa **12 Ocak 1919**’da sadrazamlığı **Damat Ferit**’e bıraktı.',
          'Seçim 4 ay içinde yapılmalıydı. Ama son Osmanlı Mebuslar Meclisi ancak **12 Ocak 1920**’de toplandı.'],
      q: 'Mebuslar Meclisi hangi tarihte kapatıldı?', a: '21 Aralık 1918',
      h: 'Aralık 1918: meclis kapandı; Ocak 1920: son meclis açıldı (1 yıl 22 gün sonra).' },
    { id: '5-sisli', e: '🏠', t: 'İstanbul’daki 6 ay', p: 11,
      s: ['Mustafa Kemal, işgal altındaki İstanbul’da **6 ay 3 gün** kaldı. 13 Kasım 1918’den 16 Mayıs 1919’a kadar.',
          'Bu sürede Sultan **Vahdettin** ile **altı kez** görüştü. İlki 15 Kasım 1918’de, son ikisi 15 ve 16 Mayıs 1919’daydı.',
          'Fethi Bey’in partisinin gazetesi **Minber**’e para desteği verdi.',
          'Önce **Pera Palas** otelinde kaldı. Sonra **Şişli**’deki bir eve taşındı. Bu ev bir karargâh oldu.',
          'Planı şuydu: resmi bir görevle **Anadolu’ya geçmek**, mücadeleyi oradan başlatmak ve İstanbul’a **asla dönmemek**.'],
      q: 'Mustafa Kemal’in İstanbul’da desteklediği gazete hangisidir?', a: 'Minber',
      h: 'Pera Palas, sonra Şişli evi (karargâh). Minber = kürsü, sesini duyurduğu gazete.' },
    { id: '5-mufettis', e: '🎖️', t: '9. Ordu Kıtaatı Müfettişliği', p: 12,
      s: ['Mütarekeden sonra **eşkıyalık** arttı. **Rum ve Ermeni çeteleri** Türklere saldırdı.',
          '**21 Nisan 1919**’da İngilizler bir **nota**, yani resmî uyarı yazısı verdi.',
          'Notada şöyle diyorlardı: Türkler Hristiyanlara saldırıyor. Engellenmezse bölgeyi işgal ederiz.',
          'Dahiliye Nazırı **Mehmet Ali Bey**, Mustafa Kemal’in bölgeye gönderilmesini önerdi.',
          'Vahdettin onu tanıyordu. Veliahtken 1917-18’deki **Almanya gezisinde** Mustafa Kemal onun yaveriydi.',
          'Atama üç imzalı bir kararla yapıldı: Harbiye Nazırı, sadrazam ve padişah. Karar **Takvim-i Vekayi**’de yayımlandı.'],
      q: 'Mustafa Kemal’in Anadolu’ya gönderilmesine yol açan İngiliz notası ne zaman verildi?', a: '21 Nisan 1919',
      h: 'İngiliz notası: “Karadeniz’i düzelt, yoksa işgal ederiz.” Görevi düzeltmek, amacı kurtarmaktı.' },
    { id: '5-yetki', e: '🗝️', t: 'Geniş yetkiler', p: 13,
      s: ['Mustafa Kemal’in yetkileri hem **askerî** hem **mülki**ydi. Mülki, sivil yönetimle ilgili demektir.',
          'Görevleri: **düzeni** sağlamak, dağınık **silah ve cephaneyi** toplamak ve şuraları kapatmak.',
          'Emrine iki kolordu verildi: **3. Kolordu** ve **15. Kolordu**.',
          'Trabzon, Erzurum, Sivas ve Van vilayetleri ile Canik ve Erzincan sancakları da onun talimatına uyacaktı.',
          'Nutuk’a göre bu görev yazısını Mustafa Kemal **kendisi yazdırdı**.',
          'Harbiye Nazırı **Şakir Paşa** imza atmaktan çekindi. Sadece mührünü bastı.'],
      x: ['3. Kolordu: **Refet Paşa**. Samsun-Sivas.',
          '15. Kolordu: **Kâzım Karabekir**. Erzurum.'],
      q: 'Mustafa Kemal’in emrine verilen iki kolordu ve komutanları kimlerdir?', a: '3. Kolordu (Refet Paşa) ve 15. Kolordu (Kâzım Karabekir)',
      h: '3 ve 15: Refet ve Kâzım. Yetkiyi “onlar bilmeden” verdiler: Mustafa Kemal yönergeyi kendi yazdırdı.' },
    { id: '5-cevat', e: '🤝', t: 'Cevat Paşa ile plan', p: 14,
      s: ['Mustafa Kemal, Genelkurmay Başkanı **Cevat Paşa** ile bir plan yaptı.',
          'Plana göre **üç ordu müfettişliği** kurulacaktı. Anadolu’da **silah ve cephane** toplanacaktı.',
          'Anadolu’da bir **milli yönetim** kurulacaktı. Onu halkın silahlı birlikleri, yani **Kuva-yı Milliye** destekleyecekti.',
          'Sonra **düşmana karşı** harekete geçilecekti.',
          '**15 Mayıs**’ta İstanbul hükümeti **İzmir’in işgali** haberiyle sarsıldı.'],
      q: 'Mustafa Kemal Milli Mücadele programını hangi Genelkurmay Başkanıyla kararlaştırdı?', a: 'Cevat Paşa',
      h: 'Cevat = cevap: “Anadolu’da milli idare + Kuva-yı Milliye.”' },
    { id: '5-samsun', e: '⛴️', t: 'Bandırma Vapuru ve Samsun', p: 14,
      s: ['**16 Mayıs 1919** Cuma günü Mustafa Kemal, Vahdettin ile **Yıldız Sarayı**’nda vedalaştı.',
          'Vahdettin ona şöyle dedi: **Paşa, devleti kurtarabilirsin.**',
          'Aynı gün Galata Rıhtımı’ndan **Bandırma Vapuru**’na bindi.',
          '**19 Mayıs 1919** Pazartesi sabahı saat 8 sularında **Samsun**’a vardı.',
          '**Mantika Palas** otelinde kaldı. Müfettişliğin bayrağını otelin balkonuna astırdı.'],
      q: 'Mustafa Kemal Samsun’a hangi tarihte çıktı?', a: '19 Mayıs 1919',
      h: '16 Mayıs İstanbul’dan çıkış, 19 Mayıs Samsun. Bandırma vapuru, Mantika Palas.' },
  ],
  timeline: [
    [1918.78, '11 Ekim 1918', 'Ahmet İzzet Paşa sadrazam oldu'],
    [1918.83, '30 Ekim 1918', 'Mondros Mütarekesi imzalandı'],
    [1918.85, '7 Kasım 1918', 'Yıldırım Orduları Grup Komutanlığı lağvedildi'],
    [1918.87, '13 Kasım 1918', 'Mustafa Kemal İstanbul’a geldi, İtilaf donanması demirledi'],
    [1918.97, '21 Aralık 1918', 'Mebuslar Meclisi kapatıldı'],
    [1919.03, '12 Ocak 1919', 'Damat Ferit hükümeti kuruldu'],
    [1919.3, '21 Nisan 1919', 'İngilizlerin Karadeniz notası'],
    [1919.37, '16 Mayıs 1919', 'Bandırma Vapuru İstanbul’dan ayrıldı'],
    [1919.38, '19 Mayıs 1919', 'Mustafa Kemal Samsun’a çıktı'],
    [1920.03, '12 Ocak 1920', 'Son Osmanlı Mebuslar Meclisi toplandı'],
  ],
  pairs: [
    ['1. madde', 'Boğazların işgali'], ['5. madde', 'Ordunun terhisi'], ['6. madde', 'Savaş gemilerinin teslimi'],
    ['7. madde', 'Herhangi bir stratejik noktanın işgali'], ['10. madde', 'Toros Tünelleri'], ['12. madde', 'Telsiz ve telgraf hatları'],
    ['24. madde', 'Altı vilayet'], ['Rauf Bey', 'Mondros heyeti başkanı'], ['Calthorpe', 'İngiliz heyeti başkanı'],
    ['Cevat Paşa', 'Genelkurmay Başkanı'],
  ],
};

export const rows = `
3|4|Süreç|Bulgaristan savaştan hangi mütarekeyle çekildi?|Selanik Mütarekesi|Mondros Mütarekesi|Rethondes Mütarekesi|Villa Giusti Mütarekesi|Bulgaristan Selanik Mütarekesi ile çekilince Trakya savunmasız kaldı.
3|4|Süreç|Cemil Bilsel’e göre I. Dünya Savaşı’ndaki ölü ve yaralı sayısı yaklaşık ne kadardır?|30 milyon|3 milyon|11 milyon|100 milyon|Napolyon savaşlarında 3, dünya savaşında 30 milyon ölü-yaralı vardı.
3|4|Süreç|Osmanlı’nın kaybettiği topraklar bugünkü Türkiye’nin yaklaşık kaç katıdır?|7,5|2|15|30|6.162.778 km² yaklaşık 7,5 Türkiye eder.
3|4|Süreç|Osmanlı’dan kopan topraklarda kaç bağımsız devlet kuruldu?|52|16|8|100|52 devlet kuruldu.
3|4|Süreç|OPEC’in 13 üyesinden kaçı Osmanlı’dan kopan topraklarda kuruldu?|8|13|4|2|OPEC’in 8 üyesi Osmanlı’dan kopan topraklardadır.
3|4|Süreç|Talat Paşa’nın istifasından sonra 11 Ekim 1918’de sadrazam olan kimdir?|Ahmet İzzet Paşa|Damat Ferit Paşa|Ahmet Tevfik Paşa|Ali Rıza Paşa|Ahmet İzzet Paşa sadrazamlığa getirildi.
3|4|Süreç|Mütareke için arabuluculuk teklif eden esir İngiliz generali kimdir?|Townshend|Calthorpe|Allenby|Milne|Büyükada’da esir General Townshend arabuluculuk yaptı.
3|5|Heyet|Padişah Vahdettin Mondros’a kimin gönderilmesini istiyordu?|Damat Ferit Paşa|Rauf Bey|Nurettin Paşa|Ahmet İzzet Paşa|Padişah Damat Ferit’i istedi, hükümet karşı çıktı.
3|5|Heyet|Mondros heyetinin başkanı kimdir?|Rauf (Orbay) Bey|Reşat Hikmet Bey|Ali Fuat Türkgeldi|Sadullah Bey|Heyet Bahriye Nazırı Rauf Bey başkanlığında kuruldu.
3|5|Heyet|Padişahın heyete verdiği talimatın esası nedir?|Saltanat ve hilafetin korunması|Boğazların korunması|Ordunun korunması|İzmir’in korunması|Padişah saltanat ve hilafetin korunmasını istedi.
3|5|İmza|Mondros görüşmeleri hangi adada yapıldı?|Limni|Midilli|Rodos|Malta|Mondros limanı Limni Adası’ndadır.
3|5|İmza|Mondros görüşmeleri hangi gemide yapıldı?|H.M.S. Agamemnon|Yavuz|Bandırma|Hamidiye|Görüşmeler İngiliz savaş gemisi Agamemnon’da yapıldı.
3|5|İmza|Mondros’ta İtilaf devletleri adına masada olan kimdir?|Amiral Calthorpe|General Townshend|Lloyd George|Liman von Sanders|İngiliz heyetini Amiral Calthorpe yönetti.
3|5|İmza|Mondros Mütarekesi kaç maddedir?|25|14|12|119|Mütareke 25 maddeden oluşur.
3|5|İmza|Mondros Mütarekesi neden “ön barış” niteliğindedir?|Barış antlaşması imzalanıncaya kadar sürecek olduğu için|Birkaç saatlik ateşkes olduğu için|Osmanlı savaşı kazandığı için|Sınırları kesin çizdiği için|Barışa kadar süren mütareke ön barış sayılır.
3|6|Maddeler|Mondros’un 1. maddesi neyle ilgilidir?|Boğazların işgali|Ordunun terhisi|Toros Tünelleri|Altı vilayet|1. madde Boğazların işgalini öngörüyordu.
3|6|Maddeler|Mondros’un 5. maddesi neyi öngörür?|Asayiş dışındaki ordunun terhisini|Gemilerin teslimini|Telgrafların kontrolünü|Boğazların işgalini|5. madde orduyu adeta lağvediyordu.
3|6|Maddeler|Mondros’un 6. maddesi neyle ilgilidir?|Savaş gemilerinin teslimi|Demiryolları|Altı vilayet|Toros Tünelleri|Savaş gemileri teslim edilip limanlarda tutulacaktı.
3|6|Maddeler|Müttefiklere güvenliklerini tehdit eden durumda herhangi bir stratejik noktayı işgal hakkı veren madde hangisidir?|7. madde|1. madde|10. madde|24. madde|7. madde ülkeyi işgale açık hale getirdi.
3|7|Maddeler|Toros Tünellerinin işgalini öngören madde hangisidir?|10. madde|7. madde|12. madde|15. madde|10. madde Toros Tünellerinin işgalini öngördü.
3|7|Maddeler|Telsiz ve telgraf hatlarının İtilaf kontrolüne verilmesini öngören madde hangisidir?|12. madde|10. madde|15. madde|5. madde|12. madde haberleşmeyi İtilafa bıraktı.
3|7|Maddeler|Demiryollarına İtilaf kontrol subayı konmasını öngören madde hangisidir?|15. madde|12. madde|10. madde|6. madde|15. madde bütün demiryollarını denetime açtı.
3|7|Maddeler|Atatürk “Zaferi nasıl kazandınız?” sorusuna ne cevap vermiştir?|Telgraf hatlarıyla|Toplarla|Süvarilerle|Gemilerle|Bu cevap haberleşmenin önemini gösterir.
3|7|Maddeler|Mondros’un 24. maddesi hangi illerle ilgilidir?|Erzurum, Van, Elazığ, Sivas, Bitlis, Diyarbakır|İstanbul, İzmir, Bursa, Edirne, Ankara, Konya|Adana, Mersin, Antep, Maraş, Urfa, Hatay|Trabzon, Samsun, Sinop, Rize, Ordu, Giresun|Altı vilayet (Vilayat-ı Sitte) doğudaki illerdir.
3|7|Maddeler|24. maddedeki altı vilayetin hangi amaçla seçildiği düşünülür?|Kurulması amaçlanan Ermeni devletine temel olması|Yunan devletine verilmesi|Fransız sömürgesi olması|İtalya’ya bırakılması|Bu iller planlanan Ermeni devletinin toprakları olarak düşünüldü.
3|8|Rauf|Rauf Bey mütareke sonrası İstanbul ile ilgili ne söyledi?|İstanbul’a hiçbir düşman askeri çıkmayacağını|İstanbul’un işgal edileceğini|Başkentin Ankara’ya taşınacağını|İstanbul’un Rusya’ya verileceğini|Rauf Bey Calthorpe’un teminatlarına güvenerek bunu söyledi.
3|8|Rauf|Mondros Mütarekesi aslında hangi antlaşmaya götüren koşulları yarattı?|Sevr|Lozan|Mudanya|Ankara|Mütareke Sevr’e giden süreci başlattı.
3|8|Mustafa Kemal|Mondros imzalandığı gün Mustafa Kemal hangi göreve atandı?|Yıldırım Orduları Grup Komutanlığı|9. Ordu Müfettişliği|Harbiye Nazırlığı|Kafkas Ordusu Komutanlığı|Görevi Adana’da Liman von Sanders’ten devraldı.
3|8|Mustafa Kemal|Mustafa Kemal Yıldırım Orduları Grup Komutanlığını kimden devraldı?|Liman von Sanders|Enver Paşa|Cemal Paşa|Falkenhayn|Görev Alman Mareşal Liman von Sanders’ten alındı.
3|9|Mustafa Kemal|Mustafa Kemal hangi bölgeye yönelik İngiliz hareketine silahla karşı koyacağını bildirdi?|İskenderun|Musul|İzmir|Antalya|İskenderun ve çevresine İngiliz hareketine karşı koyacağını bildirdi.
3|9|Mustafa Kemal|Yıldırım Orduları Grup Komutanlığı hangi tarihte lağvedildi?|7 Kasım 1918|30 Ekim 1918|13 Kasım 1918|16 Mayıs 1919|Komutanlık 7 Kasım 1918’de lağvedildi.
3|9|İşgal|Mustafa Kemal İstanbul’a hangi tarihte geldi?|13 Kasım 1918|30 Ekim 1918|19 Mayıs 1919|11 Kasım 1918|11 Kasım’da Adana’dan çıkıp 13 Kasım’da İstanbul’a geldi.
3|9|İşgal|13 Kasım 1918’de İstanbul’a kaç İtilaf savaş gemisi demirledi?|61|167|25|12|13 Kasım’da 61 gemi demirledi; 15 Kasım’da 167’ye çıktı.
3|10|İşgal|Mondros sonrası Urfa, Antep ve Maraş’ı ilk işgal eden devlet hangisidir?|İngiltere|Fransa|İtalya|Yunanistan|İngilizler Musul’dan sonra Urfa, Antep ve Maraş’ı işgal etti.
3|10|İşgal|Mondros sonrası Adana ve Mersin’i işgal eden devlet hangisidir?|Fransa|İngiltere|İtalya|Rusya|Fransızlar Dörtyol, Adana ve Mersin’i işgal etti.
3|10|İşgal|Mondros sonrası Antalya ve Kuşadası’nı işgal eden devlet hangisidir?|İtalya|Fransa|İngiltere|Yunanistan|İtalyanlar Akdeniz ve Ege kıyılarını işgal etti.
3|10|Hükümet|İttihat ve Terakki kendini feshettikten sonra kurulan parti hangisidir?|Teceddüt Fırkası|Hürriyet ve İtilaf|Ahrar Fırkası|Halk Fırkası|Kongreye katılanlar Teceddüt Fırkası’nı kurdu.
3|10|Hükümet|Milli Mücadele döneminin altı İstanbul hükümetinden ilki hangisidir?|Ahmet Tevfik Paşa Hükümeti|Damat Ferit Hükümeti|Ali Rıza Paşa Hükümeti|Salih Paşa Hükümeti|İlk hükümet Ahmet Tevfik Paşa hükümetidir.
3|10|Hükümet|Mebuslar Meclisi hangi tarihte kapatıldı?|21 Aralık 1918|30 Ekim 1918|12 Ocak 1920|16 Mart 1920|Padişah 21 Aralık 1918’de meclisi feshetti.
3|11|Hükümet|Ahmet Tevfik Paşa’dan sonra hükümeti kim kurdu?|Damat Ferit Paşa|Ali Rıza Paşa|Ahmet İzzet Paşa|Salih Paşa|12 Ocak 1919’da hükümet Damat Ferit’e geçti.
3|11|Hükümet|Son Osmanlı Mebuslar Meclisi hangi tarihte toplandı?|12 Ocak 1920|21 Aralık 1918|23 Nisan 1920|16 Mart 1920|Meclis 1 yıl 22 gün sonra 12 Ocak 1920’de toplandı.
3|11|İstanbul|Mustafa Kemal’in Mütareke İstanbul’undaki günleri ne kadar sürdü?|6 ay 3 gün|1 yıl|3 ay|2 yıl|13 Kasım 1918 - 16 Mayıs 1919 arası 6 ay 3 gündür.
3|11|İstanbul|Mustafa Kemal Sultan Vahdettin ile İstanbul’da kaç kez görüştü?|Altı|İki|Bir|On|Kitap altı görüşmeden söz eder.
3|12|İstanbul|Mustafa Kemal’in maddi olarak desteklediği gazete hangisidir?|Minber|Takvim-i Vekayi|İrade-i Milliye|Hakimiyet-i Milliye|Minber gazetesini destekledi.
3|12|İstanbul|Mustafa Kemal’in İstanbul’da karargâh gibi kullandığı ev nerededir?|Şişli|Pera|Beşiktaş|Üsküdar|Önce Pera Palas’ta kaldı, sonra Şişli’deki eve taşındı.
3|12|Müfettişlik|Mustafa Kemal’in Anadolu’ya gönderilmesine yol açan İngiliz notası ne zaman verildi?|21 Nisan 1919|30 Ekim 1918|15 Mayıs 1919|13 Kasım 1918|21 Nisan 1919 notası Karadeniz’deki olaylarla ilgiliydi.
3|12|Müfettişlik|Mustafa Kemal’in bölgeye gönderilmesini öneren Dahiliye Nazırı kimdir?|Mehmet Ali Bey|Ali Fuat Paşa|Şakir Paşa|Cevat Paşa|Dahiliye Nazırı Mehmet Ali Bey bu havayı oluşturdu.
3|13|Müfettişlik|Mustafa Kemal hangi göreve atanarak Anadolu’ya geçti?|9. Ordu Kıtaatı Müfettişliği|Yıldırım Orduları Grup Komutanlığı|Harbiye Nazırlığı|3. Kolordu Komutanlığı|9. Ordu Kıtaatı Müfettişi olarak atandı.
3|13|Müfettişlik|Aşağıdakilerden hangisi Mustafa Kemal’in müfettişlik görevlerinden biri değildir?|Meclis açmak|Asayişi sağlamak|Silah ve cephaneyi toplamak|Şuraları kaldırmak|Meclis açmak görevleri arasında yoktu.
3|13|Müfettişlik|3. Kolordu’nun komutanı kimdir?|Refet Paşa|Kâzım Karabekir|Ali Fuat Paşa|Cevat Paşa|3. Kolordu Refet Paşa’nın, 15. Kolordu Kâzım Karabekir’in komutasındaydı.
3|13|Müfettişlik|15. Kolordu’nun komutanı kimdir?|Kâzım Karabekir|Refet Paşa|Ali Fuat Paşa|Cemal Paşa|15. Kolordu Kâzım Karabekir’in komutasındaydı.
3|13|Müfettişlik|Görev yönergesini imzalamaktan çekinip mührünü basan Harbiye Nazırı kimdir?|Şakir Paşa|Cevat Paşa|Ahmet İzzet Paşa|Mehmet Ali Bey|Nutuk’a göre Şakir Paşa mührünü bastı.
3|14|Samsun|Mustafa Kemal’in Milli Mücadele programını kararlaştırdığı Genelkurmay Başkanı kimdir?|Cevat Paşa|Şakir Paşa|Enver Paşa|Fevzi Paşa|Cevat Paşa ile program üzerinde anlaştı.
3|14|Samsun|Mustafa Kemal ile Cevat Paşa’nın programında hangisi yoktur?|İstanbul’a geri dönülmesi|Üç ordu müfettişliği kurulması|Anadolu’da milli idare kurulması|Kuva-yı Milliye oluşturulması|Program Anadolu’da mücadeleyi öngörüyordu.
3|14|Samsun|Vahdettin’in “Paşa devleti kurtarabilirsin.” sözü hangi görüşmede söylendi?|16 Mayıs 1919 Yıldız Sarayı veda görüşmesi|15 Kasım 1918 ilk görüşme|22 Kasım 1918 görüşmesi|20 Aralık 1918 görüşmesi|Veda görüşmesinde söylendi.
3|14|Samsun|Mustafa Kemal Samsun’a hangi vapurla gitti?|Bandırma|Gülcemal|Ertuğrul|Nusret|Bandırma Vapuru ile gitti.
3|14|Samsun|Mustafa Kemal Samsun’da nereye yerleşti?|Mantika Palas|Pera Palas|Yıldız Sarayı|Hükümet Konağı|Mantika Palas’a yerleşip forsu balkona astı.
`;
