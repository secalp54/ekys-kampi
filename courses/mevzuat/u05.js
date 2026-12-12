// Ünite 5 · T.C. Anayasası: eğitim ve kamu görevlisiyle ilgili maddeler.

export const unit = {
  n: 5,
  title: 'Anayasa',
  short: 'Eğitim hakkı, idare, memur',
  color: '#C0392B',
  e: '🇹🇷',
  cards: [
    { id: 'm5-degismez', e: '🔒', t: 'Değiştirilemeyen maddeler', p: 2,
      s: ['**Madde 4** bazı hükümlerin değiştirilemeyeceğini söyler.',
          'Madde 1: Devletin şekli **Cumhuriyettir**.',
          'Madde 2: Cumhuriyetin nitelikleri.',
          'Madde 3: Devletin bütünlüğü, dili, bayrağı, marşı ve başkenti.',
          'Bu üç madde değiştirilemez, değiştirilmesi **teklif bile edilemez**.'],
      q: 'Anayasa’ya göre değiştirilmesi teklif dahi edilemeyen maddeler hangileridir?', a: 'İlk üç madde (md. 1, 2, 3)',
      h: '1-2-3 kilitli. Kilidi tutan madde 4.' },
    { id: 'm5-din', e: '📿', t: 'Din kültürü dersi', p: 8,
      s: ['**Madde 24** din ve vicdan hürriyetini düzenler.',
          'Kimse ibadete ya da dini törene katılmaya zorlanamaz.',
          'Din ve ahlak eğitimi Devletin gözetim ve denetimi altında yapılır.',
          '**Din kültürü ve ahlak öğretimi** ilk ve ortaöğretimde **zorunlu** derslerdendir.'],
      q: 'Din kültürü ve ahlak öğretiminin zorunlu ders olduğu Anayasa’nın hangi maddesindedir?', a: 'Madde 24',
      h: '24 = din ve vicdan.' },
    { id: 'm5-egitim', e: '📚', t: 'Eğitim ve öğrenim hakkı', p: 14,
      s: ['**Madde 42** eğitimle ilgili en önemli maddedir.',
          'Kimse eğitim ve öğrenim hakkından yoksun bırakılamaz.',
          'Eğitim, Atatürk ilkeleri doğrultusunda ve **Devletin gözetim ve denetimi** altında yapılır.',
          'İlköğretim herkes için **zorunludur**.',
          'Devlet okullarında parasızdır.'],
      q: 'Eğitim ve öğrenim hakkı Anayasa’nın kaçıncı maddesindedir?', a: 'Madde 42',
      h: '42 = eğitim. Zorunlu ve parasız ilköğretim.' },
    { id: 'm5-haklar', e: '✊', t: 'Sendika, kamu hizmeti, dilekçe', p: 16,
      s: ['**Madde 51**: Sendika kurma hakkı. 4688 bu maddeye dayanır.',
          '**Madde 53**: Toplu sözleşme hakkı.',
          '**Madde 70**: Her Türk kamu hizmetine girme hakkına sahiptir.',
          '**Madde 74**: Dilekçe, bilgi edinme ve kamu denetçisine başvurma hakkı.'],
      q: 'Dilekçe hakkı Anayasa’nın kaçıncı maddesindedir?', a: 'Madde 74',
      h: '51 sendika, 53 sözleşme, 70 kamu hizmeti, 74 dilekçe.' },
    { id: 'm5-dilekce', e: '✉️', t: 'Dilekçe hakkı kimlerin?', p: 23,
      s: ['Madde 74’e göre vatandaşlar dilekçe verebilir.',
          'Türkiye’de oturan yabancılar da verebilir. Ama **karşılıklılık** şartı vardır.',
          'Başvuru yetkili makamlara ve **TBMM**’ye yazıyla yapılır.',
          'Kişiyi ilgilendiren başvurunun sonucu gecikmeden yazıyla bildirilir.'],
      q: 'Türkiye’de oturan yabancılar dilekçe hakkını hangi şartla kullanır?', a: 'Karşılıklılık esası gözetilerek',
      h: 'Yabancı = karşılıklılık şartı.' },
    { id: 'm5-idare', e: '🏛️', t: 'İdarenin yapısı', p: 40,
      s: ['**Madde 123**: İdare bir bütündür ve kanunla düzenlenir.',
          'İdare **merkezden yönetim** ve yerinden yönetim esasına dayanır.',
          '**Madde 126**: Türkiye illere, iller diğer kademeli bölümlere ayrılır.',
          'İllerin idaresi **yetki genişliği** esasına dayanır. 5442 bu maddeyle bağlantılıdır.'],
      q: 'Anayasa’ya göre illerin idaresi hangi esasa dayanır?', a: 'Yetki genişliği',
      h: 'İl = yetki genişliği. Belediye = yerinden yönetim.' },
    { id: 'm5-memur', e: '🪪', t: 'Memurların ödevleri', p: 42,
      s: ['**Madde 128**: Memurların nitelikleri ve hakları kanunla düzenlenir.',
          '**Madde 129**: Memur Anayasa ve kanunlara sadık kalır.',
          '**Savunma hakkı** tanınmadan disiplin cezası verilemez.',
          'Disiplin kararları yargı denetimi dışında bırakılamaz.'],
      q: 'Anayasa’ya göre savunma hakkı tanınmadan disiplin cezası verilemeyeceği hangi maddededir?', a: 'Madde 129',
      h: '129 = savunma. 657’de aynı kural md. 130.' },
    { id: 'm5-emir', e: '🛑', t: 'Kanunsuz emir', p: 46,
      s: ['**Madde 137**: Kamu görevlisi hukuka aykırı emri yerine getirmez.',
          'Aykırılığı emri verene bildirir.',
          'Üst emrinde ısrar eder ve emri **yazıyla** yenilerse emir yerine getirilir.',
          'Bu durumda emri yerine getiren sorumlu olmaz.',
          'Konusu suç olan emir **hiçbir şekilde** yerine getirilmez.'],
      q: 'Anayasa’da kanunsuz emir hangi maddededir?', a: 'Madde 137',
      h: '137 = kanunsuz emir. 657’de karşılığı md. 11.' },
  ],
};

export const rows = `
5|2|Değiştirilemez|Anayasa’nın 4. maddesine göre aşağıdakilerden hangisi değiştirilemez ve değiştirilmesi teklif edilemez?|Cumhuriyetin nitelikleri|Eğitim ve öğrenim hakkı|Sendika kurma hakkı|İllerin idaresi|Madde 4’e göre madde 1, 2 ve 3 değiştirilemez. Cumhuriyetin nitelikleri madde 2’dedir.
5|8|Din kültürü|Din kültürü ve ahlak öğretiminin ilk ve ortaöğretim kurumlarında zorunlu dersler arasında yer alacağı Anayasa’nın hangi maddesinde düzenlenmiştir?|24|42|10|130|Madde 24 din ve vicdan hürriyetini düzenler ve bu hükmü içerir.
5|14|Eğitim hakkı|Anayasa’ya göre eğitim ve öğrenim hakkı hangi maddede düzenlenmiştir?|42|24|51|70|Eğitim ve öğrenim hakkı ve ödevi madde 42’dedir.
5|14|Eğitim esasları|Anayasa’nın 42. maddesine göre eğitim ve öğretim nasıl yapılır?|Atatürk ilkeleri doğrultusunda, Devletin gözetim ve denetimi altında|Yalnızca devlet okullarında|Valiliklerin denetiminde|Ailenin tercihine göre serbestçe|Madde 42 eğitimin Atatürk ilkeleri ve inkılapları doğrultusunda, Devletin gözetim ve denetimi altında yapılacağını söyler.
5|14|Zorunlu ilköğretim|Anayasa’ya göre ilköğretim için hangisi doğrudur?|Kız ve erkek bütün vatandaşlar için zorunlu, Devlet okullarında parasızdır|İsteğe bağlı ve parasızdır|Zorunlu ama ücretlidir|Yalnızca 6–10 yaş için zorunludur|Madde 42 bu hükmü içerir.
5|16|Sendika|Kamu görevlilerinin sendika kurma hakkının Anayasal dayanağı hangi maddedir?|51|53|70|74|Madde 51 sendika kurma hakkını düzenler. Madde 53 toplu sözleşme hakkıdır.
5|23|Kamu hizmeti|"Her Türk, kamu hizmetlerine girme hakkına sahiptir." hükmü Anayasa’nın hangi maddesindedir?|70|51|128|129|Madde 70 kamu hizmetine girme hakkını düzenler.
5|23|Dilekçe|Anayasa’ya göre Türkiye’de ikamet eden yabancılar dilekçe hakkını hangi şartla kullanabilir?|Karşılıklılık esası gözetilmek kaydıyla|Oturma izni beş yılı geçmişse|Yalnızca TBMM’ye başvurarak|Bu hakkı kullanamazlar|Madde 74’e göre karşılıklılık esası gözetilmek kaydıyla bu haktan yararlanırlar.
5|40|İdare|Anayasa’ya göre idarenin kuruluş ve görevleri hangi esaslara dayanır?|Merkezden yönetim ve yerinden yönetim|Yetki devri ve hiyerarşi|Vesayet ve denetim|Yerel özerklik|Madde 123’e göre idarenin kuruluş ve görevleri merkezden yönetim ve yerinden yönetim esaslarına dayanır.
5|41|Yetki genişliği|Anayasa’ya göre illerin idaresi hangi esasa dayanır?|Yetki genişliği|Yerinden yönetim|Yetki devri|İdari vesayet|Madde 126’ya göre illerin idaresi yetki genişliği esasına dayanır.
5|42|Savunma hakkı|Anayasa’ya göre savunma hakkı tanınmadan disiplin cezası verilemeyeceği hükmü hangi maddededir?|129|128|130|137|Madde 129 memurların ödev ve sorumluluklarını ve savunma hakkını düzenler.
5|42|Yargı denetimi|Anayasa’ya göre memurlara verilen disiplin kararları için hangisi doğrudur?|Yargı denetimi dışında bırakılamaz|Uyarma ve kınama yargı denetimi dışındadır|Yalnızca idari itiraza açıktır|Kesindir|Madde 129’a göre disiplin kararları yargı denetimi dışında bırakılamaz.
5|46|Kanunsuz emir|Anayasa’ya göre üst, hukuka aykırı emrinde ısrar eder ve emri yazıyla yenilerse ne olur?|Emir yerine getirilir ve yerine getiren sorumlu olmaz|Emir yine yerine getirilmez|Emir yerine getirilir ve sorumluluk yerine getirene aittir|Emir mahkeme onayıyla yerine getirilir|Madde 137’ye göre bu hâlde emir yerine getirilir ve emri yerine getiren sorumlu olmaz. Konusu suç olan emir ise hiçbir şekilde yerine getirilmez.
`;
