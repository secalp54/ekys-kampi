// Ünite 13 · Siyasi alanda inkılaplar.
// Kapsam: öğretim programı kazanım 3.2 ve 2.5/c (program PDF s. 24).

export const unit = {
  n: 13,
  title: 'Siyasi inkılaplar',
  short: 'Saltanattan anayasaya',
  color: '#1F4E79',
  e: '🏛️',
  cards: [
    { id: 'i13-1921', e: '📘', t: '1921 Anayasası', p: 23,
      s: ['İlk anayasamızın adı **Teşkilat-ı Esasiye Kanunu**dur.',
          '**20 Ocak 1921**’de, Millî Mücadele sürerken kabul edildi.',
          'İlk maddesi: "Egemenlik kayıtsız şartsız milletindir."',
          'Meclis hükümeti sistemi kabul edildi. Yani yasama ve yürütme Meclisteydi.'],
      q: 'Teşkilat-ı Esasiye Kanunu hangi tarihte kabul edildi?', a: '20 Ocak 1921',
      h: '1921 = savaş içinde yazılan ilk anayasa.' },
    { id: 'i13-saltanat', e: '👑', t: 'Saltanatın kaldırılması', p: 24,
      s: ['Lozan’a hem Ankara hem İstanbul davet edildi. Bu ikilik sorun oldu.',
          'TBMM **1 Kasım 1922**’de saltanatı kaldırdı.',
          'Halifelik bir süre devam etti.',
          'Son padişah **VI. Mehmet Vahdettin** bir İngiliz gemisiyle ülkeden ayrıldı.'],
      q: 'Saltanat hangi tarihte kaldırıldı?', a: '1 Kasım 1922',
      h: 'Lozan daveti = iki hükümet sorunu = saltanat kalkar.' },
    { id: 'i13-ankara', e: '📍', t: 'Ankara başkent oldu', p: 24,
      s: ['**13 Ekim 1923**’te Ankara başkent ilan edildi.',
          'Ankara Millî Mücadele’nin merkeziydi.',
          'Ülkenin ortasındaydı. Savunması kolaydı.',
          'İstanbul ise saltanat ve halifeliği hatırlatıyordu.'],
      q: 'Ankara hangi tarihte başkent ilan edildi?', a: '13 Ekim 1923',
      h: '13 Ekim Ankara, 29 Ekim Cumhuriyet.' },
    { id: 'i13-cumhuriyet', e: '🎉', t: 'Cumhuriyetin ilanı', p: 24,
      s: ['**29 Ekim 1923**’te Cumhuriyet ilan edildi.',
          'İlk cumhurbaşkanı **Mustafa Kemal Paşa**, ilk başbakan **İsmet Paşa** oldu.',
          'Böylece devletin adı ve rejimi kesinleşti.',
          'Bu adım cumhuriyetçilik ilkesinin en açık uygulamasıdır.'],
      q: 'İlk başbakan kimdir?', a: 'İsmet Paşa (İnönü)',
      h: 'Cumhurbaşkanı Mustafa Kemal, başbakan İsmet.' },
    { id: 'i13-3mart', e: '📅', t: '3 Mart 1924', p: 24,
      s: ['**3 Mart 1924**’te aynı gün üç önemli kanun çıktı.',
          '**Halifelik** kaldırıldı.',
          'Şer’iye ve Evkaf Vekâleti ile Erkân-ı Harbiye Vekâleti kaldırıldı.',
          '**Tevhid-i Tedrisat Kanunu** kabul edildi. Yani öğretim birleştirildi.'],
      q: 'Halifeliğin kaldırıldığı gün başka hangi kanun kabul edildi?', a: 'Tevhid-i Tedrisat Kanunu',
      h: '3 Mart 1924 = halifelik, iki vekâlet, Tevhid-i Tedrisat.',
      x: ['✅ Erkân-ı Harbiye kaldırıldı. Böylece **ordu siyasetten ayrıldı**.',
          '✅ Şer’iye ve Evkaf kaldırıldı. Yerine **Diyanet İşleri Başkanlığı** kuruldu.'] },
    { id: 'i13-1924', e: '📗', t: '1924 Anayasası', p: 24,
      s: ['**20 Nisan 1924**’te yeni anayasa kabul edildi.',
          'Cumhuriyet rejimi anayasaya yazıldı.',
          'Yasama ve yürütme Mecliste kaldı. Yürütmeyi cumhurbaşkanı ve bakanlar kurulu kullandı.',
          '1928’de "devletin dini İslam’dır" ifadesi çıkarıldı.',
          '1937’de altı ilke ve **laiklik** anayasaya girdi.'],
      q: '"Devletin dini İslam’dır" ifadesi hangi yıl anayasadan çıkarıldı?', a: '1928',
      h: '1924 kabul, 1928 din maddesi çıktı, 1934 kadına seçilme, 1937 ilkeler.' },
    { id: 'i13-kadin', e: '👩', t: 'Kadına siyasi haklar', p: 24,
      s: ['Kadınlara siyasi haklar adım adım verildi.',
          '**1930**: belediye seçimlerinde seçme ve seçilme.',
          '1933: muhtarlık seçimlerinde seçme ve seçilme.',
          '**1934**: milletvekili seçme ve seçilme.',
          'Türkiye bu hakkı birçok Avrupa ülkesinden önce verdi.'],
      q: 'Türk kadını milletvekili seçme ve seçilme hakkını hangi yıl aldı?', a: '1934',
      h: '1930 belediye, 1933 muhtar, 1934 milletvekili.' },
  ],
};

export const rows = `
13|23|1921 Anayasası|Teşkilat-ı Esasiye Kanunu’nun özelliklerinden biri hangisidir?|Millî Mücadele sürerken kabul edilmiştir|Cumhuriyet rejimini ilan etmiştir|Laiklik ilkesini içerir|Kadınlara seçme hakkı vermiştir|1921 Anayasası 20 Ocak 1921’de, savaş sürerken kabul edildi.
13|24|Saltanat|Saltanatın kaldırılmasına doğrudan sebep olan gelişme hangisidir?|Lozan Konferansı’na hem Ankara hem İstanbul hükümetinin davet edilmesi|Cumhuriyetin ilan edilmesi|Halifeliğin kaldırılması|İzmir İktisat Kongresi|İki ayrı hükümetin davet edilmesi saltanatın kaldırılmasını hızlandırdı.
13|24|Saltanat tarihi|Saltanat hangi tarihte kaldırılmıştır?|1 Kasım 1922|29 Ekim 1923|3 Mart 1924|13 Ekim 1923|TBMM saltanatı 1 Kasım 1922’de kaldırdı.
13|24|Başkent|Ankara’nın başkent ilan edilme tarihi hangisidir?|13 Ekim 1923|29 Ekim 1923|23 Nisan 1920|1 Kasım 1922|Ankara 13 Ekim 1923’te başkent oldu.
13|24|İlk hükümet|Cumhuriyetin ilanından sonra kurulan ilk hükümetin başbakanı kimdir?|İsmet Paşa|Fethi Bey|Rauf Bey|Kazım Karabekir|İlk başbakan İsmet Paşa’dır.
13|24|3 Mart|Aşağıdakilerden hangisi 3 Mart 1924’te gerçekleşmemiştir?|Saltanatın kaldırılması|Halifeliğin kaldırılması|Tevhid-i Tedrisat Kanunu’nun kabulü|Erkân-ı Harbiye Vekâleti’nin kaldırılması|Saltanat 1 Kasım 1922’de kaldırılmıştı.
13|24|Diyanet|Şer’iye ve Evkaf Vekâleti kaldırılınca yerine hangi kurum kuruldu?|Diyanet İşleri Başkanlığı|Talim ve Terbiye Kurulu|Maarif Vekâleti|Vakıflar Bankası|Yerine Diyanet İşleri Başkanlığı kuruldu.
13|24|Erkân-ı Harbiye|Erkân-ı Harbiye Vekâleti’nin kaldırılmasıyla ne amaçlanmıştır?|Ordunun siyasetten uzak tutulması|Ordunun küçültülmesi|Halifeliğin güçlendirilmesi|Eğitimin birleştirilmesi|Genelkurmay başkanı bakanlar kurulundan çıkarıldı ve ordu siyasetten ayrıldı.
13|24|1924 Anayasası|1924 Anayasası’ndan "devletin dini İslam’dır" ifadesi hangi yıl çıkarılmıştır?|1928|1924|1934|1937|Bu ifade 1928’de çıkarıldı.
13|24|Laiklik|Laiklik ilkesi hangi yıl anayasaya girmiştir?|1937|1924|1928|1934|1937’de altı ilke ile birlikte laiklik de anayasaya girdi.
13|24|Kadın hakları|Türk kadınına siyasi hakların verilme sırası hangi seçenekte doğrudur?|Belediye, muhtarlık, milletvekilliği|Milletvekilliği, belediye, muhtarlık|Muhtarlık, belediye, milletvekilliği|Belediye, milletvekilliği, muhtarlık|1930 belediye, 1933 muhtarlık, 1934 milletvekilliği.
`;
