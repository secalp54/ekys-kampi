// Ünite 14 · Hukuk, eğitim ve kültür alanında inkılaplar.
// Kapsam: öğretim programı kazanım 3.3, 3.4 ve 2.5/d (program PDF s. 24).

export const unit = {
  n: 14,
  title: 'Hukuk, eğitim ve kültür',
  short: 'Medeni Kanun, harf, okul',
  color: '#2E7D5B',
  e: '📚',
  cards: [
    { id: 'i14-hukuk', e: '⚖️', t: 'Hukukta birlik', p: 24,
      s: ['Osmanlı’da din kurallarına dayanan hukuk ile Batı’dan alınan hukuk **yan yana** uygulanıyordu.',
          'Bu durum **hukuk birliğini** bozuyordu.',
          'Cumhuriyet çağdaş kanunlar çıkararak tek bir hukuk düzeni kurdu.',
          'Kanunlar farklı ülkelerden uyarlandı.'],
      q: 'Hukuk alanındaki inkılapların temel amacı nedir?', a: 'Hukuk birliğini sağlamak ve çağdaş bir hukuk düzeni kurmak',
      h: 'İki hukuk yerine tek hukuk.' },
    { id: 'i14-medeni', e: '💍', t: 'Türk Medeni Kanunu', p: 24,
      s: ['**Türk Medeni Kanunu** 17 Şubat 1926’da kabul edildi. 4 Ekim 1926’da yürürlüğe girdi.',
          'Kanun **İsviçre**’den uyarlandı.',
          'Resmî nikâh zorunlu oldu. Birden fazla eşle evlilik yasaklandı.',
          'Kadın ve erkek miras, boşanma ve tanıklıkta **eşit** oldu.'],
      q: 'Türk Medeni Kanunu hangi ülkeden uyarlandı?', a: 'İsviçre',
      h: 'Medeni İsviçre. Ceza İtalya. Ticaret Almanya.',
      x: ['✅ **Medeni Kanun** ve Borçlar Kanunu İsviçre’den alındı.',
          '✅ **Ceza Kanunu** İtalya’dan, Ticaret Kanunu Almanya’dan alındı.'] },
    { id: 'i14-maarif', e: '🏫', t: 'Maarif Kongresi', p: 23,
      s: ['**Maarif Kongresi** 15 Temmuz 1921’de Ankara’da toplandı.',
          'O sırada Yunan ordusu Sakarya’ya doğru ilerliyordu.',
          'Mustafa Kemal cepheden gelip kongreyi kendisi açtı.',
          'Kongre, savaşın içinde bile **millî eğitim** davasının önemini gösterdi.'],
      q: 'Maarif Kongresi hangi tarihte toplandı?', a: '15 Temmuz 1921',
      h: 'Savaş sürerken eğitim kongresi: 1921.' },
    { id: 'i14-tevhid', e: '🧩', t: 'Tevhid-i Tedrisat', p: 24,
      s: ['**Tevhid-i Tedrisat**, öğretimin birleştirilmesi demektir.',
          '**3 Mart 1924**’te kabul edildi.',
          'Bütün okullar **Maarif Vekâleti**ne, yani Eğitim Bakanlığına bağlandı.',
          'Medreseler kapatıldı. Eğitimde birlik sağlandı.'],
      q: 'Tevhid-i Tedrisat Kanunu ile bütün okullar nereye bağlandı?', a: 'Maarif Vekâletine',
      h: 'Tevhid = birleştirme. Tedrisat = öğretim.' },
    { id: 'i14-harf', e: '🔤', t: 'Harf İnkılabı ve Millet Mektepleri', p: 24,
      s: ['**1 Kasım 1928**’de yeni Türk harfleri kabul edildi.',
          'Arap harfleri Türkçenin seslerini iyi göstermiyordu. Okuma yazma oranı çok düşüktü.',
          '**Millet Mektepleri** 1 Ocak 1929’da açıldı.',
          'Burada yetişkinlere yeni harflerle okuma yazma öğretildi.',
          'Mustafa Kemal bu okulların **Başöğretmeni** oldu.'],
      q: 'Yeni Türk harfleri hangi tarihte kabul edildi?', a: '1 Kasım 1928',
      h: '1 Kasım 1928 harf. 1 Ocak 1929 Millet Mektepleri.' },
    { id: 'i14-kurum', e: '🏛️', t: 'Türk Tarih ve Türk Dil Kurumu', p: 24,
      s: ['**1931**’de Türk Tarihi Tetkik Cemiyeti kuruldu. Bugünkü adı **Türk Tarih Kurumu**dur.',
          'Amaç Türk tarihini bilimsel olarak araştırmaktı.',
          '**1932**’de Türk Dili Tetkik Cemiyeti kuruldu. Bugünkü adı **Türk Dil Kurumu**dur.',
          'Amaç Türkçeyi yabancı kelimelerden arındırmak ve geliştirmekti.'],
      q: 'Türk Dil Kurumu hangi yıl kuruldu?', a: '1932',
      h: 'Önce tarih 1931, sonra dil 1932.' },
    { id: 'i14-universite', e: '🎓', t: '1933 Üniversite Reformu', p: 24,
      s: ['Darülfünun, yani eski İstanbul üniversitesi, çağın gerisinde kalmıştı.',
          '**1933**’te Darülfünun kapatıldı. Yerine **İstanbul Üniversitesi** kuruldu.',
          'Almanya’dan kaçan birçok bilim insanı bu üniversitede görev aldı.',
          'Reform Atatürk’ün bilime verdiği önemi gösterir.'],
      q: '1933 Üniversite Reformu ile hangi kurum kapatıldı?', a: 'Darülfünun',
      h: 'Darülfünun kapandı, İstanbul Üniversitesi açıldı.' },
    { id: 'i14-sanat', e: '🎨', t: 'Sanat ve spor', p: 24,
      s: ['Atatürk güzel sanatlara ve spora büyük önem verdi.',
          'Ankara’da **Musiki Muallim Mektebi** açıldı. Müzik öğretmeni yetiştirdi.',
          'Resim ve heykel sergileri desteklendi. Şehirlere Atatürk anıtları dikildi.',
          '**Halkevleri** 1932’de açıldı. Kültür ve sanatı halka yaydı.'],
      q: 'Kültür ve sanatı halka yaymak için 1932’de açılan kurum hangisidir?', a: 'Halkevleri',
      h: 'Halkevi = herkesin kültür evi.' },
  ],
};

export const rows = `
14|24|Hukuk birliği|Cumhuriyet döneminde hukuk alanında yapılan düzenlemelerin temel amacı nedir?|Hukuk birliğini sağlamak|Osmanlı hukukunu korumak|Yalnızca ticareti düzenlemek|Yerel hukukları güçlendirmek|Farklı hukuk sistemlerinin yan yana uygulanmasına son verilerek hukuk birliği sağlandı.
14|24|Medeni Kanun|Türk Medeni Kanunu hangi ülkenin medeni kanunundan uyarlanmıştır?|İsviçre|Fransa|İtalya|Almanya|Medeni Kanun İsviçre’den uyarlandı.
14|24|Ceza Kanunu|1926’da kabul edilen Türk Ceza Kanunu hangi ülkeden uyarlanmıştır?|İtalya|İsviçre|Almanya|Fransa|Ceza Kanunu İtalya’dan uyarlandı.
14|24|Medeni Kanun etkisi|Aşağıdakilerden hangisi Türk Medeni Kanunu’nun sonuçlarından biri değildir?|Kadınlara milletvekili seçilme hakkı verilmesi|Resmî nikâhın zorunlu olması|Birden fazla eşle evliliğin yasaklanması|Kadın ve erkeğin mirasta eşit olması|Kadınlara milletvekilliği hakkı 1934’te ayrı bir düzenlemeyle verildi.
14|23|Maarif Kongresi|Millî Mücadele sürerken eğitim sorunlarını görüşmek için toplanan kongre hangisidir?|Maarif Kongresi|İzmir İktisat Kongresi|Sivas Kongresi|Türk Tarih Kongresi|Maarif Kongresi 15 Temmuz 1921’de Ankara’da toplandı.
14|24|Tevhid-i Tedrisat|Tevhid-i Tedrisat Kanunu ile ne sağlanmıştır?|Bütün okullar Maarif Vekâletine bağlanarak öğretim birleştirilmiştir|Yeni harfler kabul edilmiştir|Üniversite reformu yapılmıştır|Karma eğitime geçilmiştir|Kanun bütün okulları Maarif Vekâletine bağladı.
14|24|Harf İnkılabı|Yeni Türk harfleri hangi tarihte kabul edilmiştir?|1 Kasım 1928|3 Mart 1924|1 Ocak 1929|29 Ekim 1923|Harf İnkılabı 1 Kasım 1928’de kabul edildi.
14|24|Millet Mektepleri|Yetişkinlere yeni harflerle okuma yazma öğretmek için açılan kurum hangisidir?|Millet Mektepleri|Halkevleri|Köy Enstitüleri|Darülfünun|Millet Mektepleri 1 Ocak 1929’da açıldı.
14|24|Başöğretmen|Mustafa Kemal hangi kurumların "Başöğretmeni" olmuştur?|Millet Mektepleri|Halkevleri|Musiki Muallim Mektebi|Harp Akademisi|Millet Mekteplerinin Başöğretmeni Mustafa Kemal’dir.
14|24|TTK|Türk Tarihi Tetkik Cemiyeti hangi yıl kurulmuştur?|1931|1928|1932|1933|Türk Tarih Kurumu’nun ilk adı olan bu cemiyet 1931’de kuruldu.
14|24|TDK|Türkçeyi yabancı kelimelerden arındırmak ve geliştirmek amacıyla 1932’de kurulan kurum hangisidir?|Türk Dili Tetkik Cemiyeti|Türk Tarihi Tetkik Cemiyeti|Halkevleri|Darülfünun|Bugünkü Türk Dil Kurumu 1932’de bu adla kuruldu.
14|24|Üniversite|1933 Üniversite Reformu ile kapatılan kurumun yerine hangisi kurulmuştur?|İstanbul Üniversitesi|Ankara Üniversitesi|Ankara Hukuk Mektebi|Gazi Eğitim Enstitüsü|Darülfünun kapatıldı, yerine İstanbul Üniversitesi kuruldu.
14|24|Halkevleri|Halkevleri hangi yıl açılmıştır?|1932|1928|1924|1937|Halkevleri 1932’de açıldı.
14|24|Müzik eğitimi|Cumhuriyetin ilk yıllarında ortaokul ve liselere müzik öğretmeni yetiştirmek için Ankara’da hangi okul açılmıştır?|Musiki Muallim Mektebi|Millet Mektepleri|Mülkiye Mektebi|Hukuk Mektebi|Musiki Muallim Mektebi 1924 yılında müzik öğretmenleri yetiştirmek üzere açıldı.
`;
