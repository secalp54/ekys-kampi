// Ünite 11 · 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun.

export const unit = {
  n: 11,
  title: '3071 Dilekçe Hakkı Kanunu',
  short: 'Kısa ama sorulan kanun',
  color: '#C2683B',
  e: '✉️',
  cards: [
    { id: 'm11-kim', e: '🙋', t: 'Kim dilekçe verebilir?', p: 1,
      s: ['**Madde 3**: Türk vatandaşları dilek ve şikâyetleri için başvurabilir.',
          'Başvuru **TBMM**’ye ve yetkili makamlara **yazıyla** yapılır.',
          'Türkiye’de oturan yabancılar da başvurabilir.',
          'Yabancılar için iki şart vardır: **karşılıklılık** ve dilekçenin Türkçe olması.'],
      q: 'Türkiye’de oturan yabancıların dilekçe hakkı için iki şart nedir?', a: 'Karşılıklılık esası ve dilekçenin Türkçe yazılması',
      h: 'Yabancı = karşılıklılık + Türkçe.' },
    { id: 'm11-sart', e: '✍️', t: 'Dilekçede ne olmalı?', p: 1,
      s: ['**Madde 4** dilekçede bulunması zorunlu bilgileri sayar.',
          'Dilekçe sahibinin **adı-soyadı** ve imzası.',
          'İş ya da **ikamet adresi**.',
          'Bunlardan biri eksikse dilekçe incelenmez.'],
      q: 'Dilekçede bulunması zorunlu bilgiler nelerdir?', a: 'Ad-soyad, imza, iş veya ikamet adresi',
      h: 'Ad, imza, adres.',
      x: ['✅ Ad-soyad, imza ve ev adresi olan dilekçe **incelenir**.',
          '❌ İmzası olmayan dilekçe **incelenmez**.'] },
    { id: 'm11-hata', e: '↪️', t: 'Yanlış makama giden dilekçe', p: 1,
      s: ['**Madde 5**: Dilekçe konusuyla ilgisi olmayan bir makama verilebilir.',
          'Bu makam dilekçeyi **yetkili makama gönderir**.',
          'Dilekçe sahibine de bilgi verir.'],
      q: 'Yanlış makama verilen dilekçe için ne yapılır?', a: 'Yetkili makama gönderilir ve dilekçe sahibine bilgi verilir',
      h: 'Yanlış adres = doğru adrese yönlendir, sahibine haber ver.' },
    { id: 'm11-incelenmez', e: '🚫', t: 'İncelenmeyecek dilekçeler', p: 1,
      s: ['**Madde 6** üç tür dilekçenin incelenmeyeceğini söyler.',
          'Belli bir **konusu** olmayan dilekçeler.',
          '**Yargı mercilerinin** görevine giren konulardaki dilekçeler.',
          'Dördüncü maddedeki şartları taşımayan dilekçeler.'],
      q: 'Hangi dilekçeler incelenmez?', a: 'Konusu belli olmayanlar, yargının görevine girenler, md. 4 şartlarını taşımayanlar',
      h: 'Konusuz, yargıya ait, eksik bilgili.' },
    { id: 'm11-cevap', e: '⏱️', t: 'Cevap süresi', p: 2,
      s: ['**Madde 7**: Dilekçeye en geç **30 gün** içinde cevap verilir.',
          'Cevap **gerekçeli** olmalıdır.',
          'İş bitmediyse işlemin geldiği aşama bildirilir. Sonuç da ayrıca bildirilir.',
          '**Madde 8**: TBMM Dilekçe Komisyonu dilekçeyi 60 gün içinde sonuçlandırır.'],
      q: 'Yetkili makamlar dilekçeye en geç kaç gün içinde cevap verir?', a: '30 gün, gerekçeli olarak',
      h: 'Makam 30 gün. TBMM komisyonu 60 gün.' },
  ],
};

export const rows = `
11|1|Başvuru|3071 sayılı Kanun’a göre Türk vatandaşları dilek ve şikâyetleri hakkında nereye ve nasıl başvurabilir?|TBMM’ye ve yetkili makamlara yazıyla|Yalnızca valiliğe sözlü olarak|Yalnızca Cumhurbaşkanlığına elektronik olarak|Yalnızca mahkemelere|Madde 3’e göre başvuru TBMM’ye ve yetkili makamlara yazı ile yapılır.
11|1|Yabancılar|3071 sayılı Kanun’a göre Türkiye’de ikamet eden yabancılar dilekçe hakkından hangi şartlarla yararlanabilir?|Karşılıklılık esası gözetilmek ve dilekçe Türkçe yazılmak kaydıyla|Oturma izinleri beş yılı aşmışsa|Büyükelçilik onayıyla|Yararlanamazlar|Madde 3’e göre karşılıklılık esası ve Türkçe yazma şartıyla yararlanırlar.
11|1|Zorunlu bilgiler|3071 sayılı Kanun’a göre aşağıdakilerden hangisi dilekçede bulunması zorunlu bilgilerden biri değildir?|T.C. kimlik numarası|Ad-soyad|İmza|İş veya ikametgâh adresi|Madde 4’e göre zorunlu bilgiler ad-soyad, imza ve iş veya ikametgâh adresidir.
11|1|Yanlış makam|3071 sayılı Kanun’a göre konusuyla ilgili olmayan bir idari makama verilen dilekçe için ne yapılır?|Yetkili makama gönderilir ve dilekçe sahibine bilgi verilir|İade edilir|İşleme konmadan saklanır|Dilekçe sahibine para cezası verilir|Madde 5’e göre dilekçe yetkili idari makama gönderilir ve sahibine bilgi verilir.
11|1|İncelenmez|3071 sayılı Kanun’a göre aşağıdaki dilekçelerden hangisi incelenmez?|Yargı mercilerinin görevine giren konularla ilgili olan|Kamu ile ilgili bir şikâyet içeren|Bir başkası adına yazılan|Elle yazılmış olan|Madde 6’ya göre yargı mercilerinin görevine giren konulardaki dilekçeler incelenmez.
11|2|Cevap süresi|3071 sayılı Kanun’a göre dilekçe sahiplerine en geç kaç gün içinde cevap verilir?|30|15|45|60|Madde 7’ye göre en geç otuz gün içinde gerekçeli olarak cevap verilir.
11|2|Gerekçe|3071 sayılı Kanun’a göre dilekçelere verilecek cevabın niteliği nasıl olmalıdır?|Gerekçeli|Sözlü|Noter onaylı|Yalnızca sonuç bildiren|Madde 7’ye göre cevap gerekçeli olarak verilir.
11|2|TBMM|TBMM’ye gönderilen dilekçelerin Dilekçe Komisyonunda incelenip karara bağlanması kaç gün içinde sonuçlandırılır?|60|30|45|90|Madde 8’e göre Dilekçe Komisyonu altmış gün içinde sonuçlandırır.
`;
