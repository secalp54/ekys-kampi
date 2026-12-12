// Ünite 8 · 1 sayılı Cumhurbaşkanlığı Kararnamesi, 11. bölüm: Millî Eğitim Bakanlığı (md. 301–335).
// "p" = 05a dosyasının sayfası (tam metnin 162–175. sayfaları).

export const unit = {
  n: 8,
  title: '1 sayılı CBK: MEB teşkilatı',
  short: 'Bakanlığın yapısı',
  color: '#3A6EA5',
  e: '🏢',
  cards: [
    { id: 'm8-kapsam', e: '📍', t: 'Sınava giren kısım', p: 1,
      s: ['1 sayılı Cumhurbaşkanlığı Kararnamesi çok uzundur.',
          'Sınava yalnızca **11. bölüm** girer. Bu bölüm Millî Eğitim Bakanlığıdır.',
          'Maddeler **301 ile 335** arasındadır.',
          '**Madde 301** Bakanlığın görev ve yetkilerini sayar.'],
      q: '1 sayılı CBK’nın hangi bölümü EKYS kapsamındadır?', a: '11. bölüm, Millî Eğitim Bakanlığı (md. 301–335)',
      h: '11. bölüm, 301’den başlar.' },
    { id: 'm8-teskilat', e: '🏗️', t: 'Üç teşkilat', p: 2,
      s: ['**Madde 302**: Bakanlık üç teşkilattan oluşur.',
          '**Merkez** teşkilatı.',
          '**Taşra** teşkilatı.',
          'Yurt dışı teşkilatı.'],
      q: 'MEB hangi teşkilatlardan oluşur?', a: 'Merkez, taşra ve yurt dışı teşkilatı',
      h: 'Merkez, taşra, yurt dışı.' },
    { id: 'm8-birim', e: '🗃️', t: 'Hizmet birimleri', p: 2,
      s: ['**Madde 303** Bakanlığın hizmet birimlerini sayar.',
          'Örnekler: Temel Eğitim, Ortaöğretim, Meslekî ve Teknik Eğitim Genel Müdürlükleri.',
          'Din Öğretimi, Özel Eğitim ve Rehberlik, Hayat Boyu Öğrenme Genel Müdürlükleri.',
          'Ayrıca **Talim ve Terbiye Kurulu**, Teftiş Kurulu ve Strateji Geliştirme Başkanlıkları.'],
      q: 'MEB’in hizmet birimleri hangi maddede sayılır?', a: 'Madde 303',
      h: '303 = birim listesi.' },
    { id: 'm8-mulga', e: '🆕', t: '🆕 Kaldırılan genel müdürlük', p: 2,
      s: ['**Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü** kaldırıldı.',
          'Bu değişiklik 28 Aralık 2024 tarihli Resmî Gazete’de yayımlandı.',
          'Madde 303’ün ğ bendi ve **madde 312** mülga oldu.',
          'Yeni olduğu için soru olarak sorulmaya elverişlidir.'],
      q: 'Aralık 2024’te kaldırılan MEB genel müdürlüğü hangisidir?', a: 'Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü',
      h: 'Kaldırılan: Öğretmen Yetiştirme. Madde 312 boş.' },
    { id: 'm8-ttk', e: '📘', t: 'Talim ve Terbiye Kurulu', p: 9,
      s: ['**Madde 319**: Talim ve Terbiye Kurulu, Bakanlığın **bilimsel danışma ve inceleme** organıdır.',
          'Eğitim programlarını ve ders kitaplarını hazırlatır ve inceler.',
          'Görüşünü Bakana sunar.',
          'Yurt dışı diplomalarının denkliğine ilişkin ilke kararlarını da Bakanın onayına sunar.'],
      q: 'MEB’in bilimsel danışma ve inceleme organı hangisidir?', a: 'Talim ve Terbiye Kurulu Başkanlığı',
      h: 'TTK = programın ve kitabın bekçisi.' },
    { id: 'm8-tasra', e: '🗺️', t: 'Taşra teşkilatı', p: 12,
      s: ['**Madde 327**: Bakanlık taşra teşkilatı kurmaya yetkilidir.',
          'Her **ilde ve ilçede** bir millî eğitim müdürlüğü kurulur.',
          'İlçe müdürlüğü il millî eğitim müdürlüğüne karşı da **sorumludur**.',
          'Müdürlükler nüfusa ve öğrenci sayısına göre farklı tiplerde kurulabilir.'],
      q: 'İlçe millî eğitim müdürlükleri kime karşı da sorumludur?', a: 'İl millî eğitim müdürlüklerine',
      h: 'Her il ve ilçede bir müdürlük.' },
    { id: 'm8-ders', e: '🕘', t: 'Öğretmenin ders yükü', p: 13,
      s: ['**Madde 334**: Öğretmenin aylık karşılığı okutacağı dersleri Bakanlık belirler.',
          'Bu belirleme **yönetmelikle** yapılır.',
          'Dersler öğretmenin alanına göre belirlenir.'],
      q: 'Öğretmenlerin aylık karşılığı okutacağı dersler nasıl belirlenir?', a: 'Bakanlıkça yürürlüğe konulan yönetmelikle',
      h: 'Maaş karşılığı ders = Bakanlık yönetmeliği.' },
  ],
};

export const rows = `
8|1|Kapsam|EKYS mevzuat listesinde 1 sayılı Cumhurbaşkanlığı Kararnamesi’nin hangi kısmı yer alır?|On birinci bölüm (Millî Eğitim Bakanlığı)|Tamamı|Birinci bölüm (Cumhurbaşkanlığı)|Üçüncü bölüm (Aile ve Sosyal Hizmetler)|Yönetici Görevlendirme Yönetmeliği md. 12’ye göre yalnızca on birinci bölüm kapsamdadır.
8|2|Teşkilat|1 sayılı CBK’ya göre Millî Eğitim Bakanlığı hangi teşkilatlardan oluşur?|Merkez, taşra ve yurt dışı|Merkez ve taşra|Merkez, bölge ve taşra|Merkez, il ve okul|Madde 302’ye göre Bakanlık merkez, taşra ve yurt dışı teşkilatından oluşur.
8|2|Mülga birim|28 Aralık 2024 tarihli değişiklikle MEB’in hangi genel müdürlüğü kaldırılmıştır?|Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü|Temel Eğitim Genel Müdürlüğü|Hayat Boyu Öğrenme Genel Müdürlüğü|Yenilik ve Eğitim Teknolojileri Genel Müdürlüğü|Madde 303/ğ ve madde 312 bu tarihte mülga olmuştur.
8|2|Hizmet birimi|Aşağıdakilerden hangisi 1 sayılı CBK md. 303’e göre MEB’in hizmet birimlerinden biridir?|Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü|Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü|Yükseköğretim Kurulu|Eğitim Araştırma ve Geliştirme Dairesi Başkanlığı|Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü (h) bendindedir. Öğretmen Yetiştirme GM kaldırılmıştır.
8|9|TTK|1 sayılı CBK’ya göre Millî Eğitim Bakanlığının bilimsel danışma ve inceleme organı hangisidir?|Talim ve Terbiye Kurulu Başkanlığı|Teftiş Kurulu Başkanlığı|Strateji Geliştirme Başkanlığı|Millî Eğitim Şûrası|Madde 319’a göre Talim ve Terbiye Kurulu Başkanlığı bu organdır.
8|9|TTK görevi|Eğitim ve öğretim plan ve programlarını, ders kitaplarını hazırlatmak ve incelemek hangi birimin görevidir?|Talim ve Terbiye Kurulu|Temel Eğitim Genel Müdürlüğü|Teftiş Kurulu|Personel Genel Müdürlüğü|Madde 319’a göre bu görev Talim ve Terbiye Kuruluna aittir.
8|12|Taşra|1 sayılı CBK’ya göre millî eğitim müdürlükleri nerelerde kurulur?|Her ilde ve ilçede|Yalnızca illerde|Bölge merkezlerinde|Nüfusu 100.000’i geçen ilçelerde|Madde 327’ye göre her ilde ve ilçede bir millî eğitim müdürlüğü kurulur.
8|12|İlçe sorumluluğu|1 sayılı CBK’ya göre ilçe millî eğitim müdürlükleri görev ve hizmetleri yürütürken kime karşı da sorumludur?|İl millî eğitim müdürlüklerine|Kaymakamlığa bağlı belediyeye|Bakanlık müfettişlerine|Okul aile birliklerine|Madde 327’ye göre ilçe müdürlükleri il millî eğitim müdürlüklerine karşı da sorumludur.
8|13|Ders yükü|1 sayılı CBK’ya göre öğretmenlerin alanlarına göre aylık karşılığı okutacağı dersler nasıl belirlenir?|Bakanlık tarafından yürürlüğe konulan yönetmelikle|Cumhurbaşkanı kararıyla|Valilik genelgesiyle|Okul müdürünün kararıyla|Madde 334’e göre bu dersler Bakanlık yönetmeliğiyle belirlenir.
`;
