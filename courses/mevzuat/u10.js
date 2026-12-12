// Ünite 10 · 5442 sayılı İl İdaresi Kanunu.

export const unit = {
  n: 10,
  title: '5442 İl İdaresi Kanunu',
  short: 'Vali ve kaymakam',
  color: '#4A6B8A',
  e: '🗺️',
  cards: [
    { id: 'm10-bolum', e: '🧭', t: 'Türkiye nasıl bölünür?', p: 1,
      s: ['**Madde 1**: Türkiye merkezî idare bakımından illere bölünür.',
          'İller **ilçelere**, ilçeler de **bucaklara** bölünür.',
          'Bölünmede coğrafya, iktisadi şartlar ve kamu hizmetinin gerekleri dikkate alınır.'],
      q: '5442’ye göre ilçeler hangi birimlere bölünür?', a: 'Bucaklara',
      h: 'İl, ilçe, bucak.' },
    { id: 'm10-kurulus', e: '🏗️', t: 'İl ve ilçe nasıl kurulur?', p: 1,
      s: ['**Madde 2**: İl ve ilçe kurmak ya da kaldırmak **kanunla** olur.',
          'Merkezini belirlemek ve adını değiştirmek de kanunla olur.',
          'Bir ilçeyi başka bir ile bağlamak da kanunla olur.',
          'Bucak kurmak ve sınır değiştirmek ise kanun gerektirmez.'],
      q: '5442’ye göre yeni bir il nasıl kurulur?', a: 'Kanunla',
      h: 'İl ve ilçe = kanun.' },
    { id: 'm10-vali', e: '🎖️', t: 'Vali kimdir?', p: 3,
      s: ['**Madde 9**: Vali ilde **Cumhurbaşkanının temsilcisidir**.',
          'Vali aynı zamanda idari yürütme vasıtasıdır.',
          'Vali ilin genel idaresinden Cumhurbaşkanına karşı sorumludur.',
          'Bakanlar kendi işleri için valilere doğrudan emir verebilir.'],
      q: '5442’ye göre vali ilde kimin temsilcisidir?', a: 'Cumhurbaşkanının',
      h: 'Vali = Cumhurbaşkanının ildeki temsilcisi.' },
    { id: 'm10-amir', e: '👑', t: 'Valinin amirliği', p: 9,
      s: ['**Madde 13**: Vali, ildeki bakanlık teşkilatında çalışan bütün memurların **en büyük amiridir**.',
          'Adli ve askeri daireler bunun dışındadır.',
          'Vali memurların çalışmalarını gözetir ve denetler.',
          'İl millî eğitim müdürü bir **il idare şube başkanıdır**. Valiye bağlı çalışır.'],
      q: '5442’ye göre ildeki bakanlık memurlarının en büyük amiri kimdir?', a: 'Vali',
      h: 'İlde en büyük amir vali.' },
    { id: 'm10-kaymakam', e: '🏛️', t: 'Kaymakam', p: 13,
      s: ['**Madde 31**: Kaymakam ilçede mevzuatın uygulanmasını sağlar.',
          'Kaymakam **valinin emirlerini** yürütmekle ödevlidir.',
          'Vali ilçeye ait işleri doğrudan **kaymakama** yazar.',
          'Madde 37 ve sonrası kaymakam ile ilçe idare şube başkanlarının ilişkisini düzenler.'],
      q: '5442’ye göre vali ilçeye ait işleri kime yazar?', a: 'Doğrudan kaymakama',
      h: 'Vali yazar, kaymakam yürütür.' },
  ],
};

export const rows = `
10|1|Bölünme|5442 sayılı Kanun’a göre Türkiye merkezî idare kuruluşu bakımından nasıl bölünmüştür?|İllere, iller ilçelere, ilçeler bucaklara|Bölgelere, bölgeler illere|İllere, iller belediyelere|İllere, iller mahallelere|Madde 1’e göre Türkiye illere, iller ilçelere ve ilçeler bucaklara bölünmüştür.
10|1|Kuruluş|5442 sayılı Kanun’a göre il ve ilçe kurulması ve kaldırılması nasıl yapılır?|Kanunla|Cumhurbaşkanı kararıyla|İçişleri Bakanlığı onayıyla|Valilik kararıyla|Madde 2/A’ya göre il ve ilçe kurulması ve kaldırılması kanunla yapılır.
10|1|Kanun gerektirmeyen|5442 sayılı Kanun’a göre aşağıdakilerden hangisi kanunla yapılmaz?|Bucak kurulması|İl kurulması|İlçe kaldırılması|Bir ilçenin başka bir ile bağlanması|Madde 2/B’ye göre bucak kurulması ve sınır değişiklikleri kanun dışındaki usulle yapılır.
10|3|Vali|5442 sayılı Kanun’a göre vali ilde kimin temsilcisi ve idari yürütme vasıtasıdır?|Cumhurbaşkanının|İçişleri Bakanının|TBMM’nin|Bakanlar Kurulunun|Madde 9’a göre vali ilde Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır.
10|3|Sorumluluk|5442 sayılı Kanun’a göre valiler ilin genel idaresinden kime karşı sorumludur?|Cumhurbaşkanına|TBMM’ye|İçişleri Bakanına|Danıştay’a|Madde 9/A’ya göre valiler ilin genel idaresinden Cumhurbaşkanına karşı sorumludur.
10|9|En büyük amir|5442 sayılı Kanun’a göre ildeki bakanlık ve genel müdürlük teşkilatında çalışan memurların (adli ve askeri daireler hariç) en büyük amiri kimdir?|Vali|İl müdürü|Bakan|Kaymakam|Madde 13’e göre vali bu memurların en büyük amiridir.
10|13|Kaymakam|5442 sayılı Kanun’a göre kaymakam kimin talimat ve emirlerini yürütmekle ödevlidir?|Valinin|Bakanın|Belediye başkanının|İl genel meclisinin|Madde 31/A’ya göre kaymakam valinin talimat ve emirlerini yürütür.
10|13|Yazışma|5442 sayılı Kanun’a göre valiler ilçeye ait işleri kime yazar?|Doğrudan kaymakama|İlçe şube başkanlarına|Belediye başkanına|Muhtarlara|Madde 31/B’ye göre valiler ilçeye ait bütün işleri doğrudan doğruya kaymakama yazar.
`;
