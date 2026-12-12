// Ünite 10 · 5442 sayılı İl İdaresi Kanunu.

export const unit = {
  n: 10,
  title: '5442 sayılı İl İdaresi Kanunu',
  short: 'Vali ve kaymakam',
  color: '#4A6B8A',
  e: '🗺️',
  cards: [
    { id: "m10-bolum", e: "🧭", t: "Türkiye nasıl bölünür?", p: 1,
      story: {
        title: "Kanundaki harita",
        scenes: [
          ["Ders", "Ece tahtaya kanundaki bölümlemeyi yazıyor.", "En üstte il var."],
          ["İkinci sıra", "Ada ilin altına ilçe yazıyor.", "Kerem sonraki terimi metinde arıyor."],
          ["Okuma", "Kerem maddede bucak sözünü buluyor.", "Ece bunun kanundaki sıralama olduğunu vurguluyor."],
        ],
        rule: "İl İdaresi Kanununun ilk maddesinde il, ilçe ve bucak sıralaması yer alır.",
        note: "Bölümlemede coğrafya, ekonomik şartlar ve kamu hizmetlerinin gerekleri sayılır.",
        tip: "Soru ilk maddenin lafzını istiyorsa ilçeden sonra metinde bucak gelir.",
        sourcePage: 1,
        sourceLabel: "5442 · md. 1",
      },
      s: ["Türkiye merkezî idare bakımından illere bölünür.",
          "İller **ilçelere**, ilçeler de **bucaklara** bölünür.",
          "Bölünmede coğrafya, iktisadi şartlar ve kamu hizmetinin gerekleri dikkate alınır."],
      q: "5442’ye göre ilçeler hangi birimlere bölünür?", a: "Bucaklara",
      h: "İl, ilçe, bucak." },
    { id: "m10-kurulus", e: "🏗️", t: "İl ve ilçe nasıl kurulur?", p: 1,
      story: {
        title: "Yeni ilçe talebi",
        scenes: [
          ["Toplantı", "Mahalle sakinleri yeni bir ilçe istiyor.", "Bir öneri dosyası hazırlıyorlar."],
          ["Soru", "Bir katılımcı valinin imzasının yeterli olup olmadığını soruyor.", "Ayşe kanundaki işlemi buluyor."],
          ["Sonuç", "Dilekçe bir talep olarak kalıyor.", "İlçenin kurulması için kanun gerekiyor."],
        ],
        rule: "İl ve ilçe kurulması kanunla olur.",
        note: "Kaldırılmaları da kanun gerektirir.",
        tip: "Yeni ilçe kurmak için valilik kararı tek başına yeterli değildir.",
        sourcePage: 1,
        sourceLabel: "5442 · md. 2",
      },
      s: ["İl ve ilçe kurmak ya da kaldırmak **kanunla** olur.",
          "Merkezini belirlemek ve adını değiştirmek de kanunla olur.",
          "Bir ilçeyi başka bir ile bağlamak da kanunla olur.",
          "Bucak kurmak ve sınır değiştirmek ise kanun gerektirmez."],
      q: "5442’ye göre yeni bir il nasıl kurulur?", a: "Kanunla",
      h: "İl ve ilçe = kanun." },
    { id: "m10-vali", e: "🎖️", t: "Vali kimdir?", p: 3,
      story: {
        title: "İldeki temsilci",
        scenes: [
          ["Hazırlık", "Ece sınıfta yönetim şeması çiziyor.", "Üst satıra Cumhurbaşkanını yazıyor."],
          ["Soru", "İlde onu kimin temsil ettiğini soruyor.", "Kerem belediye başkanını düşünüyor."],
          ["Düzeltme", "Ada kanundaki ifadeyi okuyor.", "Şemada valiyi Cumhurbaşkanının ildeki temsilcisi olarak gösteriyor."],
        ],
        rule: "Vali ilde Cumhurbaşkanının temsilcisidir.",
        note: "İlin genel idaresinden Cumhurbaşkanına karşı sorumludur.",
        tip: "Soruda ilin genel idaresi ve Cumhurbaşkanının temsili birlikte geçiyorsa valiyi seç.",
        sourcePage: 3,
        sourceLabel: "5442 · md. 9",
      },
      s: ["Vali ilde **Cumhurbaşkanının temsilcisidir**.",
          "Vali aynı zamanda idari yürütme vasıtasıdır.",
          "Vali ilin genel idaresinden Cumhurbaşkanına karşı sorumludur.",
          "Bakanlar kendi işleri için valilere doğrudan emir verebilir."],
      q: "5442’ye göre vali ilde kimin temsilcisidir?", a: "Cumhurbaşkanının",
      h: "Vali = Cumhurbaşkanının ildeki temsilcisi." },
    { id: "m10-amir", e: "👑", t: "Valinin amirliği", p: 9,
      story: {
        title: "İldeki amirlik zinciri",
        scenes: [
          ["Görev", "Bora bir bakanlığın il teşkilatında çalışıyor.", "Günlük işini birim amirine sunuyor."],
          ["Soru", "Eğitimde ilin en büyük amiri soruluyor.", "Bora doğrudan bağlı olduğu yöneticiyi düşünüyor."],
          ["Ayrım", "Ayşe hükmün il düzeyini gösterdiğini açıklıyor.", "Bora kapsam içindeki personel için valiyi işaretliyor."],
        ],
        rule: "Vali kapsama giren bakanlık il teşkilatı personelinin en büyük amiridir.",
        note: "Kanunda belirtilen adli ve askerî daireler hariçtir.",
        tip: "Doğrudan amir ile il düzeyindeki en büyük amir farklı olabilir.",
        sourcePage: 9,
        sourceLabel: "5442 · md. 13",
      },
      s: ["Vali, ildeki bakanlık teşkilatında çalışan bütün memurların **en büyük amiridir**.",
          "Adli ve askeri daireler bunun dışındadır.",
          "Vali memurların çalışmalarını gözetir ve denetler.",
          "İl millî eğitim müdürü bir **il idare şube başkanıdır**. Valiye bağlı çalışır."],
      q: "5442’ye göre ildeki bakanlık memurlarının en büyük amiri kimdir?", a: "Vali",
      h: "İlde en büyük amir vali." },
    { id: "m10-kaymakam", e: "🏛️", t: "Kaymakam", p: 13,
      story: {
        title: "Valilikten gelen yazı",
        scenes: [
          ["İş", "Valilik ilçeye ait bir konuda yazı hazırlıyor.", "Konu okul hizmetlerini de ilgilendiriyor."],
          ["Adres", "Ayşe doğrudan kime yazılacağını kontrol ediyor.", "İlçenin kaymakamını buluyor."],
          ["Uygulama", "Yazı kaymakama ulaşıyor.", "Kaymakam valinin emrini ilçede yürütüyor."],
        ],
        rule: "Vali ilçeye ait işleri doğrudan kaymakama yazar.",
        note: "Kaymakam ilçede mevzuatın uygulanmasını sağlar.",
        tip: "Yazı eğitimle ilgili olsa bile valinin ilçedeki doğrudan muhatabı kaymakamdır.",
        sourcePage: 13,
        sourceLabel: "5442 · md. 31",
      },
      s: ["Kaymakam ilçede mevzuatın uygulanmasını sağlar.",
          "Kaymakam **valinin emirlerini** yürütmekle ödevlidir.",
          "Vali ilçeye ait işleri doğrudan **kaymakama** yazar."],
      q: "5442’ye göre vali ilçeye ait işleri kime yazar?", a: "Doğrudan kaymakama",
      h: "Vali yazar, kaymakam yürütür." },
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
