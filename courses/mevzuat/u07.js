// Ünite 7 · 5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanunu.

export const unit = {
  n: 7,
  title: '5018 Kamu Malî Yönetimi',
  short: 'Harcama, kontrol, rapor',
  color: '#2E7D5B',
  e: '💼',
  cards: [
    {
      "id": "ek-butce",
      "e": "🔎",
      "t": "Bütçe teklifinin takvimi",
      "p": 10,
      "s": [
        "Merkezî yönetim bütçe teklifini Cumhurbaşkanı sunar.",
        "Teklif TBMM’ye gider.",
        "Mali yılın başlamasına **en az 75 gün** kalmalıdır."
      ],
      "q": "Süre hangi tarihten geriye sayılır?",
      "a": "Mali yılın başlangıcından.",
      "h": "En az ifadesi daha erken sunuma izin verir.",
      "x": [
        "✅ Yılbaşından **80 gün önce** sunmak uygundur.",
        "❌ Yılbaşından **70 gün önce** sunmak uygundur."
      ],
      "practice": "Merkezî yönetim bütçe teklifi mali yılbaşından 72 gün önce TBMM’ye sunulursa hangi değerlendirme doğrudur?"
    },
    { id: "m7-ilke", e: "🔍", t: "Saydamlık ve hesap verme", p: 3,
      s: ["Malî saydamlık. Kamu kaynakları kamuoyunun denetimine açık olmalıdır.",
          "Hesap verme sorumluluğu. Kaynağı kullanan, hesabını verir.",
          "Stratejik planlama ve performans esaslı bütçe."],
      q: "Kamu kaynağını kullananın hesabını vermesi hangi ilkedir?", a: "Hesap verme sorumluluğu",
      h: "Kaynağı kullanan hesabını verir." },
    { id: "m7-ust", e: "👔", t: "Üst yönetici", p: 6,
      s: ["Bakanlıklarda en üst yöneticidir. Bunu **Cumhurbaşkanı** belirler.",
          "İl özel idarelerinde **vali** üst yöneticidir.",
          "Belediyelerde belediye başkanı üst yöneticidir.",
          "Üst yönetici kaynakların etkili kullanılmasından sorumludur."],
      q: "Bakanlıklarda en üst yöneticiyi kim belirler?", a: "Cumhurbaşkanı",
      h: "Bakanlık: Cumhurbaşkanı belirler. İl özel idaresi: vali. Belediye: başkan." },
    { id: "m7-cetvel", e: "📑", t: "Bütçe cetvelleri", p: 7,
      s: ["Merkezî yönetim bütçesi üç cetvelden oluşur.",
          "**I sayılı cetvel** genel bütçeli idarelerdir. Bakanlıklar buradadır.",
          "**II sayılı cetvel** özel bütçeli idarelerdir.",
          "III sayılı cetvel düzenleyici ve denetleyici kurumlardır."],
      q: "Millî Eğitim Bakanlığı hangi cetveldedir?", a: "(I) sayılı cetvel, genel bütçeli idareler",
      h: "I genel, II özel, III düzenleyici." },
    { id: "m7-harcama", e: "🖊️", t: "Harcama yetkilisi", p: 19,
      s: ["Ödenek verilen her harcama biriminin en üst yöneticisi **harcama yetkilisidir**.",
          "Okul müdürü de bu sıfatla harcama yetkilisi olabilir.",
          "Harcama ancak harcama yetkilisinin **talimatıyla** yapılır.",
          "Giderin gerçekleştirilmesi görevlendirilen kişilerce yapılır.",
          "Bunlara gerçekleştirme görevlisi denir."],
      q: "Harcama birimlerinde harcama yetkilisi kimdir?", a: "Bütçeyle ödenek tahsis edilen harcama biriminin en üst yöneticisi",
      h: "Yetkili talimat verir, görevli gerçekleştirir." },
    { id: "m7-rapor", e: "📘", t: "Faaliyet raporu", p: 25,
      s: ["Üst yöneticiler ve harcama yetkilileri her yıl faaliyet raporu hazırlar.",
          "Üst yönetici bu birim raporlarına dayanarak **idare faaliyet raporunu** hazırlar ve kamuoyuna açıklar."],
      q: "Birim faaliyet raporunu kimler hazırlar?", a: "Harcama yetkilileri; idare raporunu üst yönetici hazırlar",
      h: "Faaliyet raporu = yıllık karne." },
    { id: "m7-ickontrol", e: "🛡️", t: "İç kontrol", p: 32,
      s: ["İç kontrol, faaliyetlerin etkili, ekonomik ve verimli yürütülmesini sağlar.",
          "Varlıkların korunmasını ve muhasebe kayıtlarının doğru tutulmasını da sağlar.",
          "Ön malî kontrol, iç kontrolün bir parçasıdır."],
      q: "5018’e göre faaliyetlerin etkili, ekonomik ve verimli yürütülmesini sağlayan sistem hangisidir?", a: "İç kontrol",
      h: "İç kontrol idarenin kendi emniyet kemeridir." },
    { id: "m7-denetim", e: "🔎", t: "Muhasebe, iç ve dış denetim", p: 35,
      s: ["Muhasebe hizmetini **muhasebe yetkilisi** yürütür.",
          "İç denetim, idareye değer katmak için yapılan bağımsız danışmanlık faaliyetidir.",
          "İç denetimi **iç denetçi** yapar.",
          "Dış denetimi **Sayıştay** yapar. Sonucu TBMM’ye raporlar."],
      q: "5018’e göre harcama sonrası dış denetimi hangi kurum yapar?", a: "Sayıştay",
      h: "İç denetim içeriden, dış denetim Sayıştay." },
    { id: "m7-zarar", e: "💸", t: "Kamu zararı", p: 41,
      s: ["Görevli kasıt, kusur veya ihmalle hukuka aykırı davranır.",
          "Bu davranış kamu kaynağını azaltabilir.",
          "Beklenen artışı da engelleyebilir.",
          "Her iki sonuç da kamu zararına yol açabilir."],
      q: "Kamu kaynağındaki artışın engellenmesi zarar sayılabilir mi?", a: "Evet. Mevzuata aykırı davranışla sonuç arasında bağ aranır.",
      h: "Eksilen para ile engellenen artışı birlikte düşün." },
  ],
};

export const rows = `
7|4|Saydamlık|5018 sayılı Kanun’a göre kamu kaynaklarının elde edilmesi ve kullanılmasının kamuoyunun bilgisine açık olması hangi ilkeyle ilgilidir?|Malî saydamlık|Hesap verme sorumluluğu|Stratejik planlama|İç denetim|Madde 7 malî saydamlığı düzenler.
7|4|Hesap verme|Her türlü kamu kaynağının elde edilmesi ve kullanılmasında görevli olanların kaynakların mevzuata uygun kullanılmasından sorumlu olması hangi ilkedir?|Hesap verme sorumluluğu|Malî saydamlık|Performans esaslı bütçe|Ön malî kontrol|Madde 8 hesap verme sorumluluğunu düzenler.
7|6|Üst yönetici|5018 sayılı Kanun’a göre bakanlıklarda en üst yönetici kim tarafından belirlenir?|Cumhurbaşkanı|Bakan|Hazine ve Maliye Bakanlığı|Sayıştay|Madde 11’e göre bakanlıklarda en üst yönetici Cumhurbaşkanı tarafından belirlenir.
7|6|İl özel idaresi|5018 sayılı Kanun’a göre il özel idarelerinde üst yönetici kimdir?|Vali|İl genel meclisi başkanı|Genel sekreter|Defterdar|Madde 11’e göre il özel idarelerinde vali üst yöneticidir.
7|7|Cetvel|5018 sayılı Kanun’a ekli (I) sayılı cetvelde hangi idareler yer alır?|Genel bütçeli idareler|Özel bütçeli idareler|Düzenleyici ve denetleyici kurumlar|Sosyal güvenlik kurumları|(I) sayılı cetvel genel bütçeli idareleri kapsar. Bakanlıklar bu cetveldedir.
7|7|Cetvel III|5018 sayılı Kanun’a ekli (III) sayılı cetvelde hangi kurumlar yer alır?|Düzenleyici ve denetleyici kurumlar|Genel bütçeli idareler|Özel bütçeli idareler|Mahallî idareler|(III) sayılı cetvel düzenleyici ve denetleyici kurumları kapsar.
7|19|Harcama yetkilisi|5018 sayılı Kanun’a göre harcama yetkilisi kimdir?|Bütçeyle ödenek tahsis edilen her bir harcama biriminin en üst yöneticisi|Muhasebe yetkilisi|Strateji geliştirme birimi başkanı|Gerçekleştirme görevlisi|Madde 31 harcama yetkilisini bu şekilde tanımlar.
7|20|Harcama talimatı|5018 sayılı Kanun’a göre bütçelerden harcama yapılabilmesi neye bağlıdır?|Harcama yetkilisinin harcama talimatı vermesine|Muhasebe yetkilisinin onayına|Sayıştay vizesine|Valinin onayına|Madde 32’ye göre harcama, harcama yetkilisinin harcama talimatı vermesiyle mümkündür.
7|25|Faaliyet raporu|5018 sayılı Kanun’a göre birim faaliyet raporlarını kimler hazırlar?|Harcama yetkilileri|Muhasebe yetkilileri|İç denetçiler|Sayıştay denetçileri|Madde 41’e göre harcama yetkilileri birim faaliyet raporu, üst yöneticiler idare faaliyet raporu hazırlar.
7|32|İç kontrol|5018 sayılı Kanun’a göre faaliyetlerin etkili, ekonomik ve verimli yürütülmesini, varlıkların korunmasını sağlayan yönetim ve kontrol sistemi hangisidir?|İç kontrol|Dış denetim|İç denetim|Kamu zararı takibi|Madde 55 iç kontrolü bu şekilde tanımlar.
7|35|Muhasebe|5018 sayılı Kanun’a göre gelirlerin tahsili ve giderlerin hak sahiplerine ödenmesi işlemleri kim tarafından yürütülür?|Muhasebe yetkilisi|Harcama yetkilisi|Gerçekleştirme görevlisi|Üst yönetici|Madde 61’e göre muhasebe hizmetini muhasebe yetkilileri yürütür.
7|37|İç denetim|Kamu idaresinin çalışmalarına değer katmak amacıyla yapılan bağımsız, nesnel güvence sağlama ve danışmanlık faaliyeti hangisidir?|İç denetim|Dış denetim|İç kontrol|Ön malî kontrol|Madde 63 iç denetimi bu şekilde tanımlar.
7|40|Dış denetim|5018 sayılı Kanun’a göre harcama sonrası dış denetimi hangi kurum yapar ve sonucunu nereye raporlar?|Sayıştay, TBMM’ye|İç denetçi, bakana|Hazine ve Maliye Bakanlığı, Cumhurbaşkanına|Danıştay, TBMM’ye|Madde 68’e göre dış denetimi Sayıştay yapar ve sonuçlarını TBMM’ye raporlar.
7|41|Kamu zararı|Görevlinin ihmaliyle mevzuata aykırı bir işlem yapılmış ve kamu geliri artması gerekirken artmamıştır. Bu sonuç nasıl değerlendirilir?|Kamu zararı|Bütçe fazlası|İç denetim|Ödenek aktarımı|Kaynağın artışına engel olmak da zarar doğurabilir.
7|10|Bütçe teklifinin takvimi|Merkezî yönetim bütçe teklifi mali yılbaşından 72 gün önce TBMM’ye sunulursa hangi değerlendirme doğrudur?|Üç gün geç kalınmıştır|Üç gün erken sunulmuştur|Süre tam sınırdadır|Altmış gün yeterlidir|Asgari süre 75 gündür. 72 gün kala sunumda üç gün eksiktir.
`;
