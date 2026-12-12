// EKYS: medya sitesindeki ATİ101 ünite 9 kopyasıdır (ünite no 7 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 9 · TBMM’nin açılışı, isyanlar ve Milli Mücadele basını. Kaynak: inkilap-tarihi/pdf/ati101_unite9.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 7,
  title: 'TBMM’nin Açılışı ve İç İsyanlar',
  short: 'TBMM',
  color: '#B22234',
  e: '🏛️',
  cards: [
    {
      "id": "ek-akif",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/d482592b-37c7-48b4-b6e5-25f404d401ea.pdf#page=189",
      "e": "🔎",
      "t": "Kastamonu’dan okura ulaşan söz",
      "p": 189,
      "s": [
        "Mehmet Âkif Kastamonu’da halka seslendi.",
        "Nasrullah Camisi’ndeki vaazında Millî Mücadele’yi destekledi.",
        "Vaaz, yani halka yapılan dinî konuşma, **Sebilürreşad** dergisinde yayımlandı.",
        "Böylece konuşma cami dışındaki okurlara da ulaştı."
      ],
      "q": "Mehmet Âkif’in konuşmasını okura taşıyan dergi hangisidir?",
      "a": "Sebilürreşad.",
      "h": "Konuşmacı, cami ve dergiyi birlikte hatırla.",
      "x": [
        "✅ Konuşma **Sebilürreşad** dergisinde yayımlandı.",
        "❌ Konuşma **Nutuk** adlı eserin bir bölümüdür."
      ],
      "practice": "Bir sergide Nasrullah Camisi’ndeki konuşmanın basılı metni yer alıyor. Hangi eşleştirme bu belgeyi doğru tanıtır?"
    },
    { id: '9-yol', e: '🛤️', t: 'Meclise giden yol: 17 Mart genelgesi', p: 2,
      s: ['İtilaf devletleri **16 Mart 1920**’deki işgali **geçici** diye duyurdu.',
          'Ama Meclis-i Mebusan **basıldı**. İki milletvekili tutuklandı.',
          '**17 Mart 1920**’de Mustafa Kemal kolordu komutanlarına bir genelge gönderdi.',
          'Genelgede şöyle dedi: **Kanun-ı Esasi**, yani anayasanın koruduğu **yasama ve yürütme gücü** artık yoktur.',
          'Bu yüzden bir **Meclis-i Müessisan**, yani Kurucu Meclis oluşturmak gerekir.',
          'Bu meclis **15 gün** içinde toplanmalıdır.'],
      x: ['Müessisan = **kuran**. Meclis-i Müessisan = **Kurucu** Meclis.'],
      q: 'Mustafa Kemal 17 Mart 1920 genelgesinde nasıl bir meclis istedi?', a: 'Meclis-i Müessisan (Kurucu Meclis)',
      h: '17 Mart: “Kurucu meclis lazım.” Tepki gelince ad değişti.' },
    { id: '9-secim', e: '🗳️', t: '19 Mart 1920 seçim genelgesi', p: 3,
      s: ['**Kurucu** kelimesine tepki geldi. Bu yüzden meclisin adı **Büyük Millet Meclisi** oldu.',
          '**19 Mart 1920**’de yeni bir genelge yayınlandı. Bu genelge bir seçim kanunu gibiydi.',
          'Ankara’da **olağanüstü yetkili** bir meclis toplanacaktı.',
          'Seçim bölgesi **sancaktı**. Her sancaktan **5 üye** seçilecekti.',
          'Her parti, grup ve dernek aday gösterebilirdi. Herkes **bağımsız aday** da olabilirdi.',
          'Oy **gizli** verilecekti. Kazanan **salt çoğunlukla** belirlenecekti. Seçim 15 gün içinde bitecekti.'],
      x: ['Amasya Genelgesi: her sancaktan **3** delege. Bu delegeler Sivas’a gidecekti.',
          '19 Mart Genelgesi: her sancaktan **5** üye. Bu üyeler Ankara’ya gidecekti.'],
      q: '19 Mart 1920 genelgesine göre her sancaktan kaç üye seçilecekti?', a: '5',
      h: 'Amasya 3, Ankara 5. Seçim bölgesi sancak, oy gizli.' },
    { id: '9-mebusan', e: '🧳', t: 'İstanbul’dan kaçan mebuslar ve bina', p: 6,
      s: ['Seçimler bazı yerlerde **kolay** yapıldı.',
          'Bazı yerlerde ise zor oldu. Çünkü İstanbul ve İtilaf devletleri halkı **kışkırtıyordu**.',
          'İstanbul’dan **kaçıp Ankara’ya gelen** Mebusan üyeleri de milletvekili olabilecekti.',
          'Ankara’da meclis binası yoktu. Yapımı süren **İttihat ve Terakki Kulübü** binası hızla bitirildi.',
          'Mustafa Kemal meclisin **23 Nisan 1920 Cuma** günü açılacağını duyurdu.',
          'Meclis açıldıktan sonra herkes işi için **meclise** başvuracaktı.'],
      q: 'TBMM için hangi bina kullanıldı?', a: 'Yapımı süren İttihat ve Terakki Kulübü binası',
      h: 'Bina: İttihat ve Terakki Kulübü, Ulus. Mebusan’dan kaçanlar da vekil oldu.' },
    { id: '9-acilis', e: '🎉', t: '23 Nisan 1920: Meclis açıldı', p: 7,
      s: ['Önce **Hacı Bayram-ı Veli Camii**’nde Cuma namazı kılındı.',
          'Kuran ve **Buhari**’den hadisler okundu.',
          'Sonra tekbirlerle **Ulus**’taki meclis binasına gelindi. Kurbanlar kesildi.',
          'Meclis saat **13.45**’te açıldı.',
          'Açış konuşmasını en yaşlı üye yaptı. Bu kişi **Sinop Milletvekili Şerif Bey** idi.',
          'Ankara Milletvekili **Mustafa Kemal** de konuştu. Meclisin **olağanüstü yetkilerle** çalışacağını söyledi.'],
      x: ['Son Mebusan’ı açan: Dahiliye Nazırı **Şerif Paşa**. Tarih 12 Ocak 1920.',
          'TBMM’yi açan: en yaşlı üye **Sinop Milletvekili Şerif Bey**. Tarih 23 Nisan 1920.'],
      q: 'TBMM’nin açış konuşmasını kim yaptı?', a: 'En yaşlı üye Sinop Milletvekili Şerif Bey',
      h: 'Cuma namazı, Hacı Bayram, saat 13.45, en yaşlı Şerif Bey.' },
    { id: '9-baskan', e: '👤', t: '24 Nisan: Başkan ve önerge', p: 7,
      s: ['**24 Nisan 1920**’de Mustafa Kemal **meclis başkanı** seçildi.',
          'Onun önergesi, yani teklifi aynen kabul edildi. Önergede beş madde vardı.'],
      x: ['1. Hükümet kurmak **zorunludur**.',
          '2. Geçici bir hükümet başkanı veya **padişaha vekil** seçilemez.',
          '3. Meclisteki milli irade vatanın kaderine el koymuştur. **TBMM’nin üstünde bir kuvvet yoktur.**',
          '4. TBMM **yasama ve yürütme** yetkilerini kendinde toplar.',
          '5. Meclisten seçilen bir heyet hükümet işlerine bakar. **Meclis başkanı** bu heyetin de başkanıdır.'],
      q: 'Mustafa Kemal’in önergesine göre TBMM hangi yetkileri kendinde toplar?', a: 'Yasama ve yürütme',
      h: '“TBMM’nin üstünde kuvvet yoktur.” Meclis hem kanun yapar hem yönetir.' },
    { id: '9-ilkadim', e: '⚖️', t: 'İlk kanunlar ve nota', p: 9,
      s: ['24 Nisan ile 2 Mayıs arasında hükümet kurulamadı.',
          'Bu sırada işleri **Mustafa Kemal ve birkaç kişi** yürüttü.',
          '**29 Nisan 1920**’de **Hıyanet-i Vataniye Kanunu** kabul edildi.',
          'Aynı gün **İstiklal Mahkemeleri** kurulmasına karar verildi.',
          '**30 Nisan**’da Avrupa devletlerine bir nota, yani resmi mektup gönderildi.',
          'Notada şu yazıyordu: Türkiye’de **tek meşru söz sahibi TBMM**’dir. Onun onaylamadığı antlaşma **tanınmaz**.'],
      x: ['Hıyanet-i Vataniye = **vatana ihanet**.',
          'İstiklal Mahkemesi = **bağımsızlık** mahkemesi.'],
      q: 'Hıyanet-i Vataniye Kanunu hangi tarihte kabul edildi?', a: '29 Nisan 1920',
      h: '29 Nisan: hain kanunu + İstiklal Mahkemesi. 30 Nisan: “Tek meşru biz’iz” notası.' },
    { id: '9-hukumet', e: '🗂️', t: 'İlk hükümet: İcra Vekilleri Heyeti', p: 9,
      s: ['**2 Mayıs 1920**’de İcra Vekilleri Heyeti kanunu çıktı. Bu heyet, yani Bakanlar Kurulu demektir.',
          '**3 Mayıs**’ta bakanlar **meclisin içinden** seçildi.',
          'Heyetin başkanı **Mustafa Kemal** oldu.',
          'Müdafaa-i Milliye Vekili **Fevzi Paşa** oldu. Erkân-ı Harbiye Reisi, yani Genelkurmay Başkanı **İsmet Bey** oldu.',
          'Hariciye Vekili **Bekir Sami Bey**, Maarif Vekili **Rıza Nur** oldu.',
          'Sıhhiye Vekili **Dr. Adnan Bey**, Dahiliye Vekili **Cami Bey**, Maliye Vekili Hakkı Behiç oldu.'],
      x: ['Vekil = **bakan**. İcra Vekilleri Heyeti = **Bakanlar Kurulu**.',
          'Müdafaa-i Milliye = **Milli Savunma**. Hariciye = **Dışişleri**. Maarif = **Eğitim**.'],
      q: 'İlk TBMM hükümetinde Müdafaa-i Milliye Vekili kimdir?', a: 'Fevzi Paşa',
      h: 'Savunma Fevzi, Genelkurmay İsmet, Dışişleri Bekir Sami.' },
    { id: '9-nitelik', e: '🧱', t: 'TBMM’nin nitelikleri', p: 10,
      s: ['TBMM **millidir**. Çünkü halkın seçtiği vekillerden oluştu.',
          'TBMM **halkçıdır**. Egemenliği milletten aldı. Halkın sorunlarıyla ilgilendi.',
          'TBMM **kurucudur**. Olağanüstü şartlarda kuruldu.',
          '**Türkiye Devletini** bu meclis kurdu.',
          'TBMM’de **kuvvetler birliği** ilkesi vardı. Hükümet sistemi **meclis hükümeti** idi.'],
      x: ['Kuvvetler **birliği**: yasama ve yürütme **tek elde**, yani TBMM’de.',
          'Kuvvetler **ayrılığı**: yasama, yürütme ve yargı **ayrı ellerde**.'],
      q: 'TBMM hangi hükümet sistemini benimsedi?', a: 'Meclis hükümeti sistemi (kuvvetler birliği)',
      h: 'Milli, halkçı, kurucu + kuvvetler birliği.' },
    { id: '9-yapi', e: '👥', t: 'Birinci Meclisin yapısı', p: 11,
      s: ['Birinci Meclise **390** kişi seçildi.',
          'Ama meclis **hiç tam sayıyla** toplanamadı. Çünkü vali, subay, öğretmen ve doktorlar görevlerindeydi.',
          'En kalabalık meslekler şunlardı: **115 memur**, **61 hoca**, 51 subay ve 46 çiftçi.',
          'Mecliste dört grup vardı: İstiklal Grubu, Halk Zümresi, Tesanüt Grubu ve Islahat Grubu.',
          'Bir yıl sonra Mustafa Kemal’in yanındakiler **Müdafaa-i Hukuk Grubunu** kurdu. Buna **Birinci Grup** denir.',
          'Bu grupta olmayanlara **İkinci Grup** denir. Bu grup sert bir muhalefetti. İçinde **İttihatçılar** ağır basıyordu.'],
      q: 'Birinci Meclis’te kaç milletvekili seçildi?', a: '390',
      h: '390 vekil, en çok memur (115). Birinci Grup = Müdafaa-i Hukuk, İkinci Grup = muhalefet.' },
    { id: '9-fetva', e: '📿', t: 'Fetvaya karşı fetva', p: 12,
      s: ['**5 Nisan 1920**’de **Damat Ferit** yeniden sadrazam oldu. İngilizler onu destekledi.',
          '**11 Nisan**’da Şeyhülislam **Dürrizade Abdullah Efendi** bir fetva verdi. Fetva, yani dini hükümdür.',
          'Bu fetvaya göre Milli Mücadele padişaha **isyandı**. Katılanlar **günahkârdı**.',
          '**16 Nisan 1920**’de Ankara’dan cevap geldi. Yaklaşık **150 müftü** karşı fetva verdi.',
          'Bunlara Ankara Müftüsü **Mehmet Rıfat Börekçi** öncülük etti.',
          'Karşı fetvaya göre halife **tutsaktı**. Onu kurtarmaya çalışmak Müslümanlara **farzdı**, yani zorunluydu.'],
      x: ['İstanbul fetvası, Dürrizade: “Kuva-yı Milliye **isyancıdır**.”',
          'Ankara fetvası, Börekçi: “Halifeyi **kurtarmak farzdır**.”'],
      q: 'Dürrizade’nin fetvasına karşı fetvayı kim öncülük ederek yayınladı?', a: 'Ankara Müftüsü Mehmet Rıfat (Börekçi) Efendi',
      h: 'Dürrizade “günah” dedi, Börekçi ve 150 müftü “farz” dedi.' },
    { id: '9-isyansebep', e: '🔥', t: 'İsyanların sebepleri', p: 13,
      s: ['TBMM’ye karşı birçok isyan çıktı. Bunun beş sebebi vardı.',
          'Birincisi: Anadolu’yu kaybeden **İstanbul hükümeti** isyanları teşvik etti.',
          'İkincisi: **İngiltere ve İtilaf devletleri** kışkırttı. Çünkü planları boşa çıkıyordu.',
          'Üçüncüsü: **Eşkıyalar**, yani haydutlar devlet otoritesinin boşluğundan yararlandı.',
          'Dördüncüsü: Bazıları ülkeyi bölüp **yeni devletler** kurmak istedi.',
          'Beşincisi: Önce Kuva-yı Milliyeci olan bazı kişiler **kişisel hesaplar** yüzünden TBMM’ye karşı çıktı.'],
      q: 'TBMM’ye karşı isyanların sebeplerinden biri hangisidir?', a: 'İstanbul hükümetinin ve İtilaf devletlerinin kışkırtmaları',
      h: 'Beş sebep: İstanbul, İtilaf, eşkıya, bölücülük, kişisel hırs.' },
    { id: '9-inzibatiye', e: '⚔️', t: 'Kuva-yı İnzibatiye: Hilafet Ordusu', p: 14,
      s: ['İsyanlar **1919 ortasından** **1921’in ilk aylarına** kadar sürdü.',
          '**Damat Ferit** bir ordu kurdu. Adı **Kuva-yı İnzibatiye** idi.',
          'Bu orduya **Hilafet Ordusu** da denir.',
          'İngilizler bu orduyu destekledi.',
          'Amacı Kuva-yı Milliye’yi **yok etmekti**.'],
      x: ['İnzibat = **düzen sağlama**. Kuva-yı İnzibatiye = **düzen kuvvetleri**.',
          '✅ Kuva-yı **Milliye**: milletin ordusu, Ankara’nın yanında.',
          '❌ Kuva-yı **İnzibatiye**: padişah ve Ferit’in ordusu, İstanbul’un yanında.'],
      q: 'Kuva-yı İnzibatiye’yi kim kurdu?', a: 'Damat Ferit Paşa',
      h: 'Milliye = millet. İnzibatiye = İstanbul’un “halifeyi koruma” ordusu.' },
    { id: '9-isyan1', e: '🏴', t: 'İsyanlar 1: Bozkır, Anzavur, Ali Batı', p: 15,
      s: ['**Bozkır İsyanı** 1919’da Konya’da çıktı. Başında **Süleyman Şefik Paşa** ve Konya Valisi Cemal Bey vardı.',
          'Milli kuvvetler bu isyanı **güçlükle** bastırdı.',
          '**Anzavur İsyanı** 1919-1920’de Balıkesir’de çıktı. **Ahmet Anzavur** Damat Ferit’in adamıydı ve iki kez ayaklandı.',
          'Damat Ferit ona **paşa** unvanı verdi. Ama **Çerkez Ethem** ve Kuva-yı Seyyare, yani gezici kuvvetler, onu bastırdı.',
          '**Ali Batı İsyanı** 1919’da Mardin ve Midyat’ta çıktı. Ali Batı İngilizlerin desteklediği bir **aşiret reisiydi**.',
          'Halk desteğini çekince bu isyan da bastırıldı.'],
      q: 'Anzavur isyanlarını hangi birlik bastırdı?', a: 'Çerkez Ethem’in Kuva-yı Seyyare birlikleri',
      h: 'Anzavur’a paşalık Ferit’ten, dayak Çerkez Ethem’den.' },
    { id: '9-isyan2', e: '🏴', t: 'İsyanlar 2: Düzce ve Yenihan', p: 16,
      s: ['**Düzce İsyanı** 1920’de çıktı. İstanbul yalan haberler yaydı.',
          'Bu yalanlar şunlardı: Kuva-yı Milliye **İttihatçıdır**. Mustafa Kemal **padişah olmak** istiyor.',
          'İsyan Ömerli Köyündeki Asayiş Müfrezesine bir **baskınla** başladı.',
          'Düzce’ye **Çerkez Ethem**, **Ali Fuat** ve Refet Paşaların kuvvetleri gönderildi.',
          '**Yenihan İsyanı** da 1920’de çıktı. Başında sabıkalı **Postacı Nazım** vardı.',
          'XV. Kolordunun **5. Tümeni** isyancıları **Zile**’de sıkıştırdı.'],
      q: 'Düzce isyanında İstanbul’un yaydığı yalanlardan biri nedir?', a: 'Mustafa Kemal’in padişah olmak istediği',
      h: 'Düzce = yalan propaganda. Yenihan = Postacı Nazım.' },
    { id: '9-isyan2b', e: '🏴', t: 'İsyanlar 3: Yozgat ve Zile', p: 16,
      s: ['**Yozgat İsyanı** 1920’de çıktı. İsyanı **Çapanoğulları** başlattı.',
          'İsyancılar **14 Haziran**’da Yozgat’ı ele geçirdi.',
          'Bu isyanı da **Çerkez Ethem** bastırdı.',
          '**Zile İsyanı** da 1920’de çıktı. Başında Küçük Ağa, Deli Hacı ve Aynacıoğulları vardı.',
          'İsyancılar **Çengelhan**’ı yağmaladı.'],
      q: 'Yozgat ayaklanmasını çıkaranlar kimlerdir?', a: 'Çapanoğulları',
      h: 'Yozgat = Çapanoğlu. Yenihan = Postacı Nazım. Düzce = yalan propaganda.' },
    { id: '9-isyan3', e: '🏴', t: 'İsyanlar 4: Konya, Cemil Çeto, Koçgiri', p: 19,
      s: ['**Konya İsyanı** Ekim-Kasım 1920’de çıktı. Başında **Delibaş Mehmet** vardı. İsyan Akşehir ve Beyşehir’e yayıldı.',
          '**Cemil Çeto ve Milli Aşireti İsyanı** 1920’de çıktı. Onları **Fransızlar** kışkırttı.',
          'Cemil Çeto **Muş**’ta, Milli Aşireti ise **Urfa**’da ayaklandı.',
          '**Koçgiri İsyanı** 6 Mart ile 17 Haziran 1921 arasında oldu. İsyanı Koçgiri Aşireti çıkardı.',
          'Bu isyanda **Kürtçülük** eğilimi vardı. Yaklaşık **3.000** isyancı katıldı.',
          'Koçgiri’yi **Merkez Ordusu** bastırdı. Bu orduda 3.161 asker vardı.'],
      q: 'Konya ayaklanmasını çıkaran asi kimdir?', a: 'Delibaş Mehmet',
      h: 'Konya = Delibaş. Koçgiri = son büyük isyan (1921), Merkez Ordusu bastırdı.' },
    { id: '9-tedbir', e: '🛡️', t: 'İsyanlara karşı tedbirler', p: 21,
      s: ['TBMM isyanlara karşı iki önlem aldı.',
          'Birincisi **Hıyanet-i Vataniye Kanunu**, yani Vatana İhanet Kanunuydu. **29 Nisan 1920**’de çıktı.',
          'İkincisi **İstiklal Mahkemeleriydi**, yani Bağımsızlık Mahkemeleri.'],
      q: 'TBMM’nin isyanlara karşı aldığı iki tedbir nedir?', a: 'Hıyanet-i Vataniye Kanunu ve İstiklal Mahkemeleri',
      h: 'Kanun yazıldı, mahkeme kuruldu: ikisi de 29 Nisan 1920.' },
    { id: '9-basin', e: '📰', t: 'Milli Mücadele basını', p: 21,
      s: ['Anadolu’da Milli Mücadele’yi destekleyen gazeteler vardı.',
          'Bunların en önemlileri **İrade-i Milliye** ve **Hâkimiyet-i Milliye** idi.',
          'Diğerleri: Afyon’da Öğüt, Kastamonu’da Açıksöz, Balıkesir’de İzmir’e Doğru.',
          'İstanbul’da destekleyenler de vardı: Tasvir-i Efkâr, Vakit, İkdam, İleri ve Yeni Gün.',
          'İstanbul’da karşı olanlar ise şunlardı: **Alemdar**, **Peyam-ı Sabah**, Türkçe İstanbul, Aydede ve Ümit.'],
      x: ['✅ Milli Mücadele’yi destekleyen: **Hâkimiyet-i Milliye**.',
          '❌ Milli Mücadele’ye karşı: **Peyam-ı Sabah**.'],
      q: 'Milli Mücadele’ye karşı yayın yapan İstanbul gazetelerinden biri hangisidir?', a: 'Peyam-ı Sabah',
      h: 'Alemdar ve Peyam-ı Sabah = karşı cephe. Hâkimiyet-i Milliye = Ankara’nın sesi.' },
    { id: '9-ajans', e: '📡', t: 'Anadolu Ajansı ve resmi yayın', p: 21,
      s: ['**Anadolu Ajansı** **6 Nisan 1920**’de kuruldu. Yani meclisten önce kuruldu.',
          'Kurucuları **Mustafa Kemal**, Halide Edip ve Yunus Nadi idi.',
          '**7 Haziran 1920**’de basın ve haber işleri için bir genel müdürlük kuruldu.',
          'Bu müdürlüğün adı **Matbuat ve İstihbarat Müdüriyet-i Umumiyesi** idi.',
          'Resmi gazete **Ceride-i Resmiye** 7 Ekim 1920’de kuruldu. İlk sayısı **7 Şubat 1921**’de çıktı.'],
      q: 'Anadolu Ajansı hangi tarihte kuruldu?', a: '6 Nisan 1920',
      h: 'Ajans meclisten önce doğdu: 6 Nisan.' }
  ],
  timeline: [
    [1920.21, '17 Mart 1920', 'Kurucu meclis genelgesi'],
    [1920.215, '19 Mart 1920', 'Seçim genelgesi'],
    [1920.26, '5 Nisan 1920', 'Damat Ferit yeniden sadrazam'],
    [1920.262, '6 Nisan 1920', 'Anadolu Ajansı kuruldu'],
    [1920.28, '11 Nisan 1920', 'Dürrizade fetvası'],
    [1920.29, '16 Nisan 1920', 'Ankara müftülerinin karşı fetvası'],
    [1920.31, '23 Nisan 1920', 'TBMM açıldı'],
    [1920.312, '24 Nisan 1920', 'Mustafa Kemal meclis başkanı'],
    [1920.33, '29 Nisan 1920', 'Hıyanet-i Vataniye Kanunu'],
    [1920.34, '3 Mayıs 1920', 'İlk İcra Vekilleri Heyeti seçildi'],
    [1920.43, '7 Haziran 1920', 'Matbuat ve İstihbarat Müdürlüğü'],
    [1921.1, '7 Şubat 1921', 'Ceride-i Resmiye ilk kez yayınlandı'],
    [1921.46, '17 Haziran 1921', 'Koçgiri isyanı bastırıldı'],
  ],
  pairs: [
    ['Bozkır', 'Süleyman Şefik Paşa'], ['Anzavur', 'Balıkesir'], ['Yozgat', 'Çapanoğulları'], ['Yenihan', 'Postacı Nazım'],
    ['Konya', 'Delibaş Mehmet'], ['Koçgiri', 'Merkez Ordusu bastırdı'], ['Dürrizade', 'İstanbul fetvası'],
    ['Börekçi', 'Ankara karşı fetvası'], ['Şerif Bey', 'TBMM açış konuşması'], ['Fevzi Paşa', 'Müdafaa-i Milliye Vekili'],
  ],
};

export const rows = `
7|2|Yol|İtilaf devletleri İstanbul’un işgalini dünyaya nasıl duyurdu?|Geçici olarak|Kalıcı olarak|Barış gereği olarak|Osmanlı’nın isteğiyle|İşgal geçici diye duyuruldu.
7|2|Yol|Mustafa Kemal’in kurucu meclis genelgesi hangi tarihlidir?|17 Mart 1920|19 Mart 1920|23 Nisan 1920|16 Mart 1920|17 Mart 1920’de genelge gönderildi.
7|3|Yol|17 Mart genelgesine göre neden yeni bir meclis gerekir?|Kanun-ı Esasi’nin koruduğu yasama ve yürütme gücü artık mevcut olmadığı için|Padişah istediği için|Seçim süresi dolduğu için|İngilizler önerdiği için|Yasama ve yürütme gücü ortadan kalkmıştı.
7|3|Yol|Meclis-i Müessisan ne demektir?|Kurucu Meclis|Danışma Meclisi|Ayan Meclisi|Mebusan Meclisi|Müessisan “kurucu” anlamındadır.
7|3|Yol|17 Mart genelgesine göre meclis kaç gün içinde toplanmalıydı?|15|30|7|60|Meclisin 15 gün içinde toplanması kararlaştırıldı.
7|3|Yol|“Kurucu meclis” vurgusuna tepki gelince meclisin adı ne oldu?|Büyük Millet Meclisi|Meclis-i Müessisan|Meclis-i Mebusan|Heyet-i Temsiliye|Ad Büyük Millet Meclisi olarak belirlendi.
7|3|Seçim|Seçim kanunu niteliğindeki genelge hangi tarihte gönderildi?|19 Mart 1920|17 Mart 1920|28 Mayıs 1919|21/22 Haziran 1919|19 Mart 1920 genelgesi seçim usulünü belirledi.
7|4|Seçim|19 Mart genelgesine göre seçim bölgesi neydi?|Sancak|Köy|Vilayet|Kolordu bölgesi|Sancaklar seçim bölgesi olacaktı.
7|4|Seçim|19 Mart genelgesine göre her sancaktan kaç üye seçilecekti?|5|3|10|1|Her sancaktan beş üye seçilecekti.
7|4|Seçim|19 Mart genelgesine göre Ankara’da nasıl bir meclis toplanacaktı?|Olağanüstü yetkili|Sadece danışma yetkili|Padişaha bağlı|Yalnızca askeri|Olağanüstü yetkili bir meclis toplanacaktı.
7|5|Seçim|19 Mart genelgesine göre adaylık için hangisi doğrudur?|Herkes istediği yerden bağımsız aday olabilir|Sadece Müdafaa-i Hukuk aday gösterebilir|Sadece askerler aday olabilir|Padişah adayları belirler|Her ferdin bağımsız adaylık hakkı vardı.
7|5|Seçim|19 Mart genelgesine göre seçimlere kim başkanlık edecekti?|Her yerin en büyük sivil yöneticisi|Kolordu komutanı|Müftü|Belediye başkanı|En büyük sivil yönetici başkanlık edecekti.
7|5|Seçim|19 Mart genelgesine göre seçim nasıl yapılacaktı?|Gizli oy ve salt çoğunlukla|Açık oyla|Kura ile|Atamayla|Seçim gizli oy, salt çoğunlukla yapılacaktı.
7|5|Seçim|Seçim tutanağı kaç nüsha düzenlenecekti?|3|1|2|5|Üç nüsha tutanak düzenlenecekti.
7|5|Seçim|Seçilen üyelerin geliş yollukları kim tarafından karşılanacaktı?|Mahalli idareler|Padişah|İstanbul hükümeti|Üyeler kendisi|Yolluklar mahalli idarelerce karşılanacaktı.
7|6|Seçim|İstanbul’un işgali üzerine Anadolu’ya kaçabilen Mebusan üyeleri için hangisi doğrudur?|Ankara’ya ulaşabilenler milletvekili olabilecekti|Hiçbiri kabul edilmeyecekti|Tutuklanacaklardı|Yeniden seçime girmeleri şarttı|Ankara’ya ulaşanlar milletvekili olabilecekti.
7|6|Bina|TBMM için hangi bina kullanıldı?|İttihat ve Terakki Kulübü binası|Yıldız Sarayı|Hacı Bayram Camii|Ankara Valiliği|Yapımı süren İttihat ve Terakki Kulübü binası bitirildi.
7|6|Açılış|Mustafa Kemal meclis açıldıktan sonra herkesin başvuru yerinin neresi olacağını duyurdu?|Meclis|Padişah|Temsil Heyeti|Kolordu komutanlıkları|Tüm ulusun başvuru yeri meclis olacaktı.
7|7|Açılış|TBMM hangi tarihte açıldı?|23 Nisan 1920|24 Nisan 1920|19 Mart 1920|12 Ocak 1920|TBMM 23 Nisan 1920 Cuma günü açıldı.
7|7|Açılış|TBMM açılmadan önce Cuma namazı hangi camide kılındı?|Hacı Bayram-ı Veli Camii|Sultanahmet Camii|Yörgüç Paşa Camii|Kocatepe Camii|Namaz Hacı Bayram-ı Veli Camii’nde kılındı.
7|7|Açılış|TBMM saat kaçta açıldı?|13.45|10.00|15.00|09.00|Meclis 13.45’te açıldı.
7|7|Açılış|TBMM’nin açış konuşmasını yapan kimdir?|Sinop Milletvekili Şerif Bey|Mustafa Kemal|Dahiliye Nazırı Şerif Paşa|Fevzi Paşa|En yaşlı üye Şerif Bey açış konuşmasını yaptı.
7|7|Açılış|Şerif Bey açış konuşmasını hangi sıfatla yaptı?|En yaşlı üye|Meclis başkanı|Ankara valisi|Sadrazam|En yaşlı üye sıfatıyla konuştu.
7|7|Başkan|Mustafa Kemal hangi tarihte meclis başkanı seçildi?|24 Nisan 1920|23 Nisan 1920|3 Mayıs 1920|29 Nisan 1920|İkinci gün, 24 Nisan’da seçildi.
7|7|Başkan|Mustafa Kemal TBMM’de hangi ilin milletvekiliydi?|Ankara|Erzurum|Sivas|Samsun|TBMM’de Ankara milletvekiliydi.
7|8|Önerge|Mustafa Kemal’in önergesine göre hangisi mümkün değildir?|Padişaha bir vekil tanımak|Hükümet kurmak|Meclisten heyet seçmek|Yasama yetkisini kullanmak|Geçici hükümet başkanı veya padişah vekili seçilemezdi.
7|8|Önerge|“Büyük Millet Meclisinin üstünde bir kuvvet yoktur.” ifadesi neyi gösterir?|Milli egemenliği|Saltanatı|Hilafeti|Manda yönetimini|Milli irade en üstün güçtür.
7|8|Önerge|Önergeye göre TBMM hangi yetkileri kendinde toplar?|Yasama ve yürütme|Sadece yasama|Sadece yargı|Yürütme ve yargı|Yasama ve yürütme mecliste toplandı.
7|8|Önerge|Önergeye göre hükümet işlerine bakan heyetin başkanı kimdir?|Meclis başkanı|Padişah|Sadrazam|En yaşlı üye|Meclis başkanı bu heyetin de başkanıdır.
7|9|Hükümet|24 Nisan-2 Mayıs 1920 arasında hükümet işlerini kim yürüttü?|Mustafa Kemal ve birkaç yardımcısı|İstanbul hükümeti|Temsil Heyeti üyeleri|Şerif Bey|Hükümet kurulamadığı için işleri Mustafa Kemal yürüttü.
7|9|Kanun|Hıyanet-i Vataniye Kanunu hangi tarihte kabul edildi?|29 Nisan 1920|23 Nisan 1920|2 Mayıs 1920|11 Nisan 1920|29 Nisan 1920’de kabul edildi.
7|9|Kanun|Hıyanet-i Vataniye Kanunu ile aynı gün kabul edilen karar hangisidir?|İstiklal Mahkemelerinin kurulması|Saltanatın kaldırılması|Düzenli ordunun kurulması|Ceride-i Resmiye’nin çıkması|Aynı gün İstiklal Mahkemeleri kabul edildi.
7|9|Kanun|Hıyanet-i Vataniye ne demektir?|Vatana ihanet|Vatan sevgisi|Milli egemenlik|Halk hükümeti|Hıyanet-i Vataniye vatana ihanet demektir.
7|9|Nota|TBMM’nin 30 Nisan 1920’de Avrupa devletlerine gönderdiği notada ne bildirildi?|Türkiye’de tek meşru söz sahibinin TBMM olduğu|Padişaha bağlı kalınacağı|Sevr’in kabul edildiği|Manda istendiği|Onaylamadığı hiçbir antlaşma tanınmayacaktı.
7|9|Hükümet|İcra Vekilleri Heyeti kanunu hangi tarihte çıkarıldı?|2 Mayıs 1920|3 Mayıs 1920|23 Nisan 1920|29 Nisan 1920|Kanun 2 Mayıs 1920’de çıktı.
7|9|Hükümet|İcra Vekilleri Heyeti ne demektir?|Bakanlar Kurulu|Danışma Kurulu|Askeri şûra|Temsil Heyeti|İcra Vekilleri Heyeti Bakanlar Kurulu’dur.
7|10|Hükümet|İlk TBMM hükümetinde Müdafaa-i Milliye Vekili kimdir?|Fevzi Paşa|İsmet Bey|Bekir Sami Bey|Cami Bey|Milli Savunma Bakanı Fevzi Paşa’dır.
7|10|Hükümet|İlk TBMM hükümetinde Hariciye Vekili kimdir?|Bekir Sami Bey|Rıza Nur Bey|Yusuf Kemal Bey|Hakkı Behiç Bey|Dışişleri Bakanı Bekir Sami Bey’dir.
7|10|Hükümet|İlk TBMM hükümetinde Erkân-ı Harbiye-i Umumiye Vekili kimdir?|İsmet Bey|Fevzi Paşa|İsmail Fazıl Paşa|Dr. Adnan Bey|Genelkurmay görevi İsmet Bey’deydi.
7|10|Hükümet|İlk TBMM hükümetinde Maarif Vekili kimdir?|Rıza Nur Bey|Celalettin Arif Bey|Mustafa Fehmi Efendi|Cami Bey|Eğitim Bakanı Rıza Nur Bey’dir.
7|10|Hükümet|İlk TBMM hükümetinde Sıhhiye ve Muavenet-i İçtimaiye Vekili kimdir?|Dr. Adnan Bey|Rıza Nur Bey|Hakkı Behiç Bey|Bekir Sami Bey|Sağlık Bakanı Dr. Adnan Bey’dir.
7|10|Hükümet|İlk TBMM hükümetinde Dahiliye Vekili kimdir?|Cami Bey|Celalettin Arif Bey|Yusuf Kemal Bey|İsmet Bey|İçişleri Bakanı Cami Bey’dir.
7|10|Nitelik|TBMM’nin “milli” bir meclis olmasının sebebi nedir?|Halkın seçtiği vekillerden oluşması|Padişahın atadığı üyeler olması|Yalnız askerlerden oluşması|İstanbul’da toplanması|Vekilleri bizzat halk seçti.
7|10|Nitelik|TBMM’nin “kurucu” meclis sayılmasının sebebi nedir?|Olağanüstü şartlarda kurulup Türkiye Devleti’ni kurması|Osmanlı anayasasını koruması|Padişah tarafından açılması|Sadece bir yıl çalışması|Türkiye Devleti’ni bu meclis kurdu.
7|10|Nitelik|TBMM hangi prensibi esas almıştır?|Kuvvetler birliği|Kuvvetler ayrılığı|Mutlak monarşi|Manda yönetimi|Kuvvetler birliği ve meclis hükümeti benimsendi.
7|10|Nitelik|TBMM’nin nitelikleri arasında hangisi yoktur?|Saltanatçı|Milli|Halkçı|Kurucu|TBMM milli, halkçı ve kurucu bir meclistir.
7|11|Yapı|Birinci Meclis’e kaç kişi seçildi?|390|168|121|450|390 kişi seçildi.
7|11|Yapı|Birinci Meclis neden hiç tam sayıyla toplanamadı?|Vekillerin çoğu vali, subay, öğretmen, doktor gibi görevlerde olduğu için|Meclis binası küçük olduğu için|İngilizler engellediği için|Seçimler iptal edildiği için|Birçok vekil cephede ya da görevdeydi.
7|11|Yapı|Birinci Meclis’te en kalabalık meslek grubu hangisidir?|Memur|Hoca|Subay|Çiftçi|115 memur ile en kalabalık gruptur.
7|11|Yapı|Birinci Meclis’teki gruplaşmalar arasında hangisi yoktur?|Felah-ı Vatan|İstiklal Grubu|Halk Zümresi|Tesanüt Grubu|Felah-ı Vatan Mebusan Meclisi’ndeki gruptu.
7|11|Yapı|Mustafa Kemal ile aynı amacı güden vekillerin kurduğu gruba ne denir?|Birinci Grup (Müdafaa-i Hukuk Grubu)|İkinci Grup|Islahat Grubu|Halk Zümresi|Müdafaa-i Hukuk Grubu’na Birinci Grup dendi.
7|11|Yapı|İkinci Grup için hangisi doğrudur?|İttihatçıların ağırlıkta olduğu sert muhalefet grubudur|Mustafa Kemal’in grubudur|Padişahçıların grubudur|Hiç muhalefet yapmamıştır|İkinci Grup sert muhalefet yaptı.
7|12|Fetva|Damat Ferit hangi tarihte yeniden sadrazam oldu?|5 Nisan 1920|11 Nisan 1920|16 Mart 1920|23 Nisan 1920|İngiliz desteğiyle 5 Nisan 1920’de sadrazam oldu.
7|12|Fetva|Milli Mücadele’yi isyan sayan fetvayı veren şeyhülislam kimdir?|Dürrizade Abdullah Efendi|Mustafa Sabri Efendi|Mehmet Rıfat Börekçi|Vahdettin|11 Nisan’da Dürrizade fetva verdi.
7|12|Fetva|Dürrizade fetvasına karşı fetva hangi tarihte yayınlandı?|16 Nisan 1920|11 Nisan 1920|23 Nisan 1920|29 Nisan 1920|Karşı fetva 16 Nisan 1920’de yayınlandı.
7|12|Fetva|Karşı fetvanın öncüsü kimdir?|Ankara Müftüsü Mehmet Rıfat (Börekçi) Efendi|Şeyhülislam Dürrizade|Şerif Bey|Fevzi Paşa|Ankara Müftüsü Mehmet Rıfat Efendi öncülük etti.
7|12|Fetva|Karşı fetvayı yaklaşık kaç müftü imzaladı?|150|15|50|390|Yaklaşık 150 müftü imzaladı.
7|13|Fetva|Karşı fetvaya göre Müslümanlara farz olan nedir?|Tutsak halifeyi kurtarmak için her türlü çabayı göstermek|İngilizlere itaat etmek|Kuva-yı İnzibatiye’ye katılmak|İstanbul’a göç etmek|Halifeyi kurtarmak farz ilan edildi.
7|13|İsyan|TBMM’ye karşı isyanların sebepleri arasında hangisi yoktur?|TBMM’nin vergileri kaldırması|İstanbul hükümetinin teşvikleri|İtilaf devletlerinin kışkırtmaları|Eşkıyalık|Vergilerin kaldırılması bir sebep değildi.
7|14|İsyan|İsyanlar hangi dönemde sürdü?|1919 ortalarından 1921’in ilk aylarına kadar|1918-1919 arasında|1922-1923 arasında|Sadece 1920 yazında|İsyanlar 1919 ortasından 1921 başlarına kadar sürdü.
7|14|İsyan|Kuva-yı İnzibatiye’nin diğer adı nedir?|Hilafet Ordusu|Kuva-yı Seyyare|Merkez Ordusu|Düzenli Ordu|Kuva-yı İnzibatiye Hilafet Ordusu olarak da bilinir.
7|14|İsyan|Kuva-yı İnzibatiye’yi kim kurdu?|Damat Ferit Paşa|Ahmet Anzavur|Dürrizade|Çerkez Ethem|Damat Ferit kurdurdu.
7|15|İsyan|Bozkır ayaklanmasını çıkaranlardan biri olan Kuva-yı İnzibatiye’nin başı kimdir?|Süleyman Şefik Paşa|Ahmet Anzavur|Delibaş Mehmet|Postacı Nazım|Süleyman Şefik Paşa ve Konya valisi Cemal Bey çıkardı.
7|15|İsyan|Bozkır ayaklanması hangi ilde çıktı?|Konya|Balıkesir|Yozgat|Düzce|Bozkır Konya’nın ilçesidir.
7|15|İsyan|Damat Ferit’in “paşa” unvanı verdiği asi kimdir?|Ahmet Anzavur|Delibaş Mehmet|Postacı Nazım|Cemil Çeto|Anzavur’a Damat Ferit paşalık verdi.
7|15|İsyan|Anzavur ayaklanması hangi bölgede çıktı?|Balıkesir ve çevresi|Mardin ve çevresi|Konya ve çevresi|Yozgat ve çevresi|Anzavur Balıkesir çevresinde ayaklandı.
7|15|İsyan|Anzavur isyanlarını bastıran kimdir?|Çerkez Ethem ve Kuva-yı Seyyare|Merkez Ordusu|XV. Kolordu|Fransızlar|Çerkez Ethem’in Kuva-yı Seyyare birlikleri bastırdı.
7|16|İsyan|Mardin ve çevresinde İngiliz desteğiyle isyan çıkaran aşiret reisi kimdir?|Ali Batı|Cemil Çeto|Delibaş Mehmet|Küçük Ağa|Ali Batı Midyat’ın güneyindeki bir aşiret reisiydi.
7|16|İsyan|Düzce ayaklanmasının başlıca sebebi nedir?|İstanbul hükümetinin gerçeğe aykırı açıklamaları|Fransız işgali|Vergilerin artması|Seçimlerin iptali|Kuva-yı Milliye İttihatçı, Mustafa Kemal padişah olmak istiyor gibi yalanlar yayıldı.
7|17|İsyan|Düzce ayaklanması nerede yapılan baskınla başladı?|Ömerli Köyü’ndeki Asayiş Müfrezesi karargâhı|Bozkır|Ortaköy Bucağı|Çengelhan|Ömerli Köyü’ndeki karargâha baskınla başladı.
7|17|İsyan|Yenihan ayaklanmasını çıkaran kimdir?|Postacı Nazım|Delibaş Mehmet|Ahmet Anzavur|Ali Batı|Sabıkalı Postacı Nazım çıkardı.
7|17|İsyan|Yenihan isyancıları nerede sıkıştırılıp etkisiz hale getirildi?|Zile|Yozgat|Sivas|Tokat|5. Tümen isyancıları Zile’de sıkıştırdı.
7|18|İsyan|Yozgat ayaklanmasını çıkaranlar kimlerdir?|Çapanoğulları|Aynacıoğulları|Koçgiri Aşireti|Milli Aşireti|Yozgat isyanı Çapanoğullarına aittir.
7|18|İsyan|Yozgat ayaklanmasını bastıran kimdir?|Çerkez Ethem Bey’in birlikleri|Merkez Ordusu|XV. Kolordu|Refet Paşa|Çerkez Ethem’in birlikleri bastırdı.
7|18|İsyan|Zile ayaklanmasını çıkaranlar arasında hangisi yoktur?|Postacı Nazım|Küçük Ağa|Deli Hacı|Aynacıoğulları|Zile isyanını Küçük Ağa, Deli Hacı ve Aynacıoğulları çıkardı.
7|18|İsyan|Zile isyancılarının yağmaladığı han hangisidir?|Çengelhan|Yenihan|Akbaş|Taşhan|Amasya-Tokat arasındaki Çengelhan yağmalandı.
7|19|İsyan|Konya ayaklanmasını çıkaran asi kimdir?|Delibaş Mehmet|Ahmet Anzavur|Postacı Nazım|Cemil Çeto|Konya isyanı Delibaş Mehmet’indir.
7|19|İsyan|Konya ayaklanması hangi ilçelere sıçradı?|Akşehir ve Beyşehir|Bozkır ve Ereğli|Zile ve Tokat|Düzce ve Hendek|İsyan Akşehir ve Beyşehir’e sıçradı.
7|19|İsyan|Cemil Çeto ve Milli Aşireti ayaklanmalarını hangi devlet kışkırttı?|Fransa|İngiltere|İtalya|Yunanistan|Fransızlar Güneydoğu’da aşiretleri kullandı.
7|19|İsyan|Milli Aşireti hangi bölgede isyan çıkardı?|Urfa ve çevresi|Muş ve çevresi|Konya ve çevresi|Sivas ve çevresi|Milli Aşireti Urfa’da, Cemil Çeto Muş’ta isyan etti.
7|20|İsyan|Koçgiri ayaklanması hangi tarihler arasında sürdü?|6 Mart-17 Haziran 1921|13 Nisan-31 Mayıs 1920|2 Ekim-15 Kasım 1920|Mayıs-Ağustos 1919|Koçgiri 1921’de çıkan isyandır.
7|20|İsyan|Koçgiri ayaklanmasını bastıran birlik hangisidir?|Merkez Ordusu|Kuva-yı Seyyare|Kuva-yı İnzibatiye|XV. Kolordu|3.161 kişilik Merkez Ordusu bastırdı.
7|20|İsyan|Koçgiri ayaklanması hangi eğilimle çıkmıştır?|Kürtçülük|Saltanatçılık|Bolşeviklik|İttihatçılık|Kürtçülük eğilimiyle çıktı.
7|21|Tedbir|TBMM’nin isyanlara karşı aldığı tedbirler hangileridir?|Hıyanet-i Vataniye Kanunu ve İstiklal Mahkemeleri|Saltanatın kaldırılması ve Cumhuriyet|Tekalif-i Milliye ve Maarif Kongresi|Misak-ı Milli ve Amasya Genelgesi|Tedbirler 29 Nisan 1920’de alındı.
7|21|Basın|Aşağıdakilerden hangisi Anadolu basınından bir gazetedir?|Hâkimiyet-i Milliye|Alemdar|Peyam-ı Sabah|Aydede|Hâkimiyet-i Milliye Anadolu basınındandır.
7|21|Basın|Milli Mücadele’ye karşı olan İstanbul gazetesi hangisidir?|Peyam-ı Sabah|Vakit|İkdam|Tasvir-i Efkâr|Peyam-ı Sabah ve Alemdar karşı yayın yaptı.
7|21|Basın|Milli Mücadele’yi destekleyen İstanbul gazetesi hangisidir?|İkdam|Alemdar|Peyam-ı Sabah|Aydede|İkdam, Vakit, Tasvir-i Efkâr destekleyen gazetelerdi.
7|21|Basın|Açıksöz gazetesi hangi şehirde çıkıyordu?|Kastamonu|Afyon|Balıkesir|Trabzon|Açıksöz Kastamonu’da çıkıyordu.
7|22|Basın|Anadolu Ajansı hangi tarihte kuruldu?|6 Nisan 1920|23 Nisan 1920|7 Haziran 1920|7 Ekim 1920|Anadolu Ajansı 6 Nisan 1920’de kuruldu.
7|22|Basın|Ceride-i Resmiye ilk kez hangi tarihte yayınlandı?|7 Şubat 1921|7 Ekim 1920|6 Nisan 1920|7 Haziran 1920|Kuruluşu 7 Ekim 1920, ilk yayını 7 Şubat 1921’dir.
7|22|Basın|Matbuat ve İstihbarat Müdüriyet-i Umumiyesi hangi tarihte kuruldu?|7 Haziran 1920|6 Nisan 1920|7 Şubat 1921|23 Nisan 1920|7 Haziran 1920’de kuruldu.
7|189|Kastamonu’dan okura ulaşan söz|Bir sergide Nasrullah Camisi’ndeki konuşmanın basılı metni yer alıyor. Hangi eşleştirme bu belgeyi doğru tanıtır?|Mehmet Âkif ve Sebilürreşad|Mustafa Kemal ve Nutuk|Halide Edip ve Ateşten Gömlek|Yakup Kadri ve Yaban|Kastamonu’daki konuşma Mehmet Âkif’e aittir. Sebilürreşad konuşmayı yazılı olarak da yaymıştır.
`;
