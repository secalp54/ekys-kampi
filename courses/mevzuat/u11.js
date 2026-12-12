// Ünite 11 · 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun.

export const unit = {
  n: 11,
  title: '3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun',
  short: 'Dilekçe ve cevap',
  color: '#C2683B',
  e: '✉️',
  cards: [
    { id: "m11-kim", e: "🙋", t: "Kim dilekçe verebilir?", p: 1,
      story: {
        title: "Türkçe dilekçe",
        scenes: [
          ["İstek", "Türkiye’de oturan yabancı bir veli okul yolunu yazmak istiyor.", "Karşılıklılık koşulu sağlanıyor."],
          ["Taslak", "Veli ilk metni kendi dilinde yazıyor.", "Ayşe kanundaki dil şartını gösteriyor."],
          ["Son hâl", "Veli dilekçeyi Türkçe hazırlıyor.", "Yetkili makama veriyor."],
        ],
        rule: "Türkiye’de ikamet eden yabancılar için karşılıklılık aranır.",
        note: "Dilekçenin Türkçe yazılması gerekir.",
        tip: "İkamet ve karşılıklılık verilmişse dilekçenin dilini de kontrol et.",
        sourcePage: 1,
        sourceLabel: "3071 · md. 3",
      },
      s: ["Türk vatandaşları dilek ve şikâyetleri için başvurabilir.",
          "Başvuru **TBMM**’ye ve yetkili makamlara **yazıyla** yapılır.",
          "Türkiye’de oturan yabancılar da başvurabilir.",
          "Yabancılar için iki şart vardır: **karşılıklılık** ve dilekçenin Türkçe olması."],
      q: "Türkiye’de oturan yabancıların dilekçe hakkı için iki şart nedir?", a: "Karşılıklılık esası ve dilekçenin Türkçe yazılması",
      h: "Yabancı = karşılıklılık + Türkçe." },
    { id: "m11-sart", e: "✍️", t: "Dilekçede ne olmalı?", p: 1,
      story: {
        title: "Ev adresi eksik mi?",
        scenes: [
          ["Belge", "Bir veli dilekçesine adını ve soyadını yazıyor.", "İmzasını atıyor."],
          ["Adres", "Ev adresini yazmıyor.", "Onun yerine iş adresini ekliyor."],
          ["Kontrol", "Ayşe adres satırına bakıyor.", "İş adresinin de yeterli olduğunu görüyor."],
        ],
        rule: "Dilekçede ad, soyad ve imza bulunmalıdır.",
        note: "İş adresi veya ikametgâh adresi yazılması yeterlidir.",
        tip: "İki adresin birlikte yazılması gerekmez, biri yeterlidir.",
        sourcePage: 1,
        sourceLabel: "3071 · md. 4",
      },
      s: ["Dilekçe sahibinin **adı-soyadı** ve imzası.",
          "İş ya da **ikamet adresi**.",
          "Bunlardan biri eksikse dilekçe incelenmez."],
      q: "Dilekçede bulunması zorunlu bilgiler nelerdir?", a: "Ad-soyad, imza, iş veya ikamet adresi",
      h: "Ad, imza, adres.",
      x: ["✅ Ad-soyad, imza ve ev adresi olan dilekçe **incelenir**.","❌ İmzası olmayan dilekçe **incelenmez**."] },
    { id: "m11-hata", e: "↪️", t: "Yanlış makama giden dilekçe", p: 1,
      story: {
        title: "Yanlış kapı",
        scenes: [
          ["Teslim", "Bir veli başvurusunu konuyla ilgisi olmayan idari makama bırakıyor.", "Dilekçenin konusu açık."],
          ["Gönderim", "Makam yetkili idari birimi belirliyor.", "Dilekçeyi o birime gönderiyor."],
          ["Haber", "Başvuru sahibine de bilgi veriliyor.", "Veli dosyanın nereye gittiğini öğreniyor."],
        ],
        rule: "İlgisiz idari makam dilekçeyi yetkili idari makama gönderir.",
        note: "Ayrıca dilekçe sahibine bilgi verir.",
        tip: "Yalnız dosyayı göndermek yetmez, başvuru sahibini bilgilendirmek de gerekir.",
        sourcePage: 1,
        sourceLabel: "3071 · md. 5",
      },
      s: ["Dilekçe konusuyla ilgisi olmayan bir makama verilebilir.",
          "Bu makam dilekçeyi **yetkili makama gönderir**.",
          "Dilekçe sahibine de bilgi verir."],
      q: "Yanlış makama verilen dilekçe için ne yapılır?", a: "Yetkili makama gönderilir ve dilekçe sahibine bilgi verilir",
      h: "Yanlış adres = doğru adrese yönlendir, sahibine haber ver." },
    { id: "m11-incelenmez", e: "🚫", t: "İncelenmeyecek dilekçeler", p: 1,
      story: {
        title: "İmzalı ama belirsiz",
        scenes: [
          ["Okuma", "Ayşe dilekçede yalnızca “Gereğini rica ederim” cümlesini görüyor.", "Adres ve imza tam."],
          ["Arayış", "Hangi olayın incelenmesi istendiğini arıyor.", "Metinde belirli bir konu yok."],
          ["Sonuç", "Bu hâliyle dilekçe incelenemiyor.", "Başvuru sahibi talebini açıkça yazmaya karar veriyor."],
        ],
        rule: "Belli bir konuyu içermeyen dilekçeler incelenmez.",
        note: "Yargı görevine giren veya zorunlu bilgileri eksik başvurular da incelenmez.",
        tip: "İmza ile adres tam olsa bile dilekçenin konusu belli olmalıdır.",
        sourcePage: 2,
        sourceLabel: "3071 · md. 6",
      },
      s: ["Belli bir **konusu** olmayan dilekçeler.",
          "**Yargı mercilerinin** görevine giren konulardaki dilekçeler.",
          "Ad soyad, imza veya adresi eksik dilekçeler incelenmez."],
      q: "Hangi dilekçeler incelenmez?", a: "Konusu belli olmayanlar, yargının görevine girenler, ad soyad, imza veya adresi eksik olanlar",
      h: "Konusuz, yargıya ait, eksik bilgili." },
    { id: "m11-cevap", e: "⏱️", t: "Cevap süresi", p: 2,
      story: {
        title: "İşlem henüz bitmedi",
        scenes: [
          ["Başvuru", "Bir veli talebini yetkili makama veriyor.", "İnceleme otuzuncu güne yaklaşırken sürüyor."],
          ["İlk cevap", "Makam işlemin hangi aşamada olduğunu gerekçesiyle bildiriyor.", "Sonucu bekleyerek sessiz kalmıyor."],
          ["Son bildirim", "İnceleme tamamlanıyor.", "Makam sonucu veliye ayrıca gönderiyor."],
        ],
        rule: "Yetkili makam en geç 30 gün içinde sonuç veya işlem aşaması hakkında gerekçeli cevap verir.",
        note: "Önce işlem aşaması bildirilmişse sonuç ayrıca duyurulur.",
        tip: "Otuz günlük süre gerekçeli cevap içindir, her işlemin kesin bitiş süresi değildir.",
        sourcePage: 2,
        sourceLabel: "3071 · md. 7",
      },
      s: ["Dilekçeye en geç **30 gün** içinde cevap verilir.",
          "Cevap **gerekçeli** olmalıdır.",
          "İş bitmediyse işlemin geldiği aşama bildirilir. Sonuç da ayrıca bildirilir.",
          "TBMM Dilekçe Komisyonu dilekçeyi 60 gün içinde sonuçlandırır."],
      q: "Yetkili makamlar dilekçeye en geç kaç gün içinde cevap verir?", a: "30 gün, gerekçeli olarak",
      h: "Makam 30 gün. TBMM komisyonu 60 gün." },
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
