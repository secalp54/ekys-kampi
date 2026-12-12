// Ünite 16 · Atatürk dönemi iç politika: partiler, isyanlar, suikast girişimi.
// Kapsam: öğretim programı kazanım 4.1 (program PDF s. 25).

export const unit = {
  n: 16,
  title: 'Atatürk dönemi iç politika',
  short: 'Çok partili hayat denemeleri',
  color: '#6B5B95',
  e: '🗳️',
  cards: [
    { id: 'i16-meclis', e: '🏛️', t: 'I. ve II. Meclis', p: 25,
      s: ['**I. Meclis** 23 Nisan 1920’de açıldı. İçinde farklı görüşler vardı.',
          'Meclisteki muhalefete **İkinci Grup** denir.',
          '1923’te Meclis seçimleri yenileme kararı aldı.',
          '**II. Meclis** Ağustos 1923’te toplandı. Cumhuriyeti bu meclis ilan etti.'],
      q: 'Cumhuriyeti ilan eden meclis hangisidir?', a: 'II. Meclis',
      h: 'I. Meclis savaşı kazandı, II. Meclis Cumhuriyeti ilan etti.' },
    { id: 'i16-chf', e: '🔴', t: 'Cumhuriyet Halk Fırkası', p: 25,
      s: ['Mustafa Kemal **9 Eylül 1923**’te Halk Fırkası’nı kurdu.',
          'Bu ilk siyasi partimizdir.',
          'Daha sonra adı Cumhuriyet Halk Fırkası oldu.',
          'Parti programı **altı ok** ile temsil edildi.'],
      q: 'Mustafa Kemal’in kurduğu ilk siyasi parti hangisidir?', a: 'Halk Fırkası (9 Eylül 1923)',
      h: 'İlk parti 1923, Halk Fırkası.' },
    { id: 'i16-tcf', e: '🟢', t: 'Terakkiperver Cumhuriyet Fırkası', p: 25,
      s: ['**17 Kasım 1924**’te ilk muhalefet partisi kuruldu.',
          'Adı **Terakkiperver Cumhuriyet Fırkası**dır.',
          'Kurucuları arasında **Kazım Karabekir**, Rauf Orbay ve Ali Fuat Cebesoy vardı.',
          '1925’te Şeyh Said İsyanı ile ilişkili görüldü ve **kapatıldı**.'],
      q: 'İlk muhalefet partisi hangisidir?', a: 'Terakkiperver Cumhuriyet Fırkası',
      h: 'Terakkiperver = ilerlemeyi seven. 1924 kuruldu, 1925 kapandı.' },
    { id: 'i16-seyhsait', e: '🔥', t: 'Şeyh Said İsyanı', p: 25,
      s: ['**Şeyh Said İsyanı** Şubat 1925’te doğuda çıktı.',
          'İsyancılar dini kullanarak inkılaplara karşı çıktı.',
          'Hükümet **Takrir-i Sükûn Kanunu**’nu çıkardı. Yani huzuru sağlama kanunu.',
          'İsyan bastırıldı. İstiklal Mahkemeleri yeniden kuruldu.'],
      q: 'Şeyh Said İsyanı üzerine hangi kanun çıkarıldı?', a: 'Takrir-i Sükûn Kanunu',
      h: 'Takrir-i Sükûn = sükûneti, yani huzuru sağlamak.' },
    { id: 'i16-suikast', e: '🎯', t: 'İzmir Suikastı girişimi', p: 25,
      s: ['**1926**’da Mustafa Kemal’e İzmir’de suikast hazırlandı.',
          'Plan uygulanmadan önce **ortaya çıkarıldı**.',
          'Sorumlular İstiklal Mahkemesinde yargılandı.',
          'Bu olaydan sonra muhalefet uzun süre zayıf kaldı.'],
      q: 'Mustafa Kemal’e yönelik suikast girişimi hangi şehirde ve hangi yıl ortaya çıkarıldı?', a: 'İzmir, 1926',
      h: '1926 İzmir.' },
    { id: 'i16-scf', e: '🔵', t: 'Serbest Cumhuriyet Fırkası', p: 25,
      s: ['**12 Ağustos 1930**’da ikinci muhalefet partisi kuruldu.',
          'Kurucusu **Fethi Okyar**dır. Mustafa Kemal’in isteğiyle kuruldu.',
          'Kısa sürede rejim karşıtları bu partinin çevresinde toplandı.',
          'Fethi Bey Kasım 1930’da partiyi **kendisi kapattı**.'],
      q: 'Serbest Cumhuriyet Fırkası’nı kim kurdu?', a: 'Fethi Okyar',
      h: 'TCF kapatıldı. SCF kendini kapattı.',
      x: ['✅ Terakkiperver Cumhuriyet Fırkası **hükümet kararıyla** kapatıldı.',
          '✅ Serbest Cumhuriyet Fırkası’nı **kurucusu kendisi** kapattı.'] },
    { id: 'i16-menemen', e: '🕯️', t: 'Menemen Olayı', p: 25,
      s: ['**Menemen Olayı** 23 Aralık 1930’da İzmir Menemen’de oldu.',
          'Bir grup inkılaplara karşı ayaklandı.',
          'Yedek subay öğretmen **Kubilay** şehit edildi.',
          'Bu olaydan sonra çok partili hayata geçiş denemesi 1946’ya kadar ertelendi.'],
      q: 'Menemen Olayı’nda şehit edilen yedek subay öğretmen kimdir?', a: 'Kubilay',
      h: 'Aralık 1930, Menemen, Kubilay.' },
  ],
};

export const rows = `
16|25|II. Meclis|Cumhuriyet’i ilan eden meclis hangisidir?|II. Meclis|I. Meclis|Son Osmanlı Mebusan Meclisi|III. Meclis|II. Meclis 1923’te toplandı ve 29 Ekim 1923’te Cumhuriyeti ilan etti.
16|25|İkinci Grup|I. Mecliste Mustafa Kemal’in görüşlerine karşı çıkan muhalefet grubuna ne ad verilir?|İkinci Grup|Birinci Grup|Halk Zümresi|Islahat Grubu|I. Meclisteki muhalefete İkinci Grup denir.
16|25|Halk Fırkası|Mustafa Kemal’in kurduğu Halk Fırkası hangi tarihte kurulmuştur?|9 Eylül 1923|29 Ekim 1923|23 Nisan 1920|17 Kasım 1924|Halk Fırkası 9 Eylül 1923’te kuruldu.
16|25|TCF|Türkiye Cumhuriyeti’nin ilk muhalefet partisi hangisidir?|Terakkiperver Cumhuriyet Fırkası|Serbest Cumhuriyet Fırkası|Demokrat Parti|Ahali Cumhuriyet Fırkası|İlk muhalefet partisi 1924’te kurulan Terakkiperver Cumhuriyet Fırkası’dır.
16|25|TCF kurucuları|Aşağıdakilerden hangisi Terakkiperver Cumhuriyet Fırkası’nın kurucuları arasında yer almaz?|Fethi Okyar|Kazım Karabekir|Rauf Orbay|Ali Fuat Cebesoy|Fethi Okyar Serbest Cumhuriyet Fırkası’nın kurucusudur.
16|25|TCF kapanış|Terakkiperver Cumhuriyet Fırkası hangi olayla ilişkilendirilerek kapatılmıştır?|Şeyh Said İsyanı|Menemen Olayı|İzmir Suikastı girişimi|31 Mart Vakası|Parti 1925’te Şeyh Said İsyanı ile ilişkili görülerek kapatıldı.
16|25|Takrir-i Sükûn|Şeyh Said İsyanı üzerine çıkarılan kanun hangisidir?|Takrir-i Sükûn Kanunu|Teşkilat-ı Esasiye Kanunu|Tevhid-i Tedrisat Kanunu|Hıyanet-i Vataniye Kanunu|Hükümet 1925’te Takrir-i Sükûn Kanunu’nu çıkardı.
16|25|Suikast|Mustafa Kemal’e yönelik suikast girişimi hangi yıl ortaya çıkarılmıştır?|1926|1924|1930|1934|İzmir Suikastı girişimi 1926’da ortaya çıkarıldı.
16|25|SCF|Serbest Cumhuriyet Fırkası’nın kurucusu kimdir?|Fethi Okyar|Kazım Karabekir|Rauf Orbay|İsmet İnönü|SCF’yi 1930’da Fethi Okyar kurdu.
16|25|SCF kapanış|Serbest Cumhuriyet Fırkası nasıl kapanmıştır?|Kurucusu partiyi kendisi kapatmıştır|Mahkeme kararıyla kapatılmıştır|Takrir-i Sükûn Kanunu ile kapatılmıştır|Seçimi kaybedince Meclis kapatmıştır|Fethi Bey Kasım 1930’da partiyi kendisi feshetti.
16|25|Menemen|Kubilay’ın şehit edildiği olay hangisidir?|Menemen Olayı|Şeyh Said İsyanı|31 Mart Vakası|Ali Batı İsyanı|Kubilay 23 Aralık 1930’da Menemen Olayı’nda şehit edildi.
16|25|Çok partili hayat|Atatürk döneminde çok partili hayata geçiş denemelerinin başarısız olmasının temel sebebi nedir?|Muhalefet partilerinin rejim karşıtlarının toplandığı yer hâline gelmesi|Halkın seçimlere katılmaması|Dış devletlerin baskısı|Anayasanın parti kurmayı yasaklaması|Her iki muhalefet partisinin çevresinde inkılap ve rejim karşıtları toplandı.
`;
