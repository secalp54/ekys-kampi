// EKYS: medya sitesindeki ATİ101 ünite 8 kopyasıdır (ünite no 6 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 8 · Kuva-yı Milliye, Amasya Görüşmeleri, Misak-ı Milli ve İstanbul’un işgali. Kaynak: inkilap-tarihi/pdf/ati101_unite8.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'Kuva-yı Milliye, Misak-ı Milli ve İstanbul’un İşgali',
  short: 'Misak-ı Milli',
  color: '#2E6B4F',
  e: '📜',
  cards: [
    { id: '8-kuva', e: '🔫', t: 'Kuva-yı Milliye nedir?', p: 4,
      s: ['**Kuva-yı Milliye**, yani Milli Kuvvetler, gönüllü ve silahlı birliklerdir.',
          'Milli Mücadele’de Anadolu’yu kurtarmak için kuruldular.',
          '**Dar anlamı** şudur: Düzenli ordu olmayan silahlı birlikler.',
          '**Geniş anlamı** şudur: Bağımsızlık için yapılan her türlü girişim ve fedakârlık.',
          'Neden kuruldu? **Mondros** Ateşkesi Osmanlı ordusunun **derhal terhis** edilmesini, yani dağıtılmasını istiyordu.',
          '**Ordusuz millet** kendini koruyamazdı. Bu yüzden düzenli ordu kurulana kadar **halk** bu birlikleri destekledi.'],
      x: ['Dar anlam örneği: Ege’de **efelerin silahlı birliği**.',
          'Geniş anlam örneği: Cepheye **mermi taşıyan kadınlar** da Kuva-yı Milliye ruhudur.'],
      q: 'Kuva-yı Milliye’nin kurulmasındaki en büyük gerekçe nedir?', a: 'Mondros’a göre Osmanlı ordusunun terhis edilip silahlarının alınması',
      h: 'Ordu dağıtıldı. Bu yüzden halk kendi ordusunu kurdu: Kuva-yı Milliye.' },
    { id: '8-kuvakurulus', e: '🏞️', t: 'İlk Kuva-yı Milliye: Batı Anadolu', p: 4,
      s: ['İlk birlikler **İzmir’in işgalinden** sonra kuruldu. İzmir **15 Mayıs 1919**’da işgal edilmişti.',
          'Yer **Batı Anadolu** idi.',
          '**23 Mayıs**’ta **Albay Mehmet Şefik Aker** Harbiye Nezaretine yazdı. Şefik Bey 57. Tümen Komutanıydı.',
          'Bu yazı Kuva-yı Milliye’nin **kesin kuruluşu** sayılır.',
          'Şefik Bey **Yörük Ali Efe**, Hüseyin Efe ve **Demirci Mehmet Efe** ile görüştü ve onları ikna etti.',
          'Ödemiş, İzmir, Aydın, Denizli, Uşak, Muğla, Manisa ve Balıkesir’de birlikler kuruldu.'],
      q: 'Kuva-yı Milliye’nin kesin kuruluşunu işaret eden yazıyı gönderen kimdir?', a: '57. Tümen Komutanı Albay Mehmet Şefik (Aker) Bey',
      h: 'Mehmet Şefik = Kuva-yı Milliye’nin kurucu komutanı, efeleri ikna etti.' },
    { id: '8-kuvadisiplin', e: '🎖️', t: 'Kuva-yı Milliye disipline giriyor', p: 4,
      s: ['Sivas Kongresi’nde **Ali Fuat Cebesoy Paşa** yeni bir göreve getirildi. Kendisi 20. Kolordu Komutanıydı.',
          'Bu görev **Garbi Anadolu Kuva-yı Milliye Komutanlığı**, yani Batı Anadolu Komutanlığıdır.',
          'İtilaf devletleri bu birliklerin **kaldırılmasını** istedi.',
          'Bakanlar bu yüzden telgraf yolladı. Ama telgraflar **hiçbir yerde** dikkate alınmadı.',
          'İlk ciddi sınav **Urla ve Ayvalık**’ta oldu. 173. Alay’dan Kazım Bey ve 172. Alay’dan **Ali Çetinkaya** Bey direndi.',
          'Bu direniş halka **güven** verdi.'],
      q: 'Kuva-yı Milliye’nin ilk ciddi sınavını verdiği direnişler nerede oldu?', a: 'Urla ve Ayvalık',
      h: 'Garbi (Batı) Anadolu komutanı: Ali Fuat. İlk sınav: Urla ve Ayvalık.' },
    { id: '8-alirza', e: '🔄', t: 'Damat Ferit düşüyor, Ali Rıza geliyor', p: 5,
      s: ['**12 Eylül 1919**’da Temsil Heyeti büyük bir adım attı.',
          '**İstanbul ile Anadolu** arasındaki bütün iletişimi kesti.',
          'Amaç Damat Ferit hükümetini düşürmekti. Sonunda **Damat Ferit istifa** etti.',
          'Yerine **Ali Rıza Paşa** geldi.',
          '**3 Ekim 1919**’dan sonra Mustafa Kemal yeni hükümete öneriler sundu.'],
      x: ['Öneri 1: Erzurum ve Sivas kararlarına saygı gösterirse Kuva-yı Milliye **yardımcı olur**.',
          'Öneri 2: Meclis toplanana kadar hükümet **hiçbir taahhüde**, yani söz vermeye girmesin.',
          'Öneri 3: Barış konferansına **milli davayı anlamış** kişiler gönderilsin.'],
      q: 'Temsil Heyeti Damat Ferit hükümetini düşürmek için ne yaptı?', a: '12 Eylül 1919’da İstanbul ile Anadolu arasındaki tüm iletişimi kesti',
      h: 'Telgraf kesildi. Bu yüzden Ferit düştü ve Ali Rıza Paşa geldi.' },
    { id: '8-amasyagorusme', e: '🤝', t: 'Amasya Görüşmeleri (20-22 Ekim 1919)', p: 5,
      s: ['İstanbul hükümeti adına **Bahriye Nazırı Salih Paşa** geldi. Bahriye Nazırı, yani Deniz Bakanıdır.',
          'Karşısında **Mustafa Kemal**, Rauf ve Bekir Sami Beyler vardı.',
          'İki taraf önce **vatanın bütünlüğünde** anlaştı. Sınır Mondros günkü sınırdı. Bağımsızlık da korunacaktı.',
          'Yardımlar **meclis onayıyla** yapılacaktı. Gayrimüslimlere **yeni ayrıcalık** verilmeyecekti.',
          'Meclis-i Mebusan **Sivas kararlarını** kabul edecekti. **Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti** de resmen tanınacaktı.',
          'Meclis-i Mebusan **Anadolu’da güvenli bir yerde** toplanacaktı.'],
      q: 'Amasya Görüşmelerinde İstanbul hükümetini kim temsil etti?', a: 'Bahriye Nazırı Salih Paşa',
      h: 'Amasya ikinci kez sahnede: bu sefer genelge değil, görüşme. Salih Paşa ile.' },
    { id: '8-amasyagizli', e: '🤫', t: 'Amasya’nın gizli maddeleri', p: 6,
      s: ['Görüşmelerde bazı **gizli maddeler** de vardı.',
          'İzmir’in boşaltılması için **protesto ve miting** yapılacaktı.',
          '**İngiliz Muhipleri**, yani İngiliz dostları, kapı kapı mühür topluyordu. Bu önlenecekti.',
          '**Aydın Kuva-yı Milliyesi** desteklenecekti.',
          'Milli düşünceli memurlar **yerinden oynatılmayacaktı**.'],
      q: 'Amasya Görüşmelerinin gizli maddelerine göre hangi birlik desteklenecekti?', a: 'Aydın Kuva-yı Milliyesi',
      h: 'Gizli maddeler: miting, İngiliz Muhipleri engeli, Aydın desteği, memurlar yerinde.' },
    { id: '8-amasyaonem', e: '⭐', t: 'Amasya Görüşmelerinin önemi', p: 6,
      s: ['En önemli sonuç şudur: **Temsil Heyeti** İstanbul hükümeti tarafından **resmen tanındı**.',
          'İstanbul **Sivas kararlarını** da kabul etti.',
          '**Meclisin açılması** da kabul edildi.',
          'Önce çekingen davranan kişiler de bu yüzden davaya **tereddütsüz katıldı**.',
          'Ama sonunda sadece bir madde uygulandı. Bu madde **seçim ve meclisin açılmasıydı**.'],
      q: 'Amasya Görüşmelerinin en önemli sonucu nedir?', a: 'Temsil Heyeti’nin İstanbul hükümetince resmen tanınması',
      h: 'Amasya Görüşmeleri = İstanbul Anadolu’yu tanıdı. Uygulanan tek madde: seçim ve meclis.' },
    { id: '8-ankara', e: '🚂', t: 'Temsil Heyeti Ankara’da (27 Aralık 1919)', p: 6,
      s: ['Sivas güvenliydi. Ama **haberleşme ve ulaşım** zordu. Şehir **batı cephesine** de uzaktı.',
          'Ankara’da **demiryolu** vardı. Telgraf ve posta da kontrol altında tutulabiliyordu.',
          'Ankara her yöne **eşit uzaklıktaydı**.',
          'En önemlisi **Ankara halkı** Milli Mücadele’yi seviyordu.',
          'Yolculuk şöyle oldu: 18 Aralık Sivas, **19 Aralık** Kayseri, **24 Aralık** Kırşehir.',
          'Sonra Kaman ve Beynam’dan geçildi. Heyet **27 Aralık 1919**’da Ankara’ya ulaştı.'],
      x: ['Sivas: **güvenli** ama **uzak**.',
          'Ankara: **demiryolu**, telgraf, merkezde ve halkı sıcak.'],
      q: 'Temsil Heyeti Ankara’ya hangi tarihte geldi?', a: '27 Aralık 1919',
      h: 'Sivas, Kayseri, Kırşehir, sonra Ankara. 27 Aralık = Ankara’nın başkentliğe ilk adımı.' },
    { id: '8-secim', e: '🗳️', t: 'Seçimler ve direktifler', p: 7,
      s: ['Padişah **21 Aralık 1918**’de Mebusan Meclisini **feshetmişti**, yani kapatmıştı.',
          '**Kasım-Aralık 1919**’da yeni seçim yapıldı. **168 milletvekili** seçildi.',
          'Seçilenlerin çoğu **Müdafaa-i Hukuk** adayıydı. Mustafa Kemal de **Erzurum** milletvekili oldu.',
          'Mustafa Kemal vekillere üç direktif, yani talimat verdi.',
          'Mecliste **Müdafaa-i Hukuk** grubu kurun. Beni **meclis başkanı** seçin. Misak-ı Milli’yi kabul edin.',
          'Kendisi **İstanbul’a gitmedi**. Çünkü **işgal altındaki** bir meclis özgür çalışamazdı.'],
      q: 'Mustafa Kemal milletvekili seçildiği halde neden İstanbul’a gitmedi?', a: 'İşgal altındaki bir yerde toplanan meclisin serbest çalışamayacağını düşündüğü için',
      h: '168 vekil, Mustafa Kemal Erzurum’dan. Ama İstanbul’a gitmedi: işgal altındaki meclis özgür olmaz.' },
    { id: '8-mebusan', e: '🏛️', t: 'Son Osmanlı Mebusan Meclisi (12 Ocak 1920)', p: 7,
      s: ['Seçimleri **milliyetçiler ve İttihatçılar** kazanmıştı. Padişah bu yüzden açılışı geciktirmek istedi.',
          'Meclis **12 Ocak 1920**’de açıldı. Padişahın bildirisini Dahiliye Nazırı **Şerif Paşa** okudu.',
          'Vekiller **Müdafaa-i Hukuk** grubunu kuramadı.',
          'Onun yerine **Felah-ı Vatan** grubunu kurdular. Felah-ı Vatan, yani Vatanın Kurtuluşu demektir.',
          'Mustafa Kemal’i de **başkan seçmediler**.',
          'Sebepleri şuydu: Temsil Heyetinin başını seçmek **şüpheleri** meclisin üstüne çekerdi.'],
      x: ['✅ İstenen grup adı: **Müdafaa-i Hukuk**.',
          '❌ Kurulan grup adı: **Felah-ı Vatan**.'],
      q: 'Meclis-i Mebusan’da milletvekillerinin kurduğu grup hangisidir?', a: 'Felah-ı Vatan',
      h: 'İki direktif tutmadı (grup adı, başkanlık); biri tuttu: Misak-ı Milli.' },
    { id: '8-misak1', e: '📜', t: 'Misak-ı Milli (28 Ocak 1920)', p: 8,
      s: ['**22 Ocak**’ta gizli toplantılar başladı. Kararlar **28 Ocak 1920**’de kabul edildi.',
          '**Misak-ı Milli**, yani Milli Yemin veya Milli Ant adını aldı. **121 milletvekili** imzaladı.',
          'Mondros günü düşman işgalindeki **Arap çoğunluklu** yerler vardı. Onların geleceğini **halkoyu** belirleyecekti.',
          'Mondros sınırı içinde **Osmanlı-İslam çoğunluğunun** yaşadığı yerler vardı. Bu yerler **bölünmez bir bütündü**.',
          '**Kars, Ardahan, Batum** ve **Batı Trakya** için gerekirse halkoylaması yapılacaktı.'],
      x: ['Arap çoğunluklu yerler: **halk oylasın**.',
          'Türk-İslam çoğunluklu yerler: **asla bölünmez**.',
          'Kars, Ardahan, Batum ve Batı Trakya: **halkoylaması**.'],
      q: 'Misak-ı Milli kaç milletvekili tarafından imzalandı?', a: '121',
      h: 'Misak = yemin. 28 Ocak 1920, 121 imza. Sınır = Mondros günü elimizde olan yerler.' },
    { id: '8-misak2', e: '⚓', t: 'Misak-ı Milli: Boğazlar, azınlıklar, bağımsızlık', p: 8,
      s: ['Boğazlar ticarete açılabilirdi. Ama önce **İstanbul ve Marmara** güvende olmalıydı.',
          'Boğazların açılması kararı ilgili devletlerin **oybirliğiyle** alınacaktı.',
          '**Azınlık hakları** tanınacaktı. Şartı şuydu: Komşu ülkelerdeki **Müslümanlar** da aynı hakları alacaktı.',
          '**Tam bağımsızlık** isteniyordu. Siyasi, adli ve mali gelişmeyi engelleyen kısıtlamalar kabul edilmeyecekti.',
          'Bu kısıtlamalara **kapitülasyon** denir. Borçların ödeme şekli de bu kurala **aykırı olamazdı**.',
          'Misak-ı Milli **17 Şubat 1920**’de basına ve **dünya parlamentolarına** duyuruldu.'],
      x: ['Azınlık hakları **karşılıklıdır**: “Biz senin azınlığına ne verirsek, sen de **bizimkine** onu ver.”'],
      q: 'Misak-ı Milli’ye göre azınlık hakları hangi şartla tanınır?', a: 'Komşu ülkelerdeki Müslümanların da aynı haklardan yararlanması şartıyla',
      h: 'Boğazlar: önce İstanbul güvende. Azınlık: karşılıklı. Bağımsızlık: tam.' },
    { id: '8-misakonem', e: '🌍', t: 'Misak-ı Milli’nin önemi', p: 8,
      s: ['Misak-ı Milli bir **özgürlük bildirisidir**.',
          'Bölünmez vatanın **sınırlarını** çizdi.',
          'Temel fikirleri **Erzurum ve Sivas** kongrelerinde belirlenmişti. Metni **Mustafa Kemal** hazırladı.',
          'Halka büyük bir **moral** verdi.',
          'İtilaf devletleri bu meclisin barışı onaylayacağını sanıyordu. Karar onları **telaşlandırdı**.',
          'Bu yüzden **İstanbul’un işgali** gündeme geldi.'],
      q: 'Misak-ı Milli’nin İtilaf devletleri üzerindeki etkisi ne oldu?', a: 'Telaşa düştüler ve İstanbul’u resmen işgal etmeyi düşündüler',
      h: 'Mebusan “Misak” dedi. İngiliz de “İstanbul’u işgal” dedi.' },
    { id: '8-cemalcevat', e: '🎖️', t: 'Cemal ve Cevat Paşaların uzaklaştırılması', p: 9,
      s: ['**Ocak 1920**’de İtilaf devletleri iki paşanın görevden alınmasını istedi.',
          'Bunlar Harbiye Nazırı **Cemal Paşa** ve Genelkurmay Başkanı **Cevat Paşa** idi.',
          'Sebep şuydu: İki paşa **Kuva-yı Milliye’yi** destekliyordu.',
          'Çukurova ve Toroslarda Fransızlara direnenlere silah ve para yolladılar. Batıda Yunanlılara direnenlere de yardım ettiler.',
          'Mustafa Kemal ikisine de **istifa etmeyin** dedi.',
          'Ama **Ali Rıza Paşa** hükümeti baskıya dayanamadı. Paşaların görevden ayrıldığını ilan etti.'],
      q: 'İtilaf devletleri Cemal ve Cevat Paşaların görevden alınmasını neden istedi?', a: 'Kuva-yı Milliye’yi destekledikleri için',
      h: 'Cemal (Harbiye) + Cevat (Genelkurmay) = Kuva-yı Milliye’nin İstanbul’daki dostları.' },
    { id: '8-akbas', e: '💥', t: 'Akbaş Cephaneliği baskını (26-27 Ocak 1920)', p: 9,
      s: ['**Akbaş** cephaneliği Gelibolu’daydı. İçinde 80 bin tüfek ve yaklaşık **20 bin sandık** cephane vardı.',
          'Baskını **Köprülü Hamdi Bey** planladı. Kendisi Balıkesir Heyet-i Merkeziyesindendi. **Dramalı Rıza Bey** önceden keşif yaptı.',
          '**26-27 Ocak** gecesi baskın başarılı oldu. Fransız subaylar esir alındı, sonra geri gönderildi.',
          'Mustafa Kemal Hamdi Bey’e **teşekkür** etti.',
          'İngilizler buna kızdı. 1 Şubat 1920’de **Bandırma**’yı işgal ettiler. Halk protesto edince **bir gün sonra** çekildiler.',
          '**Ahmet Anzavur** silahları almak için saldırdı. Dramalı Rıza Bey ikinci saldırıda silahları **havaya uçurdu**.'],
      q: 'Akbaş Cephaneliği baskınını gerçekleştiren kimdir?', a: 'Köprülü Hamdi Bey',
      h: 'Akbaş = Gelibolu, 80 bin tüfek, Hamdi Bey. Sonuç: İngilizler Bandırma’ya çıktı.' },
    { id: '8-londra', e: '🇬🇧', t: 'I. Londra Konferansı (12 Şubat 1920)', p: 10,
      s: ['İtilaf devletleri **12 Şubat 1920**’de Londra’da toplandı. Ana konu **İstanbul’un işgaliydi**.',
          '**İngiltere** işgal istedi. **İtalya ve Fransa** karşı çıktı.',
          'Lloyd George **yanlış bilgi** verdi. Maraş’ta Ermenilerin öldürüldüğünü söyledi. Mustafa Kemal’i de **Erzurum Valisi** sanıyordu.',
          '3 Mart 1920’de **Ali Rıza Paşa** istifa etti. Bu yüzden İngilizler **5 Mart**’ta isteklerini kabul ettirdi.',
          'Barış şartları şöyle düşünüldü: Trakya **Çatalca’ya kadar** Yunanlılara, İzmir de Yunanistan’a verilecekti.',
          'Boğazlar **uluslararası kontrole** girecekti. Doğuda bir **Ermenistan** kurulacaktı.'],
      q: 'I. Londra Konferansı’nda İstanbul’un işgaline karşı çıkan devletler hangileridir?', a: 'İtalya ve Fransa',
      h: 'İngiltere işgal istedi, İtalya-Fransa direndi; Ali Rıza düşünce direniş kırıldı.' },
    { id: '8-istanbulisgal', e: '🏙️', t: 'İstanbul’un resmen işgali (16 Mart 1920)', p: 11,
      s: ['9 Mart’ta Amiral **De Robeck** Lord Curzon’a yazdı. İzmir ve Trakya’nın Yunanlılara verilmesini **yanlış** buldu.',
          'Amirale göre bu karar **genel bir savaş** çıkarırdı.',
          '**10 Mart**’ta işgalin tarihi belirlendi: **16 Mart 1920**, saat 10.00.',
          '**15-16 Mart** gecesi saat 05.45’te İngilizler Şehzadebaşı’ndaki **10. Kafkas Tümeni**’ne girdi. Uyuyan askerlere ateş açtılar.',
          '**Cemal Paşa** geceliğiyle tutuklandı. Bahriye ve Harbiye nezaretleri basıldı. Postane ve telgraf işgal edildi.',
          '**Rauf Bey** ve **Kara Vasıf Bey** de tutuklandı.'],
      q: 'İstanbul’un işgali gecesi İngilizlerin baskın yaptığı Şehzadebaşı’ndaki birlik hangisidir?', a: '10. Kafkas Tümeni',
      h: '16 Mart 1920: Şehzadebaşı katliamı, Cemal Paşa geceliğiyle, Rauf ve Kara Vasıf tutuklu.' },
    { id: '8-beyanname', e: '📃', t: 'İşgal bildirisi ve Ankara’nın tepkisi', p: 11,
      s: ['İşgalciler bir bildiri yayınladı. İşgalin **geçici** olduğunu ve saltanatı **güçlendirmek** istediklerini söylediler.',
          'Bir de tehdit vardı: Taşrada isyan olursa **İstanbul Türklerden alınacaktı**.',
          'Ankara haberi telgrafçı **Manastırlı Hamdi Bey**’den öğrendi.',
          'Mustafa Kemal emir verdi: İşgal **protesto** edilecek, **İstanbul ile haberleşme** kesilecek.',
          '**Hristiyan halka** dokunulmayacaktı. İngiliz kontrol subayları **rehin** alınacaktı. Protesto telgrafları ücretsiz olacaktı.',
          '**Geyve Boğazı** kapatıldı. Köprü ve demiryolları havaya uçuruldu. **Eskişehir**’de misilleme yapıldı.'],
      q: 'Temsil Heyeti İstanbul’un işgalini kimin çektiği telgrafla öğrendi?', a: 'Telgrafçı Manastırlı Hamdi Bey',
      h: 'İki Hamdi var: Köprülü Hamdi (Akbaş baskını), Manastırlı Hamdi (işgal telgrafı).' },
    { id: '8-feshi', e: '🚪', t: 'Damat Ferit döndü, Meclis kapandı', p: 12,
      s: ['8 Mart’ta **Salih Paşa** hükümeti kuruldu. Ama **28 gün** sonra istifa etti.',
          'Herkesin korktuğu oldu. **Damat Ferit** yeniden sadrazam, yani başbakan oldu.',
          'Padişah itirazlara çok sert cevap verdi.',
          'Şöyle dedi: “İstersem **Rum Patriğini**, Ermeni Patriğini, Hahambaşını da getiririm.”',
          '**11 Nisan 1920**’de Damat Ferit hükümeti **Meclis-i Mebusan’ı** dağıttı.',
          'Bu karar Ankara’da **milli meclisin** toplanmasını hızlandırdı.'],
      q: 'Meclis-i Mebusan hangi tarihte dağıtıldı?', a: '11 Nisan 1920',
      h: 'İstanbul’da meclis kapandı (11 Nisan). Ankara’da meclis açıldı (23 Nisan).' }
  ],
  timeline: [
    [1919.39, '23 Mayıs 1919', 'Albay Mehmet Şefik Kuva-yı Milliye’yi önerdi'],
    [1919.7, '12 Eylül 1919', 'Temsil Heyeti İstanbul ile iletişimi kesti'],
    [1919.8, '20-22 Ekim 1919', 'Amasya Görüşmeleri'],
    [1919.98, '27 Aralık 1919', 'Temsil Heyeti Ankara’ya geldi'],
    [1920.03, '12 Ocak 1920', 'Son Osmanlı Mebusan Meclisi açıldı'],
    [1920.07, '26/27 Ocak 1920', 'Akbaş Cephaneliği baskını'],
    [1920.08, '28 Ocak 1920', 'Misak-ı Milli kabul edildi'],
    [1920.09, '1 Şubat 1920', 'İngilizler Bandırma’yı işgal etti'],
    [1920.12, '12 Şubat 1920', 'I. Londra Konferansı'],
    [1920.13, '17 Şubat 1920', 'Misak-ı Milli dünyaya duyuruldu'],
    [1920.17, '3 Mart 1920', 'Ali Rıza Paşa istifa etti'],
    [1920.21, '16 Mart 1920', 'İstanbul resmen işgal edildi'],
    [1920.28, '11 Nisan 1920', 'Meclis-i Mebusan dağıtıldı'],
  ],
  pairs: [
    ['Mehmet Şefik (Aker)', 'Kuva-yı Milliye’nin kurucusu'], ['Salih Paşa', 'Amasya Görüşmeleri'],
    ['Köprülü Hamdi Bey', 'Akbaş baskını'], ['Manastırlı Hamdi Bey', 'İşgal telgrafı'],
    ['Felah-ı Vatan', 'Mebusan’daki grup'], ['Şerif Paşa', 'Açılış beyannamesini okudu'],
    ['Ahmet Anzavur', 'Akbaş silahlarına saldırdı'], ['De Robeck', 'İngiliz politikasını eleştirdi'],
    ['10. Kafkas Tümeni', 'Şehzadebaşı baskını'], ['121', 'Misak-ı Milli imzası'],
  ],
};

export const rows = `
6|4|Kuva-yı Milliye|Kuva-yı Milliye teriminin dar anlamı nedir?|Düzenli olmayan silahlı birlikler (Milli Kuvvetler)|Milletin her türlü fedakârlığı|Düzenli ordu|Temsil Heyeti|Dar anlamda düzensiz silahlı birliklerdir.
6|4|Kuva-yı Milliye|Kuva-yı Milliye teriminin geniş anlamı nedir?|Milletin bağımsızlığı için yapılan her türlü girişim ve fedakârlık|Sadece efelerin birlikleri|İstanbul hükümetinin ordusu|Yabancı gönüllüler|Geniş anlamda her türlü girişim ve fedakârlıktır.
6|4|Kuva-yı Milliye|Kuva-yı Milliye’nin kurulmasındaki en büyük gerekçe nedir?|Mondros’a göre ordunun terhis edilip silahların depolanması|Paris Konferansı’nın açılması|Saltanatın kaldırılması|Sevr’in imzalanması|Ordusuz millet mücadele edemezdi.
6|4|Kuva-yı Milliye|Kuva-yı Milliye ilk kez nerede kuruldu?|Batı Anadolu|Doğu Anadolu|Trakya|Karadeniz|İzmir’in işgalinden sonra Batı Anadolu’da kuruldu.
6|4|Kuva-yı Milliye|Kuva-yı Milliye’nin kesin kuruluşunu işaret eden yazıyı 23 Mayıs’ta kim gönderdi?|Albay Mehmet Şefik (Aker) Bey|Ali Fuat Paşa|Kazım Karabekir|Mustafa Kemal|57. Tümen Komutanı Mehmet Şefik Bey gönderdi.
6|4|Kuva-yı Milliye|Albay Mehmet Şefik Bey’in ikna ettiği efeler arasında hangisi yoktur?|Çakırcalı Mehmet Efe|Yörük Ali Efe|Hüseyin Efe|Demirci Mehmet Efe|Görüştüğü efeler Yörük Ali, Hüseyin ve Demirci Mehmet Efe’dir.
6|4|Kuva-yı Milliye|Sivas Kongresi’nde Garbi Anadolu Kuva-yı Milliye Komutanlığı’na kim getirildi?|Ali Fuat (Cebesoy) Paşa|Kazım Karabekir|Refet Bey|Mehmet Şefik Bey|20. Kolordu Komutanı Ali Fuat Paşa getirildi.
6|4|Kuva-yı Milliye|İstanbul hükümetinin Kuva-yı Milliye’nin kaldırılması için gönderdiği telgraflar ne sonuç verdi?|Hiçbir yerde dikkate alınmadı, birlikler güçlendirildi|Birlikler hemen dağıtıldı|Efeler İstanbul’a teslim oldu|Ali Fuat Paşa görevden alındı|Bakanların istekleri dikkate alınmadı.
6|4|Kuva-yı Milliye|Kuva-yı Milliye ilk ciddi sınavını nerede verdi?|Urla ve Ayvalık|Sakarya ve İnönü|Maraş ve Antep|Kars ve Ardahan|Urla ve Ayvalık direnişleri başarılı oldu.
6|4|Kuva-yı Milliye|Ayvalık’taki direnişi yöneten 172. Alay Komutanı kimdir?|Ali (Çetinkaya) Bey|Kazım Bey|Mehmet Şefik Bey|Refet Bey|172. Alay Komutanı Ali (Çetinkaya) Bey’dir.
6|5|Hükümetler|Temsil Heyeti İstanbul ile Anadolu arasındaki iletişimi hangi tarihte kesti?|12 Eylül 1919|28 Mayıs 1919|20 Ekim 1919|16 Mart 1920|12 Eylül 1919’da iletişim kesildi.
6|5|Hükümetler|Temsil Heyeti’nin İstanbul ile iletişimi kesmesinin amacı nedir?|Damat Ferit hükümetini düşürmek|Padişahı tahttan indirmek|İngilizlerle anlaşmak|Seçimleri iptal etmek|Amaç Damat Ferit hükümetini düşürmekti.
6|5|Hükümetler|Damat Ferit’in istifasından sonra hükümeti kim kurdu?|Ali Rıza Paşa|Salih Paşa|Tevfik Paşa|Ahmet İzzet Paşa|Ali Rıza Paşa hükümeti kuruldu.
6|5|Hükümetler|Mustafa Kemal’in Ali Rıza Paşa hükümetine önerileri arasında hangisi yoktur?|Hükümetin hemen Ankara’ya taşınması|Erzurum ve Sivas kararlarına saygı|Meclis toplanana kadar taahhüde girilmemesi|Barış konferansına milli davayı kavramış kişilerin gönderilmesi|Ankara’ya taşınma önerilmedi.
6|5|Hükümetler|Ali Rıza Paşa hükümeti Temsil Heyeti’nden ne istedi?|İttihatçılarla ilişkisi olmadığını ve hükümet işlerine karışmayacağını açıklamasını|Ordu kurmasını|İstanbul’a taşınmasını|Mustafa Kemal’i teslim etmesini|Hükümet işbirliği ve bu açıklamaları istedi.
6|5|Amasya|Amasya Görüşmeleri hangi tarihlerde yapıldı?|20-22 Ekim 1919|21/22 Haziran 1919|4-11 Eylül 1919|16-29 Kasım 1919|Görüşmeler 20-22 Ekim 1919’dadır.
6|5|Amasya|Amasya Görüşmelerinde İstanbul hükümetini temsil eden kimdir?|Bahriye Nazırı Salih Paşa|Harbiye Nazırı Cemal Paşa|Ali Rıza Paşa|Damat Ferit|Salih Paşa İstanbul hükümetini temsil etti.
6|5|Amasya|Amasya Görüşmelerinde Temsil Heyeti’ni temsil edenler arasında hangisi yoktur?|Kazım Karabekir|Mustafa Kemal|Rauf Bey|Bekir Sami Bey|Mustafa Kemal, Rauf ve Bekir Sami Beyler katıldı.
6|5|Amasya|Amasya Görüşmelerinde dış yardımlar için hangi şart kondu?|Uzmanlarca tespit edilip meclisçe kabul edilmesi|Padişahın onayı|İngiltere’nin onayı|Hiçbir şart konmadı|Yardımlar uzman tespiti ve meclis kabulüyle alınacaktı.
6|5|Amasya|Amasya Görüşmelerine göre hangi cemiyet hukuki bir kuruluş olarak kabul edilecekti?|Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti|Hürriyet ve İtilaf|İngiliz Muhipleri|Wilson Prensipleri|Müdafaa-i Hukuk’un hukuki kabulü kararlaştırıldı.
6|6|Amasya|Amasya Görüşmelerine göre Meclis-i Mebusan nerede toplanmalıydı?|Anadolu’da güvenli bir yerde|İstanbul’da|Paris’te|Edirne’de|Meclisin Anadolu’da güvenli bir yerde toplanması istendi.
6|6|Amasya|Amasya Görüşmelerinin gizli protokollerinde hangisi yoktur?|Saltanatın kaldırılması|İzmir için protesto ve miting|Aydın Kuva-yı Milliyesi’nin desteklenmesi|İngiliz Muhipleri’nin faaliyetinin önlenmesi|Saltanatın kaldırılması gündemde değildi.
6|6|Amasya|Amasya Görüşmelerinin önemi hangisidir?|Temsil Heyeti’nin İstanbul hükümetince resmen tanınması|Sevr’in imzalanması|Saltanatın kaldırılması|TBMM’nin açılması|İstanbul hükümeti Temsil Heyeti’ni resmen tanıdı.
6|6|Amasya|Amasya Görüşmelerinde varılan kararlardan hangisi uygulanabilmiştir?|Seçimlerin yapılması ve meclisin açılması|Meclisin Anadolu’da toplanması|İzmir’in tahliyesi|Batı Trakya göçmenlerinin nakli|Sadece seçim ve meclis maddesi uygulanabildi.
6|6|Amasya|16-29 Kasım 1919 Sivas görüşmelerinde hangi konularda karar alındı?|Seçimlerin yapılması ve meclisin açılması|Ankara’nın başkent olması|Saltanatın kaldırılması|Ordunun terhisi|Komutanlar ile Temsil Heyeti seçim ve meclis kararı aldı.
6|6|Ankara|Temsil Heyeti’nin Sivas’tan ayrılmasının sebeplerinden biri hangisidir?|Sivas’ın batı cephesine uzak olması|Sivas’ın işgal edilmesi|Sivas halkının karşı çıkması|Sivas’ta kongre yapılamaması|Sivas güvenliydi ama batı cephesine uzaktı.
6|6|Ankara|Ankara’nın merkez seçilmesinde etkili olan unsurlardan hangisi yoktur?|Denize kıyısının olması|Demiryolunun Ankara’ya uzanması|Telgraf ve postanın kontrol edilebilmesi|Halkın Milli Mücadele’ye sempatisi|Ankara’nın denize kıyısı yoktur.
6|6|Ankara|Temsil Heyeti’ni Ankara’ya getiren en önemli etken hangisidir?|Ankara halkının Milli Mücadele’ye duyduğu yakınlık ve sempati|Ankara’nın büyük bir şehir olması|İngilizlerin Ankara’da olmaması|Padişahın Ankara’yı önermesi|En önemli etken halkın sempatisiydi.
6|7|Ankara|Temsil Heyeti Ankara’ya hangi tarihte geldi?|27 Aralık 1919|18 Aralık 1919|23 Nisan 1920|12 Ocak 1920|27 Aralık 1919’da Ankara’ya geldi.
6|7|Ankara|Temsil Heyeti Sivas’tan Ankara’ya giderken hangi şehre uğramadı?|Konya|Kayseri|Kırşehir|Kaman|Yol: Kayseri, Kırşehir, Kaman, Beynam.
6|7|Seçim|Padişah Mebusan Meclisi’ni hangi tarihte feshetmişti?|21 Aralık 1918|12 Ocak 1920|11 Nisan 1920|30 Ekim 1918|21 Aralık 1918’de fermanla feshedildi.
6|7|Seçim|Kasım-Aralık 1919 seçimlerinde kaç milletvekili seçildi?|168|121|350|72|Toplam 168 milletvekili seçildi.
6|7|Seçim|Mustafa Kemal hangi ilden milletvekili seçildi?|Erzurum|Ankara|Sivas|Samsun|Erzurum milletvekili seçildi.
6|7|Seçim|Mustafa Kemal’in milletvekillerine direktifleri arasında hangisi yoktur?|Saltanatın kaldırılması|Müdafaa-i Hukuk grubunun kurulması|Kendisinin meclis başkanı seçilmesi|Misak-ı Milli’nin kabulü|Saltanatın kaldırılması direktif değildi.
6|7|Seçim|Mustafa Kemal neden İstanbul’daki meclise gitmedi?|İşgal altında toplanan meclisin serbest çalışamayacağını düşündüğü için|Seçimi kaybettiği için|Hasta olduğu için|Padişah izin vermediği için|İşgal altındaki meclis özgür karar alamazdı.
6|7|Mebusan|Son Osmanlı Mebusan Meclisi hangi tarihte açıldı?|12 Ocak 1920|28 Ocak 1920|16 Mart 1920|23 Nisan 1920|12 Ocak 1920’de açıldı.
6|7|Mebusan|Mebusan Meclisi’nin açılış beyannamesini kim okudu?|Dahiliye Nazırı Şerif Paşa|Vahdettin|Ali Rıza Paşa|Salih Paşa|Şerif Paşa padişahın beyannamesini okudu.
6|7|Mebusan|Padişah meclisin açılışını neden geciktirmek istedi?|Seçimleri milliyetçiler ve İttihatçıların kazandığını ileri sürdüğü için|Hasta olduğu için|Paris’e gideceği için|Meclis binası olmadığı için|Seçim sonuçlarından memnun değildi.
6|8|Mebusan|Milletvekilleri Meclis-i Mebusan’da hangi grubu kurdu?|Felah-ı Vatan|Müdafaa-i Hukuk|Halk Fırkası|Hürriyet ve İtilaf|Müdafaa-i Hukuk yerine Felah-ı Vatan kuruldu.
6|8|Mebusan|Milletvekillerinin Müdafaa-i Hukuk grubunu kurmamalarının sebebi nedir?|Padişaha karşı Anadolu’nun etkisinde olmadıkları imajını vermek|İngilizlerin yasaklaması|Sayılarının az olması|Mustafa Kemal’in vazgeçmesi|Anadolu’nun etkisinde değiliz imajı vermek istediler.
6|8|Mebusan|Milletvekilleri Mustafa Kemal’i neden meclis başkanı seçmedi?|Temsil Heyeti başkanını seçmek şüpheleri meclise çekeceği için|Milletvekili olmadığı için|Ankara’da olduğu için padişah istemediği için|Yaşı tutmadığı için|Bu seçim saldırıya fırsat verecekti.
6|8|Misak|Misak-ı Milli için gizli toplantılar hangi tarihte başladı?|22 Ocak 1920|12 Ocak 1920|28 Ocak 1920|17 Şubat 1920|22 Ocak’ta gizli toplantılar başladı.
6|8|Misak|Misak-ı Milli hangi tarihte kabul edildi?|28 Ocak 1920|12 Ocak 1920|17 Şubat 1920|16 Mart 1920|28 Ocak 1920’de kabul edildi.
6|8|Misak|Misak-ı Milli tarihe hangi adla geçmiştir?|Milli Yemin, Milli Ant|Milli Beyanname|Milli Kongre|Milli Ordu|Misak-ı Milli “Milli Yemin, Milli Ant” demektir.
6|8|Misak|Misak-ı Milli kaç milletvekili tarafından imzalandı?|121|168|350|52|121 milletvekili imzaladı.
6|8|Misak|Misak-ı Milli’ye göre Arap çoğunluklu ve Mondros’ta işgal altındaki yerlerin geleceği nasıl belirlenir?|Halkın özgür oylarıyla|Padişahın kararıyla|İngiltere’nin kararıyla|Savaşla|Halkoylamasıyla belirlenecekti.
6|8|Misak|Misak-ı Milli’ye göre Osmanlı-İslam çoğunluğunun yaşadığı yerler için ne söylenir?|Hiçbir nedenle ayrılmaz bir bütündür|Halkoyuyla ayrılabilir|Manda altına girebilir|Yunanistan’a bırakılabilir|Bu bölgeler bölünmez bir bütündür.
6|8|Misak|Misak-ı Milli’de halkoylaması öngörülen yerler arasında hangisi yoktur?|İstanbul|Kars|Ardahan|Batı Trakya|Kars, Ardahan, Batum ve Batı Trakya için halkoylaması istendi.
6|8|Misak|Misak-ı Milli’ye göre Boğazların ticarete açılması hangi şarta bağlıdır?|İstanbul ve Marmara’nın güvenliğinin sağlanması|Rusya’nın onayı|Boğazların Yunanistan’a verilmesi|Milletler Cemiyeti kontrolü|İstanbul ve Marmara’nın güvenliği saklı kalmalıdır.
6|8|Misak|Misak-ı Milli’ye göre azınlık hakları hangi şartla tanınır?|Komşu ülkelerdeki Müslümanların da aynı haklardan yararlanması|Azınlıkların vergi vermemesi|İngiltere’nin garanti vermesi|Azınlıkların ayrı devlet kurması|Karşılıklılık esası benimsendi.
6|8|Misak|Misak-ı Milli’nin “siyasi, adli ve mali gelişmemizi önleyecek sınırlamalara karşıyız” maddesi neyi hedefler?|Tam bağımsızlığı ve kapitülasyonlara karşı çıkmayı|Manda yönetimini|Saltanatın güçlenmesini|Azınlıklara ayrıcalığı|Tam bağımsızlık esası vurgulanır.
6|8|Misak|Misak-ı Milli hangi tarihte basına ve dünya parlamentolarına duyuruldu?|17 Şubat 1920|28 Ocak 1920|16 Mart 1920|23 Nisan 1920|17 Şubat 1920’de duyuruldu.
6|8|Misak|Misak-ı Milli’nin esasları hangi kongrelerde belirlenmiştir?|Erzurum ve Sivas|Edirne ve Balıkesir|Havza ve Amasya|Paris ve Londra|Esaslar Erzurum ve Sivas kararlarıdır.
6|9|Misak|Misak-ı Milli’nin kabulü İtilaf devletlerini hangi adıma yöneltti?|İstanbul’un resmen işgaline|Ankara’nın tanınmasına|Mondros’un iptaline|Sevr’in yumuşatılmasına|Telaşa düşen İtilaf İstanbul’u işgal etti.
6|9|Cemal-Cevat|İtilaf devletleri Ocak 1920’de hangi iki komutanın görevden alınmasını istedi?|Harbiye Nazırı Cemal Paşa ve Genelkurmay Başkanı Cevat Paşa|Ali Fuat Paşa ve Kazım Karabekir|Salih Paşa ve Şerif Paşa|Rauf Bey ve Kara Vasıf|Kuva-yı Milliye’yi destekledikleri için istendi.
6|9|Cemal-Cevat|Mustafa Kemal, Cemal ve Cevat Paşalara ne tembihledi?|İstifa etmemelerini|Ankara’ya gelmelerini|İngilizlere teslim olmalarını|Orduyu dağıtmalarını|Görevden ayrılmaları İtilaf’ın elini güçlendirecekti.
6|9|Akbaş|Akbaş Cephaneliği nerededir?|Gelibolu|Bandırma|Balıkesir|İzmit|Akbaş cephaneliği Gelibolu’dadır.
6|9|Akbaş|Akbaş Cephaneliğinde yaklaşık kaç tüfek bulunuyordu?|80 bin|20 bin|100 bin|8 bin|80 bin tüfek ve 20 bin sandık cephane vardı.
6|9|Akbaş|Akbaş baskınını gerçekleştiren kimdir?|Köprülü Hamdi Bey|Manastırlı Hamdi Bey|Ahmet Anzavur|Kara Vasıf|Balıkesir Heyet-i Merkeziyesi’nden Köprülü Hamdi Bey.
6|9|Akbaş|Akbaş baskını öncesi keşif yapan kimdir?|Dramalı Rıza Bey|Köprülü Hamdi Bey|Mehmet Şefik Bey|Ali Çetinkaya|Dramalı Rıza Bey ve bir arkadaşı keşif yaptı.
6|9|Akbaş|Akbaş baskını hangi gece yapıldı?|26/27 Ocak 1920|15/16 Mart 1920|8/9 Temmuz 1919|21/22 Haziran 1919|Baskın 26/27 Ocak gecesi yapıldı.
6|9|Akbaş|Akbaş baskını üzerine İngilizler hangi şehri işgal etti?|Bandırma|Gelibolu|Balıkesir|Bursa|1 Şubat 1920’de Bandırma işgal edildi.
6|9|Akbaş|İngilizler Bandırma’yı neden bir gün sonra boşalttı?|Halkın şiddetli protestoları nedeniyle|Fransızlar istediği için|Silahlar bulunduğu için|Kuva-yı Milliye saldırdığı için|Halkın protestoları karşısında çekildiler.
6|10|Akbaş|Akbaş silahlarını ele geçirmek için Yenice’ye saldıran isyancı kimdir?|Ahmet Anzavur|Çerkez Ethem|Demirci Mehmet Efe|Ali Galip|Anzavur silahları ele geçirmeye çalıştı.
6|10|Akbaş|Dramalı Rıza Bey Anzavur’un ikinci saldırısı karşısında ne yaptı?|Silahları ve cephaneyi havaya uçurdu|Silahları teslim etti|Kaçtı|İngilizlerden yardım istedi|Silahlar düşmana kalmasın diye havaya uçuruldu.
6|10|Londra|I. Londra Konferansı hangi tarihte toplandı?|12 Şubat 1920|18 Ocak 1919|16 Mart 1920|10 Ağustos 1920|12 Şubat 1920’de toplandı.
6|10|Londra|I. Londra Konferansı’nda İstanbul’un işgaline karşı çıkan devletler hangileridir?|İtalya ve Fransa|ABD ve Japonya|İngiltere ve Yunanistan|Rusya ve Almanya|İtalya ve Fransa karşı çıktı.
6|10|Londra|Lloyd George, İstanbul’un işgali için hangi yanlış bilgiyi verdi?|Maraş’ta Ermenilerin katledildiğini|İzmir’de Rumların öldürüldüğünü|Ankara’nın İngiltere’ye savaş açtığını|Padişahın kaçtığını|Maraş hakkında yanlış bilgiler verdi.
6|10|Londra|İngilizlerin isteklerini 5 Mart’ta kabul ettirmesine yol açan gelişme hangisidir?|Ali Rıza Paşa hükümetinin 3 Mart’ta istifası|Misak-ı Milli’nin kabulü|Akbaş baskını|TBMM’nin açılması|Ali Rıza Paşa’nın istifası işgali yeniden gündeme getirdi.
6|10|Londra|Londra’da belirlenen barış şartları arasında hangisi yoktur?|İstanbul’un Yunanistan’a verilmesi|Trakya’nın Çatalca’ya kadar Yunanlılara bırakılması|Boğazların uluslararası kontrole alınması|Doğu Anadolu’da Ermenistan kurulması|İstanbul Yunanistan’a verilmeyecekti.
6|10|Londra|Lloyd George konferansta Mustafa Kemal’i hangi görevde sanıyordu?|Erzurum Valisi|Sivas Valisi|Harbiye Nazırı|Sadrazam|Lloyd George onun Erzurum Valisi olduğunu ileri sürüyordu.
6|10|Londra|Londra’da alınacak tedbirlere göre İstanbul’un işgali ne zamana kadar sürecekti?|Barış anlaşması kabul edilene kadar|Bir yıl|Meclis açılana kadar|Süresiz|İşgal barış kabul edilene kadar sürecekti.
6|11|İşgal|Amiral De Robeck 9 Mart’ta Lord Curzon’a yazdığı yazıda neyi eleştirdi?|İzmir ve Trakya’nın Yunanlılara verilmesini|İstanbul’un geç işgal edilmesini|Fransızların tutumunu|Misak-ı Milli’yi|Kararların genel bir savaşı tetikleyeceğini söyledi.
6|11|İşgal|İstanbul’un resmi işgali hangi tarih ve saatte yapılacaktı?|16 Mart 1920 saat 10.00|15 Mart 1920 saat 05.45|12 Ocak 1920 saat 14.00|23 Nisan 1920 saat 13.45|İşgal 16 Mart 1920 saat 10.00 için planlandı.
6|11|İşgal|İstanbul’un işgali gecesi Şehzadebaşı’nda baskına uğrayan birlik hangisidir?|10. Kafkas Tümeni|57. Tümen|20. Kolordu|15. Kolordu|10. Kafkas Tümeni binası basıldı.
6|11|İşgal|İşgal sabahı geceliğiyle tutuklanan eski Harbiye Nazırı kimdir?|Cemal Paşa|Cevat Paşa|Salih Paşa|Şerif Paşa|Cemal Paşa giyinmesine izin verilmeden tutuklandı.
6|11|İşgal|İşgal beyannamesine göre taşrada isyan çıkarsa ne olacaktı?|İstanbul Türklerden alınacaktı|Padişah görevden alınacaktı|Ankara bombalanacaktı|Meclis kapatılacaktı|Beyannamede bu tehdit yer aldı.
6|11|İşgal|İşgal beyannamesinde hangisi yoktur?|İşgalin kalıcı olduğu|İşgalin geçici olduğu|Saltanatın nüfuzunun güçlendirileceği|İstanbul’dan verilen emirlere uyulması gerektiği|Beyanname işgalin geçici olduğunu söylüyordu.
6|11|İşgal|İstanbul’un işgali sırasında İngilizlerce tutuklanan milletvekilleri hangileridir?|Rauf Bey ve Kara Vasıf Bey|Mustafa Kemal ve Ali Fuat|Hüseyin Kazım ve Abdülaziz Mecdi|Bekir Sami ve Salih Paşa|Kara Vasıf ve Rauf Bey tutuklandı.
6|11|İşgal|Temsil Heyeti İstanbul’un işgalini kimin telgrafıyla öğrendi?|Manastırlı Hamdi Bey|Köprülü Hamdi Bey|Dramalı Rıza Bey|Şerif Paşa|Telgrafçı Manastırlı Hamdi Bey haber verdi.
6|12|İşgal|Mustafa Kemal’in İstanbul’un işgali üzerine verdiği emirler arasında hangisi yoktur?|Hristiyan halkın sürgün edilmesi|İstanbul ile haberleşmenin kesilmesi|İngiliz kontrol subaylarının rehin alınması|Protesto telgraflarından ücret alınmaması|Hristiyan halka dokunulmayacaktı.
6|12|İşgal|İngilizlerin Anadolu’ya asker sevkini engellemek için hangi geçit kapatıldı?|Geyve Boğazı|Gülek Boğazı|Çanakkale Boğazı|Kazlıgöl|Geyve Boğazı kapatılıp köprüler uçuruldu.
6|12|İşgal|İstanbul’un işgaline misilleme olarak İngiliz askerlerinin kovalandığı şehir hangisidir?|Eskişehir|Ankara|Sivas|Konya|Eskişehir’de İngilizlere misilleme yapıldı.
6|12|Ferit|Salih Paşa hükümeti kaç gün sonra istifa etti?|28|10|100|7|8 Mart’ta kurulan hükümet 28 gün sonra istifa etti.
6|12|Ferit|“Ben istersem Rum Patriğini de Ermeni Patriğini de getiririm.” sözü kime aittir?|Vahdettin|Damat Ferit|Lloyd George|Ali Rıza Paşa|Padişah, Damat Ferit’e itiraz edenlere böyle cevap verdi.
6|12|Ferit|Damat Ferit’in sadarete gelmesine itiraz etmek için padişaha giden meclis başkanvekili kimdir?|Hüseyin Kazım Bey|Rauf Bey|Kara Vasıf Bey|Abdülaziz Mecdi Bey|Hüseyin Kazım Bey padişaha gitti.
6|12|Ferit|Meclis-i Mebusan hangi tarihte dağıtıldı?|11 Nisan 1920|16 Mart 1920|23 Nisan 1920|21 Aralık 1918|Damat Ferit hükümeti 11 Nisan 1920’de dağıttı.
6|12|Ferit|Meclis-i Mebusan’ın dağıtılmasının sonucu ne oldu?|Ankara’da milli bir meclisin toplanması hızlandı|Milli Mücadele sona erdi|Padişah Ankara’ya geçti|Misak-ı Milli iptal edildi|Bu karar Ankara’daki meclisi hızlandırdı.
`;
