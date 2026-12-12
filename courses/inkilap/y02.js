// EKYS: medya sitesindeki ATİ101 ünite 4 kopyasıdır (ünite no 2 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 4 · Birinci Dünya Savaşı. Kaynak: inkilap-tarihi/pdf/ati101_unite4.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'Birinci Dünya Savaşı',
  short: 'I. Dünya Savaşı',
  color: '#5C4B8A',
  e: '💣',
  cards: [
    { id: '4-almanya', e: '🦅', t: 'Almanya’nın yükselişi', p: 2,
      s: ['19. yüzyılın ikinci yarısında Avrupa’ya iki yeni güç katıldı: **Almanya ve İtalya**. Aralarında rekabet başladı.',
          'Almanya **1871**’de Fransa’yı yenerek birliğini kurdu.',
          'Fransa’dan madenleri zengin bir bölgeyi aldı: **Alsace-Lorraine**.',
          'Almanya üretimini artırdı ve ordusunu büyüttü.',
          'Donanması kısa sürede dünyanın **ikinci büyüğü** oldu. Birincisi İngiltere’ninkiydi.',
          'Bu yüzden diğer devletler de silahlandı. Buna **silahlanma yarışı** denir.'],
      q: 'Almanya 1871’de Fransa’dan hangi bölgeyi aldı?', a: 'Alsace-Lorraine',
      h: 'Alsace-Lorraine = Fransa’nın yarası. 1871: Almanya birleşti, Fransa toprak kaybetti, intikam tohumu ekildi.' },
    { id: '4-bloklar', e: '🧱', t: 'Bloklaşma: İttifak ve İtilaf', p: 4,
      s: ['**1879**’da Almanya ile Avusturya-Macaristan birleşti. 1881’de Rusya da katıldı.',
          'Ama Rusya ile Avusturya Balkanlar yüzünden anlaşamadı. Rusya ayrıldı.',
          'Rusya’nın yerine 1882’de **İtalya** geldi. Böylece **Üçlü İttifak** kuruldu.',
          'Karşı tarafta Fransa **1894**’te Rusya ile anlaştı.',
          'İngiltere 1904’te Fransa ile, **1907**’de Rusya ile anlaştı. Böylece **Üçlü İtilaf** kuruldu.'],
      x: ['Üçlü **İttifak**: Almanya, Avusturya-Macaristan, İtalya.',
          'Üçlü **İtilaf**: İngiltere, Fransa, Rusya.',
          'Osmanlı savaşa **İttifak** tarafında, yani Almanya’nın yanında girdi.'],
      q: 'Üçlü İtilaf’ı oluşturan devletler hangileridir?', a: 'İngiltere, Fransa ve Rusya',
      h: 'İtilaf = İngiltere’nin “İ”si. İttifak’ta Almanya var: “Alman ittifak”. İtalya önce İttifak’tı, sonra taraf değiştirdi.' },
    { id: '4-somurge', e: '🌍', t: 'Ekonomi ve sömürgecilik', p: 5,
      s: ['Sanayi inkılabıyla fabrikalarda **seri üretim** başladı.',
          'Çok fazla mal üretildi. Bu malları satacak **pazar** ve fabrikalar için **hammadde** gerekti. Devletler bunun için yarıştı.',
          'Bu yarış aslında **15. yüzyılda** başlamıştı.',
          'İngiltere’nin sömürgeleri kendi toprağının **104 katıydı**. Bu yüzden ona **üzerinde güneş batmayan imparatorluk** denirdi.',
          'Geç kalan Almanya ve İtalya da sömürge aradı.',
          'Almanya’nın **Anadolu’daki yatırımları** İngiltere’yi endişelendirdi.'],
      q: 'İngiltere’ye neden “üzerinde güneş batmayan imparatorluk” denirdi?', a: 'Sömürgeleri kendi toprağının 104 katı olup dünyanın her yerine yayıldığı için',
      h: 'Dünyanın her saatinde bir İngiliz sömürgesinde güneş var: 104 kat.' },
    { id: '4-milliyetcilik', e: '🗼', t: 'Milliyetçilik', p: 7,
      s: ['**1789 Fransız İnkılabı**’nın yaydığı milliyetçilik fikri sürekli sorun çıkardı.',
          'Fransız İnkılabı’nın sözleri şunlardı: **Hürriyet, eşitlik, kardeşlik**.',
          'Bu fikirler milletlerde kendi devletini kurma isteği doğurdu. Buna **ulus devlet** denir.',
          'Çok uluslu Avusturya-Macaristan ve Osmanlı’da isyanlar çıktı.',
          'Sunumdaki simge, Delacroix’in **Halka Yol Gösteren Özgürlük** tablosudur.',
          'Haziran 1914’te Avusturya veliahdını bir **Sırp milliyetçisi** öldürdü. Bu olay savaşı başlattı.'],
      q: 'Fransız İnkılabı’nın yaydığı kavramlar hangi isteği doğurdu?', a: 'Ulus devlet kurma isteğini',
      h: 'Üç kelime: Hürriyet, Eşitlik, Kardeşlik. Bir sonuç: Ulus devlet.' },
    { id: '4-hanedan', e: '👑', t: 'Hanedanlar ve rekabetler', p: 9,
      s: ['Savaştan önce Avrupa’da **Fransa** dışındaki bütün büyük devletler krallıktı. Yani **monarşiydi**.',
          'Bu devletleri yöneten aileler birbirine akrabaydı. **İspanya tahtı** yüzünden aralarında sorun çıktı.',
          'Almanya’nın aldığı **Alsace-Lorraine**, Fransızların en büyük **milli davası** oldu.',
          'Rusya Balkanlardaki bütün Slavları birleştirmek istedi. Buna **Pan-Slavizm** denir.',
          'Bu istek, içinde çok Slav yaşayan **Avusturya-Macaristan**’ı tehdit ediyordu.'],
      x: ['İngiltere: **Hannover** ailesi.',
          'Rusya: **Romanof** ailesi.',
          'Almanya: **Hohenzollern** ailesi.',
          'Avusturya-Macaristan: **Habsburg** ailesi.'],
      q: 'I. Dünya Savaşı öncesi Avrupa’da monarşiyle yönetilmeyen tek büyük devlet hangisidir?', a: 'Fransa',
      h: 'Fransa ihtilal yaptı, kral yok. Diğer dördünün hanedanı: H-H-R-H.' },
    { id: '4-osmanlipay', e: '🛢️', t: 'Osmanlı’yı paylaşma isteği', p: 11,
      s: ['Osmanlı’nın konumu çok önemliydi. Toprakları **pazar ve hammadde** bakımından zengindi.',
          'Petrol artık en önemli enerji kaynağıydı. Osmanlı dünyanın **en büyük petrol rezervine** sahipti.',
          '19. yüzyıldan beri Osmanlı toprakları paylaşılıyordu. Fas ve Cezayir’i **Fransa**, Mısır ve Kıbrıs’ı **İngiltere** almıştı.',
          'Trablusgarp’ı da İtalya almıştı.',
          'Geriye Hicaz, Filistin, Lübnan, Suriye, Irak ve **Anadolu** kalmıştı.',
          'Bu topraklar için asıl yarış **İngiltere ile Almanya** arasındaydı.'],
      q: 'Osmanlı topraklarına yönelik en ciddi rekabet hangi iki devlet arasındaydı?', a: 'İngiltere ve Almanya',
      h: 'Petrol + pazar = Osmanlı pastası. Pastaya en çok İngiliz ve Alman çatalı uzandı.' },
    { id: '4-baslangic', e: '🔫', t: 'Savaşın başlaması', p: 12,
      s: ['**28 Haziran 1914**’te Avusturya veliahdı **François Ferdinand** öldürüldü. Onu bir Sırp milliyetçisi vurdu.',
          '23 Temmuz’da Avusturya, Sırbistan’a **48 saatlik** bir son uyarı verdi. Buna **ültimatom** denir.',
          'Sırbistan Rusya’ya güvendi ve savaşa hazırlandı. Buna **seferberlik** denir.',
          '28 Temmuz’da Avusturya Sırbistan’ın başkenti **Belgrad**’ı bombaladı. Rusya da seferberlik ilan etti.'],
      x: ['Barut fıçısı = savaşın sebepleri. Bloklar, silahlanma, sömürge yarışı, milliyetçilik.',
          'Kıvılcım = **Saraybosna suikastı**, 28 Haziran 1914.'],
      q: 'I. Dünya Savaşı’nın kıvılcımı olan olay nedir?', a: 'Avusturya veliahdı François Ferdinand’ın bir Sırp milliyetçisince öldürülmesi',
      h: 'Ferdinand vuruldu, ültimatom, Belgrad bombası, domino gibi savaş ilanları.' },
    { id: '4-baslangic2', e: '🧨', t: 'Domino gibi savaş ilanları', p: 12,
      s: ['**1 Ağustos 1914**’te Almanya, Rusya’ya savaş ilan etti.',
          '**3 Ağustos**’ta Almanya, Fransa’ya savaş ilan etti.',
          '**4 Ağustos**’ta Almanya **Belçika**’ya girdi.',
          'Aynı gün **İngiltere**, Almanya’ya savaş ilan etti.'],
      q: 'İngiltere Almanya’ya hangi gün savaş ilan etti?', a: '4 Ağustos 1914',
      h: '1 Rusya, 3 Fransa, 4 Belçika ve İngiltere. Taşlar sırayla devrildi.' },
    { id: '4-osmanligirisi', e: '🤝', t: 'Osmanlı neden Almanya’yı seçti?', p: 14,
      s: ['Savaş başladığında Osmanlı **tarafsızdı**.',
          'Maliye Bakanı **Cavit Bey** İngiltere’ye birlik teklif etti. İngiltere kabul etmedi.',
          'Bahriye Nazırı **Cemal Paşa** Haziran 1914’te Fransa’ya teklif etti. Fransa, Rusya’nın onay vermesini şart koştu.',
          'Böylece Osmanlı’nın **Almanya** dışında seçeneği kalmadı.',
          'Almanya ile görüşmeler 27 Temmuz 1914’te başladı. Antlaşma **2 Ağustos 1914**’te imzalandı.'],
      q: 'Osmanlı-Almanya ittifak antlaşması hangi tarihte imzalandı?', a: '2 Ağustos 1914',
      h: 'Kapı kapı dolaşma: İngiltere “hayır”, Fransa “Rusya’ya sor”, Almanya “gel”. 2 Ağustos.' },
    { id: '4-goben', e: '🚢', t: 'Goben ve Breslau', p: 15,
      s: ['İki Alman savaş gemisi İngilizlerden kaçıyordu: **Goben** ve **Breslau**.',
          '**Enver Paşa** izin verdi. Gemiler Çanakkale’den geçip Marmara’ya demirledi.',
          'Osmanlı bu gemileri **satın aldığını** açıkladı. Goben’in adı **Yavuz**, Breslau’nun adı Midilli oldu.',
          '22 Ekim 1914’te Enver Paşa, Alman Amiral **Souchon**’a bir emir verdi: Rus donanmasına savaş ilan etmeden saldır.'],
      x: ['Goben: Osmanlı’daki adı **Yavuz**.',
          'Breslau: Osmanlı’daki adı **Midilli**.'],
      q: 'Goben ve Breslau gemilerine Osmanlı’da hangi adlar verildi?', a: 'Yavuz ve Midilli',
      h: 'G-Y, B-M: “Goben Yavuz’dur, Breslau Midilli’dir.” Karadeniz baskını = Osmanlı savaşın içinde.' },
    { id: '4-goben2', e: '💥', t: 'Karadeniz baskını', p: 15,
      s: ['**29 Ekim 1914**’te Souchon Rus gemilerini batırdı.',
          'Rusya’nın **Sivastopol ve Odessa** limanlarını da bombaladı.',
          'Bunun üzerine Rusya **1 Kasım**’da Osmanlı’ya savaş ilan etti.',
          'İngiltere ve Fransa da **5 Kasım 1914**’te savaş ilan etti.',
          'Böylece Osmanlı savaşa girmiş oldu.'],
      q: 'Rusya Osmanlı’ya hangi tarihte savaş ilan etti?', a: '1 Kasım 1914',
      h: '29 Ekim baskın, 1 Kasım Rusya, 5 Kasım İngiltere ve Fransa.' },
    { id: '4-cihat', e: '📣', t: 'Cihat ilanı ve cepheler', p: 16,
      s: ['Padişah **V. Mehmet Reşat**, 11 Kasım 1914’te **cihat** ilan etti. Bunu halife olarak yaptı.',
          'Cihat, din uğruna savaş demektir. Halife bütün Müslümanlara seslenmiş oldu.',
          'Osmanlı resmen **İttifak** tarafında savaşa girdi.',
          '1915 sonuna kadar yaklaşık **2,5 milyon** kişi askere alındı.',
          'Osmanlı birçok cephede savaştı. Örneğin Kafkasya, Çanakkale, Irak, Suriye ve Filistin.'],
      x: ['Saldırı cepheleri: **Kafkasya** ve **Kanal**.',
          'Savunma cepheleri: **Çanakkale**, Irak, Filistin-Suriye ve Hicaz.',
          'Yardım cephesi, Osmanlı toprakları dışında: **Galiçya**.'],
      q: 'V. Mehmet Reşat cihat ilanını hangi sıfatla yaptı?', a: 'Halife sıfatıyla',
      h: 'Halife = bütün Müslümanlara seslenir. Ama 1915’te çağrıya çok az kişi uydu.' },
    { id: '4-kafkas', e: '❄️', t: 'Kafkas Cephesi', p: 17,
      s: ['**Enver Paşa** komutasındaki ordu 21 Aralık 1914’te Rusya’ya doğru yürüdü. Yol **Sarıkamış** üzerindendi.',
          'Askerlerin teçhizatı yetersizdi ve kış çok ağırdı.',
          'Rus kaynaklarına göre yaklaşık **30.000** asker donarak ve savaşarak şehit oldu. “90.000” sayısı doğru değildir.',
          '1916’da Erzurum, Bitlis, Muş, Trabzon ve Erzincan’ı Ruslar işgal etti.',
          'Ağustos 1916’da **Mustafa Kemal Paşa**, **Bitlis ve Muş**’u geri aldı.'],
      q: 'Kafkas Cephesi’nde Bitlis ve Muş’u kim geri aldı?', a: 'Mustafa Kemal Paşa',
      h: 'Sarıkamış = kar + Enver. Bitlis-Muş = Mustafa Kemal’in kurtarışı. “30 bin” sayısını unutma (90 bin yanlış).' },
    { id: '4-kanal', e: '🏜️', t: 'Kanal Cephesi', p: 18,
      s: ['Amaç, İngilizlerin asker taşıdığı **Süveyş Kanalı**’nı almaktı. Bu bir **saldırı cephesiydi**. Plan Alman Genelkurmayı’nındı.',
          'Komutan Bahriye Nazırı **Cemal Paşa**’ydı. 4. Ordu, 35 bin askerle yola çıktı.',
          'Ordu **Sina Çölü**’nü bir haftada geçti.',
          'Ama 2-3 Şubat 1915 gecesi kanalın karşısına sadece **yüzlerce** asker geçebildi.',
          'İkinci saldırı Temmuz 1916’da yapıldı. Ordunun **dörtte biri** yok oldu.',
          'Sonuç büyük bir yenilgiydi. Arapların desteği de alınamadı.'],
      q: 'Kanal Cephesi’nin komutanı kimdir?', a: 'Cemal Paşa',
      h: 'Kanal = Cemal (ikisi de “a” ile: kAnAl, CemAl). Çöl geçildi ama kanal geçilemedi.' },
    { id: '4-canakkale', e: '⚓', t: 'Çanakkale Cephesi', p: 19,
      s: ['Rus Çarı **II. Nikola** müttefiklerinden yardım istedi. Bu yardım ancak Boğazlardan geçebilirdi.',
          'İtilaf devletleri Boğazları geçip **İstanbul**’u almak istedi. Rus petrolü de Avrupa’ya taşınacaktı.',
          'Savaş **19 Şubat 1915**’te başladı.',
          '**18 Mart 1915**’te büyük bir deniz savaşı oldu. 6 saat 45 dakika sürdü. İtilaf donanması **geçemedi**.',
          'Denizde **Nusret** mayın gemisi ve **Seyit Onbaşı** büyük rol oynadı.'],
      q: 'Çanakkale deniz savaşı hangi tarihte kazanıldı?', a: '18 Mart 1915',
      h: '18 Mart = deniz zaferi (Nusret, Seyit Onbaşı). 25 Nisan = kara çıkarması. Anafartalar = Mustafa Kemal.' },
    { id: '4-canakkale2', e: '🪖', t: 'Çanakkale kara savaşları', p: 19,
      s: ['Denizden geçemeyen İtilaf devletleri karaya asker çıkardı. Kara çıkarmaları **25 Nisan 1915**’te başladı.',
          '26-28 Nisan’da **Gelibolu**’ya da asker çıkarıldı.',
          '7-8 Ağustos’ta **Anafartalar**’da **Albay Mustafa Kemal** kilit rol oynadı.',
          'Çanakkale savaşları yaklaşık **8 ay** sürdü.',
          'İtilaf askerleri 20 Aralık’ta çekilmeye başladı. Çekilme **9 Ocak 1916**’da bitti.'],
      q: 'Çanakkale’de kara çıkarmaları hangi tarihte başladı?', a: '25 Nisan 1915',
      h: '25 Nisan çıkarma, Ağustos Anafartalar, 9 Ocak 1916 çekilme. 8 ay.' },
    { id: '4-canakkalesonuc', e: '🏅', t: 'Çanakkale’nin sonuçları', p: 20,
      s: ['I. Dünya Savaşı en az **iki yıl uzadı**.',
          'Boğazlar geçilemedi. Bu yüzden Osmanlı topraklarının tamamı o gün işgalden kurtuldu.',
          'Rusya müttefiklerinden yardım alamadı. Ülkede huzursuzluk büyüdü.',
          'Sonunda 1917’de Rusya’da **Bolşevik İhtilali** oldu. **Çarlık** yıkıldı.'],
      x: ['Sebep-sonuç zinciri: Boğaz kapalı kaldı. Rusya’ya yardım gidemedi. Rusya’da **1917 Bolşevik İhtilali** oldu.'],
      q: 'Çanakkale zaferinin Rusya’ya etkisi ne oldu?', a: 'Yardım alamayan Rusya’da 1917 Bolşevik İhtilali ile Çarlık yıkıldı',
      h: 'Çanakkale’nin kapısı kapanınca Rus çarının tahtı yıkıldı.' },
    { id: '4-irak', e: '🌴', t: 'Irak Cephesi', p: 21,
      s: ['Irak, İngiltere için önemliydi. Çünkü **Hindistan’a giden deniz yolu** ve **petrol** buradaydı.',
          'İngiltere burada Rusya ile buluşmak istiyordu. Arap aşiretlerini de Osmanlı’ya karşı ayaklandırdı.',
          'İngilizler 22 Kasım 1914’te **Basra**’yı, 9 Aralık’ta **Kurna**’yı aldı.',
          '29 Nisan 1916’da **Kûtülamâre**’de büyük bir zafer kazanıldı. Komutan **Halil Paşa**’ydı.',
          'İngiliz komutan **General Townshend** ve 13 general esir alındı. 481 subay ve 13.300 er de esir düştü.'],
      q: 'Kûtülamâre’de İngiliz ordusunu esir alan Türk komutan kimdir?', a: 'Halil Paşa',
      h: 'Kût zaferi = Halil Paşa + Townshend esir. Ama Bağdat 1917’de gitti.' },
    { id: '4-irak2', e: '🏙️', t: 'Bağdat ve Musul’un kaybı', p: 21,
      s: ['Kûtülamâre’den sonra İngilizler yeni askerler getirdi.',
          '**Mart 1917**’de **Bağdat**’ı işgal ettiler.',
          'Savaş bittikten sonra, **Mondros**’tan sonra, **Musul**’u da aldılar.'],
      q: 'İngilizler Bağdat’ı ne zaman işgal etti?', a: 'Mart 1917',
      h: 'Kût’te kazandık, Bağdat 1917’de gitti, Musul Mondros’tan sonra.' },
    { id: '4-galicya', e: '🌲', t: 'Galiçya ve Hicaz cepheleri', p: 22,
      s: ['**Galiçya**, Osmanlı topraklarının **dışındaki** bir cepheydi. Burada müttefiklerle birlikte Ruslara karşı savaşıldı.',
          '17 Ağustos 1916’da Romanya İtilaf’a katıldı. Avusturya zor durumda kaldı. Osmanlı ona **seçkin bir kolordu** gönderdi.',
          '**Hicaz**’da İngiliz ajanı **Lawrence** Arapları Osmanlı’ya karşı kışkırttı.',
          '**Şerif Hüseyin** Haziran 1916’da Cidde, Mekke ve Taif’te isyan etti.',
          '**Fahrettin Paşa** **Medine**’yi savaşın sonuna kadar teslim etmedi. Ancak mütarekeden sonra çekildi.'],
      q: 'Medine savunmasını yöneten Türk komutan kimdir?', a: 'Fahrettin Paşa',
      h: 'Medine Müdafii = Fahrettin Paşa. Lawrence kışkırttı, Şerif Hüseyin isyan etti.' },
    { id: '4-filistin', e: '🕍', t: 'Filistin-Suriye Cephesi', p: 23,
      s: ['Kanal saldırıları başarısız oldu. Bu yüzden savaşın ağırlığı **Filistin ve Suriye**’ye kaydı.',
          '**Gazze**’de Türk ordusu başarıyla savundu.',
          'Kasım 1917’de **200 bin** İngiliz askeri, **40 bin** kişilik Türk ordusunu geri çekilmek zorunda bıraktı.',
          'İngilizler **Aralık 1917**’de **Kudüs**’ü aldı.'],
      q: 'İngilizler Kudüs’ü ne zaman ele geçirdi?', a: 'Aralık 1917',
      h: '200 bine 40 bin: beşe bir. Gazze tuttu, Kudüs 1917 sonunda düştü.' },
    { id: '4-gizli', e: '🤫', t: 'Gizli paylaşım antlaşmaları (1)', p: 23,
      s: ['İtilaf devletleri savaş sürerken Osmanlı’yı **kâğıt üzerinde** paylaştı. Bu antlaşmalar gizliydi.',
          'Rusya savaştan çekilince bu gizli antlaşmalar ortaya çıktı.',
          '**İstanbul Antlaşması** 10 Nisan 1915’te yapıldı. Buna göre **Boğazlar Rusya**’ya verilecekti.',
          '**Şerif Hüseyin-Mac Mahon** yazışmaları Ocak 1916’da yapıldı. Mac Mahon, İngiltere’nin Mısır Valisiydi.',
          'İngiltere, Şerif Hüseyin’in isteklerini **Lübnan hariç** kabul etti. Amacı halifenin **cihat çağrısını** etkisiz bırakmaktı.'],
      q: 'İstanbul Antlaşması’na göre Boğazların kontrolü kime verilecekti?', a: 'Rusya’ya',
      h: 'İstanbul Antlaşması = İstanbul Rusya’ya. Mac Mahon = Araplara krallık sözü.' },
    { id: '4-gizli2', e: '🗺️', t: 'Gizli paylaşım antlaşmaları (2)', p: 25,
      s: ['**Londra Antlaşması** 26 Nisan 1915’te yapıldı. İtalya İtilaf’a geçerse **On İki Ada** ve Antalya çevresini alacaktı.',
          '**Sykes-Picot Antlaşması** Mayıs 1916’da yapıldı. İmzalayanlar İngiliz Mark Sykes ve Fransız Georges Picot’tur.',
          'Bu antlaşmaya göre **Fransa** Suriye, Kilikya, Harput ve Musul’u alacaktı.',
          '**İngiltere** de Irak, Hayfa ve Akka’yı alacaktı.',
          '**St. Jean de Maurienne Antlaşması** 19 Nisan 1917’de yapıldı. Antalya, Konya, Aydın ve **İzmir** çevresi İtalya’ya verilecekti.',
          'Ama Rusya bu antlaşmayı tanımadı. Böylece İngiltere İzmir’i İtalya’ya vermekten kurtuldu.'],
      x: ['Londra: İtalya’ya **On İki Ada** ve Antalya.',
          'Sykes-Picot: Fransa’ya **Suriye ve Musul**, İngiltere’ye **Irak**.',
          'St. Jean de Maurienne: İtalya’ya Antalya, Konya, Aydın ve **İzmir**.'],
      q: 'Sykes-Picot Antlaşması’na göre Irak kime bırakılacaktı?', a: 'İngiltere’ye',
      h: 'Sykes (İngiliz) + Picot (Fransız). Saint Jean = İtalya’ya İzmir sözü (tutulmadı).' },
    { id: '4-son', e: '🏳️', t: 'Savaşın sonu', p: 27,
      s: ['1918’de İttifak devletlerinin savaşacak **gücü kalmadı**.',
          'ABD Başkanı **Woodrow Wilson**, 8 Ocak 1918’de **14 maddelik** ilkelerini açıkladı.',
          'İttifak devletleri sırayla ateşkes imzalayıp savaştan çekildi. Ateşkese **mütareke** denir.',
          'Önce **Bulgaristan** 29 Eylül 1918’de **Selanik Mütarekesi**’ni imzaladı.',
          'Sonra **Osmanlı** 30 Ekim 1918’de **Mondros Mütarekesi**’ni imzaladı.',
          'Avusturya-Macaristan 3 Kasım’da, Almanya 11 Kasım’da mütareke imzaladı.'],
      x: ['Bulgaristan: **Selanik** Mütarekesi.',
          'Osmanlı: **Mondros** Mütarekesi.',
          'Avusturya-Macaristan: **Villa Giusti** Mütarekesi.',
          'Almanya: **Rethondes** Mütarekesi.'],
      q: 'Osmanlı Devleti I. Dünya Savaşı’ndan hangi mütarekeyle çekildi?', a: 'Mondros Mütarekesi (30 Ekim 1918)',
      h: 'Çekilme sırası: Bulgar, Osmanlı, Avusturya, Almanya. “S-M-V-R: Selanik, Mondros, Villa Giusti, Rethondes.”' },
  ],
  timeline: [
    [1871, '1871', 'Almanya birliğini kurdu, Alsace-Lorraine’i aldı'],
    [1882, '1882', 'İtalya katıldı: Üçlü İttifak oluştu'],
    [1907, '1907', 'İngiltere-Rusya anlaşması: Üçlü İtilaf tamamlandı'],
    [1914.49, '28 Haziran 1914', 'Saraybosna suikastı'],
    [1914.58, '2 Ağustos 1914', 'Osmanlı-Almanya ittifakı'],
    [1914.83, '29 Ekim 1914', 'Karadeniz baskını: Osmanlı savaşa girdi'],
    [1915.21, '18 Mart 1915', 'Çanakkale deniz zaferi'],
    [1916.33, '29 Nisan 1916', 'Kûtülamâre zaferi'],
    [1916.35, 'Mayıs 1916', 'Sykes-Picot Antlaşması'],
    [1917.9, 'Aralık 1917', 'Kudüs düştü'],
    [1918.02, '8 Ocak 1918', 'Wilson İlkeleri açıklandı'],
    [1918.83, '30 Ekim 1918', 'Mondros Mütarekesi'],
  ],
  pairs: [
    ['Kafkas Cephesi', 'Sarıkamış, Enver Paşa'], ['Kanal Cephesi', 'Cemal Paşa'], ['Irak Cephesi', 'Kûtülamâre, Halil Paşa'],
    ['Hicaz Cephesi', 'Medine, Fahrettin Paşa'], ['Çanakkale', 'Anafartalar, Mustafa Kemal'], ['Goben', 'Yavuz'],
    ['Breslau', 'Midilli'], ['Sykes-Picot', 'İngiltere-Fransa paylaşımı'], ['İstanbul Antlaşması', 'Boğazlar Rusya’ya'],
    ['Mondros', 'Osmanlı’nın çekildiği mütareke'],
  ],
};

export const rows = `
2|2|Sebepler|Almanya siyasi birliğini hangi yıl ve kimi yenerek sağladı?|1871’de Fransa’yı yenerek|1861’de Avusturya’yı yenerek|1878’de Rusya’yı yenerek|1882’de İtalya’yı yenerek|Almanya 1871’de Fransa’yı yenip birliğini kurdu.
2|2|Sebepler|Almanya 1871’de Fransa’dan hangi bölgeyi aldı?|Alsace-Lorraine|Bavyera|Kilikya|Galiçya|Yer altı kaynakları zengin Alsace-Lorraine alındı.
2|3|Sebepler|Savaş öncesinde dünyanın en büyük donanması hangi ülkedeydi?|İngiltere|Almanya|Fransa|Rusya|En büyük donanma İngiltere’deydi; Almanya ikinci sıraya yükseldi.
2|3|Sebepler|Almanya’nın hızla silahlanmasına en çok hangi ülke tepki gösterdi?|İngiltere|İtalya|Avusturya-Macaristan|Osmanlı|Statükodan yana olan başta İngiltere tepki gösterdi.
2|4|Bloklar|Rusya Almanya-Avusturya ittifakından neden çekildi?|Avusturya ile Balkan politikaları çatıştığı için|Fransa ile savaştığı için|İngiltere ile ittifak yaptığı için|Almanya onu ittifaktan attığı için|Rusya ile Avusturya’nın Balkan çatışması ittifakı bozdu.
2|4|Bloklar|Üçlü İttifak’ı tamamlayan devlet hangi yıl katıldı?|İtalya, 1882|Rusya, 1881|İngiltere, 1907|Osmanlı, 1914|1882’de İtalya katılınca Üçlü İttifak oluştu.
2|4|Bloklar|Üçlü İtilaf’ı oluşturan devletler hangileridir?|İngiltere, Fransa, Rusya|Almanya, Avusturya-Macaristan, İtalya|İngiltere, İtalya, ABD|Fransa, Osmanlı, Rusya|Üçlü İtilaf İngiltere, Fransa ve Rusya’dan oluştu.
2|4|Bloklar|Fransa Almanya’ya karşı hangi yıl Rusya ile ittifak yaptı?|1894|1871|1904|1907|Fransa 1894’te Rusya ile ittifak yaptı.
2|6|Ekonomi|İngiltere’nin sömürgeleri kendi topraklarının kaç katıydı?|104|10|50|1000|Sömürgeler İngiltere’nin 104 katıydı.
2|6|Ekonomi|“Üzerinde güneş batmayan imparatorluk” hangi devlet için söylenmiştir?|İngiltere|Fransa|Osmanlı|Rusya|Geniş sömürgeleri yüzünden İngiltere için söylenir.
2|7|Ekonomi|Sömürge yarışına geç katılan iki devlet hangileridir?|Almanya ve İtalya|İngiltere ve Fransa|Hollanda ve Portekiz|İspanya ve Rusya|Almanya ve İtalya geç güçlenip sömürge aradı.
2|8|Milliyetçilik|Fransız İnkılabı’nın yaydığı kavramlar zamanla hangi kavramı ortaya çıkardı?|Ulus devlet|Feodalite|Mutlak monarşi|Kapitülasyon|Hürriyet, eşitlik, kardeşlik ulus devlet isteğini doğurdu.
2|8|Milliyetçilik|Milliyetçilik akımından en çok hangi tür devletler etkilendi?|Avusturya-Macaristan ve Osmanlı gibi çok uluslu devletler|Fransa gibi cumhuriyetler|İngiltere gibi ada devletleri|Küçük şehir devletleri|Çok uluslu devletlerde isyanlar çıktı.
2|9|Hanedan|Savaş öncesinde Rusya’yı yöneten hanedan hangisidir?|Romanof|Habsburg|Hohenzollern|Hannover|Rusya’da Romanof hanedanı vardı.
2|9|Hanedan|Savaş öncesinde Almanya’yı yöneten hanedan hangisidir?|Hohenzollern|Romanof|Habsburg|Hannover|Almanya’da Hohenzollern hanedanı vardı.
2|9|Hanedan|Savaş öncesinde Avrupa’da monarşiyle yönetilmeyen devlet hangisidir?|Fransa|İngiltere|Rusya|Almanya|Fransa dışındaki bütün devletler monarşiydi.
2|10|Rekabet|Rusya’nın Balkanlarda Slavları birleştirme politikasına ne denir?|Pan-Slavizm|Pan-Cermenizm|Pan-İslamizm|Sömürgecilik|Rusya Pan-Slavizm politikası izledi.
2|10|Rekabet|Pan-Slavizm en çok hangi devletin siyasi birliğini tehdit ediyordu?|Avusturya-Macaristan|İngiltere|Fransa|İtalya|Çok sayıda Slav barındıran Avusturya-Macaristan tehdit altındaydı.
2|11|Paylaşım|Osmanlı Devleti’ni savaşın nedenlerinden biri yapan özelliklerden biri hangisidir?|Dünyanın en büyük petrol rezervine sahip olması|En büyük donanmaya sahip olması|Sanayisinin çok gelişmiş olması|Sömürgelerinin çok olması|Petrol ve stratejik konum Osmanlı’yı hedef yaptı.
2|12|Paylaşım|Savaştan önce Mısır ve Kıbrıs hangi devletin eline geçmişti?|İngiltere|Fransa|İtalya|Rusya|Mısır ve Kıbrıs İngilizlere geçmişti.
2|12|Paylaşım|Savaştan önce Fas ve Cezayir hangi devletin eline geçmişti?|Fransa|İngiltere|İtalya|İspanya|Fas ve Cezayir Fransızlara geçmişti.
2|12|Başlangıç|I. Dünya Savaşı’nı başlatan olay hangisidir?|Avusturya veliahdı François Ferdinand’ın öldürülmesi|Almanya’nın Belçika’ya girmesi|Goben ve Breslau’nun Çanakkale’ye girmesi|Rusya’nın Osmanlı’ya saldırması|28 Haziran 1914 suikastı savaşın kıvılcımı oldu.
2|12|Başlangıç|Avusturya veliahdı hangi tarihte öldürüldü?|28 Haziran 1914|1 Ağustos 1914|29 Ekim 1914|23 Temmuz 1914|Suikast 28 Haziran 1914’te oldu.
2|13|Başlangıç|Avusturya-Macaristan Sırbistan’a kaç saatlik ültimatom verdi?|48 saat|24 saat|72 saat|12 saat|23 Temmuz 1914’te 48 saatlik ültimatom verildi.
2|13|Başlangıç|Avusturya-Macaristan 28 Temmuz 1914’te hangi şehri bombaladı?|Belgrad|Saraybosna|Sofya|Bükreş|Avusturya Sırbistan’ın başkenti Belgrad’ı bombaladı.
2|13|Başlangıç|İngiltere’nin Almanya’ya savaş ilan etmesine yol açan olay nedir?|Almanya’nın Belçika’ya girmesi|Almanya’nın Rusya’ya savaş açması|Osmanlı’nın savaşa girmesi|Goben’in Akdeniz’e kaçması|4 Ağustos’ta Almanya Belçika’ya girince İngiltere savaş ilan etti.
2|14|Osmanlı|Savaş başladığında Osmanlı’nın durumu neydi?|Tarafsızdı|İtilaf’taydı|Almanya ile savaştaydı|Rusya ile ittifaktaydı|Osmanlı savaş başında tarafsızdı.
2|14|Osmanlı|İngiltere’ye ittifak teklif eden Osmanlı Maliye Bakanı kimdir?|Cavit Bey|Cemal Paşa|Enver Paşa|Talat Paşa|Cavit Bey aracılığıyla İngiltere’ye teklif yapıldı.
2|14|Osmanlı|Fransa’ya ittifak teklifi neden sonuçsuz kaldı?|Rusya’nın onayı şart koşulduğu için|Fransa savaşa girmediği için|Almanya engel olduğu için|Padişah istemediği için|Fransa Rusya’nın onayını şart koştu.
2|14|Osmanlı|Osmanlı-Almanya ittifak antlaşması hangi tarihte imzalandı?|2 Ağustos 1914|27 Temmuz 1914|29 Ekim 1914|11 Kasım 1914|Görüşmeler 27 Temmuz’da başladı, antlaşma 2 Ağustos’ta imzalandı.
2|15|Osmanlı|Goben ve Breslau gemilerine Osmanlı’da hangi adlar verildi?|Yavuz ve Midilli|Hamidiye ve Mecidiye|Nusret ve Yavuz|Midilli ve Ertuğrul|Goben Yavuz, Breslau Midilli adını aldı.
2|15|Osmanlı|Goben ve Breslau’nun Çanakkale’den girmesine kim izin verdi?|Enver Paşa|Cemal Paşa|Talat Paşa|Mehmet Reşat|Gemiler Enver Paşa’nın özel izniyle girdi.
2|16|Osmanlı|29 Ekim 1914’te Rus limanlarını bombalayan amiral kimdir?|Wilhelm Souchon|Townshend|Mac Mahon|Liman von Sanders|Amiral Souchon Sivastopol ve Odessa’yı bombaladı.
2|16|Osmanlı|Osmanlı gemilerinin bombaladığı Rus limanları hangileridir?|Sivastopol ve Odessa|Batum ve Poti|Kırım ve Kerç|Novorossisk ve Soçi|Sivastopol ve Odessa bombalandı.
2|16|Osmanlı|V. Mehmet Reşat hangi tarihte cihat ilan etti?|11 Kasım 1914|29 Ekim 1914|1 Kasım 1914|5 Kasım 1914|Padişah halife sıfatıyla 11 Kasım 1914’te cihat ilan etti.
2|16|Osmanlı|1915 sonuna kadar Osmanlı’da yaklaşık kaç kişi silah altına alındı?|2,5 milyon|500 bin|10 milyon|1 milyon|Yaklaşık 2,5 milyon kişi silah altına alındı.
2|17|Kafkas|Sarıkamış harekâtını yöneten komutan kimdir?|Enver Paşa|Cemal Paşa|Mustafa Kemal|Halil Paşa|Kafkas Cephesi’nde ordu Enver Paşa komutasındaydı.
2|17|Kafkas|Rus kaynaklarına göre Sarıkamış’ta yaklaşık kaç Türk askeri şehit oldu?|30.000|90.000|3.000|300.000|Sunumda 30.000 doğru kabul edilir; 90.000 doğru bilgi değildir.
2|17|Kafkas|Kafkas Cephesi’nde Bitlis ve Muş’u geri alan komutan kimdir?|Mustafa Kemal Paşa|Enver Paşa|Kâzım Karabekir|Fahrettin Paşa|Ağustos 1916’da Mustafa Kemal Paşa Bitlis ve Muş’u geri aldı.
2|18|Kanal|Kanal Cephesi’nin amacı nedir?|Süveyş Kanalı’nı ele geçirmek|Boğazları savunmak|Kafkasya’yı almak|Medine’yi korumak|Hedef İngilizlerin sevkiyat yolu Süveyş Kanalı’ydı.
2|18|Kanal|Kanal Cephesi’nde komutan kimdir?|Cemal Paşa|Enver Paşa|Halil Paşa|Mustafa Kemal|Bahriye Nazırı Cemal Paşa komutan oldu.
2|18|Kanal|Kanal Cephesi’nde Türk ordusunun geçmesi gereken çöl hangisidir?|Sina Çölü|Sahra Çölü|Nefud Çölü|Gobi Çölü|4. Ordu Sina Çölü’nü bir haftada geçti.
2|19|Çanakkale|Çanakkale Cephesi’nin açılmasının nedenlerinden biri nedir?|Rusya’ya boğazlardan yardım ulaştırmak|Süveyş Kanalı’nı almak|Kafkasya’yı korumak|Bağdat’ı işgal etmek|Rus Çarı boğazlardan yardım istemişti.
2|19|Çanakkale|Çanakkale deniz savaşı hangi tarihte kazanıldı?|18 Mart 1915|25 Nisan 1915|19 Şubat 1915|9 Ocak 1916|18 Mart’ta İtilaf donanması boğazı geçemedi.
2|19|Çanakkale|18 Mart deniz savaşı ne kadar sürdü?|6 saat 45 dakika|3 gün|1 hafta|12 saat|Deniz harbi 6 saat 45 dakika sürdü.
2|20|Çanakkale|İtilaf kara kuvvetleri Çanakkale’ye çıkarmaya hangi tarihte başladı?|25 Nisan 1915|18 Mart 1915|7 Ağustos 1915|20 Aralık 1915|Kara çıkarmaları 25 Nisan 1915’te başladı.
2|20|Çanakkale|Çanakkale deniz savaşlarında kilit rol oynayan mayın gemisi hangisidir?|Nusret|Yavuz|Midilli|Hamidiye|Nusret mayın gemisi kilit rol oynadı.
2|20|Çanakkale|Anafartalar Muharebesi’nde kilit rol oynayan komutan kimdir?|Albay Mustafa Kemal Bey|Enver Paşa|Cevat Paşa|Halil Paşa|7-8 Ağustos 1915’te Albay Mustafa Kemal kilit rol oynadı.
2|20|Çanakkale|İtilaf kuvvetlerinin Çanakkale’den çekilmesi hangi tarihte tamamlandı?|9 Ocak 1916|20 Aralık 1915|18 Mart 1915|30 Ekim 1918|Çekilme 20 Aralık’ta başlayıp 9 Ocak 1916’da bitti.
2|20|Çanakkale|Aşağıdakilerden hangisi Çanakkale zaferinin sonuçlarından biridir?|Rusya’da 1917 Bolşevik İhtilali’nin olması|Almanya’nın savaşı kazanması|Süveyş Kanalı’nın alınması|Bağdat’ın kurtarılması|Yardım alamayan Rusya’da Çarlık yıkıldı.
2|20|Çanakkale|Çanakkale zaferi I. Dünya Savaşı’nın süresini nasıl etkiledi?|En az iki yıl uzattı|Hemen bitirdi|Bir ay kısalttı|Etkilemedi|Zafer savaşı en az iki yıl uzattı.
2|21|Irak|İngilizlerin Irak Cephesi’ndeki temel amacı nedir?|Kontrolü sağlayıp kuzeyde Rusya ile buluşmak|Süveyş’i korumak|Medine’yi almak|İstanbul’u işgal etmek|İngiltere Irak’tan kuzeye çıkıp Rusya ile buluşmak istedi.
2|21|Irak|Kûtülamâre’de İngiliz birliğini esir alan Türk komutan kimdir?|Halil Paşa|Fahrettin Paşa|Cemal Paşa|Enver Paşa|29 Nisan 1916’da Halil Paşa Townshend’i esir aldı.
2|21|Irak|Kûtülamâre’de esir alınan İngiliz generali kimdir?|Townshend|Allenby|Mac Mahon|Sykes|General Townshend ve birliği esir alındı.
2|21|Irak|İngilizler Bağdat’ı hangi tarihte işgal etti?|Mart 1917|Nisan 1916|Kasım 1914|Ekim 1918|Takviye alan İngilizler Mart 1917’de Bağdat’ı aldı.
2|21|Irak|Musul hangi olaydan sonra İngilizlerce işgal edildi?|Mondros Mütarekesi|Bağdat Muharebesi|Kûtülamâre|Sykes-Picot|İngilizler Musul’u Mondros’tan sonra aldı.
2|22|Galiçya|Türk kuvvetlerinin Osmanlı toprakları dışında savaştığı cephe hangisidir?|Galiçya|Kafkas|Irak|Hicaz|Galiçya’da müttefiklerle Ruslara karşı savaşıldı.
2|22|Hicaz|Arapları Osmanlı’ya karşı kışkırtan İngiliz ajan kimdir?|Lawrence|Townshend|Mac Mahon|Sykes|İngiliz ajan Lawrence Arapları kışkırttı.
2|22|Hicaz|Haziran 1916’da Osmanlı’ya karşı isyan başlatan kimdir?|Şerif Hüseyin|Fahrettin Paşa|Halil Paşa|Lawrence|Şerif Hüseyin Cidde, Mekke ve Taif’te isyan başlattı.
2|22|Hicaz|Medine’yi savaş sonuna kadar savunan komutan kimdir?|Fahrettin Paşa|Halil Paşa|Cemal Paşa|Enver Paşa|Fahrettin Paşa mütarekeye kadar Medine’yi bırakmadı.
2|23|Filistin|İngilizler Kudüs’ü ne zaman ele geçirdi?|Aralık 1917|Mart 1917|Nisan 1916|Ekim 1918|Kasım 1917 saldırısından sonra Aralık’ta Kudüs düştü.
2|23|Gizli|Gizli paylaşım antlaşmaları nasıl ortaya çıktı?|Rusya’nın savaştan çekilmesiyle|Osmanlı casuslarıyla|Almanya’nın yayınlamasıyla|ABD’nin açıklamasıyla|Rusya savaştan çekilince antlaşmaları ifşa etti.
2|24|Gizli|Şerif Hüseyin-Mac Mahon Antlaşması’nda İngiltere hangi bölge dışındaki talepleri kabul etti?|Lübnan|Irak|Suriye|Hicaz|İngiltere Lübnan hariç talepleri kabul etti.
2|24|Gizli|İngiltere’nin Şerif Hüseyin ile anlaşmasının amaçlarından biri nedir?|Halifenin cihat çağrısının etkisini kırmak|Rusya’yı savaştan çıkarmak|Süveyş’i Osmanlı’ya vermek|Almanya ile barış yapmak|Anlaşma cihat çağrısının etkisini kıracaktı.
2|25|Gizli|İstanbul Antlaşması’na göre Boğazlar kime verilecekti?|Rusya|İngiltere|Fransa|İtalya|Boğazların kontrolü Rusya’ya verilecekti.
2|25|Gizli|Londra Antlaşması’na göre İtalya’ya ne verilecekti?|On İki Ada ve Antalya çevresi|Musul ve Suriye|Boğazlar|Irak ve Filistin|İtalya İtilaf’a geçerse On İki Ada ve Antalya alacaktı.
2|26|Gizli|Sykes-Picot Antlaşması’na göre Musul kime bırakılacaktı?|Fransa|İngiltere|Rusya|İtalya|Fransa Harput, Kilikya, Suriye ve Musul’u alacaktı.
2|26|Gizli|St. Jean de Maurienne Antlaşması ile İtalya’ya hangi yerler vaat edildi?|Antalya, Konya, Aydın ve İzmir çevresi|Boğazlar ve İstanbul|Irak ve Musul|Suriye ve Lübnan|19 Nisan 1917 antlaşması bu yerleri İtalya’ya bıraktı.
2|27|Son|Wilson İlkeleri kaç maddedir?|14|12|10|20|ABD Başkanı Wilson 14 maddelik ilkelerini açıkladı.
2|27|Son|Bulgaristan savaştan hangi mütarekeyle çekildi?|Selanik Mütarekesi|Mondros Mütarekesi|Villa Giusti Mütarekesi|Rethondes Mütarekesi|Bulgaristan 29 Eylül 1918’de Selanik Mütarekesi’ni imzaladı.
2|27|Son|Osmanlı Devleti hangi tarihte Mondros Mütarekesi’ni imzaladı?|30 Ekim 1918|11 Kasım 1918|29 Eylül 1918|3 Kasım 1918|Mondros 30 Ekim 1918’de imzalandı.
2|27|Son|Almanya savaştan hangi mütarekeyle çekildi?|Rethondes|Villa Giusti|Mondros|Selanik|Almanya 11 Kasım’da Rethondes Mütarekesi’ni imzaladı.
`;
