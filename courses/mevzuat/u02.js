// Ünite 2 · 222 sayılı İlköğretim ve Eğitim Kanunu.

export const unit = {
  n: 2,
  title: '222 İlköğretim ve Eğitim Kanunu',
  short: 'Kayıt, devam, takvim',
  color: '#2E7D5B',
  e: '🏫',
  cards: [
    {
      "id": "ek-okul",
      "e": "🔎",
      "t": "Ortaokul nerede kurulabilir?",
      "p": 2,
      "s": [
        "İlkokul ve ortaokul için bağımsız kuruluş esastır.",
        "Koşullar elverirse ortaokul ilkokulla birlikte kurulabilir.",
        "Ortaokulun liseyle birlikte kurulması da mümkündür."
      ],
      "q": "Ortaokul mutlaka ayrı mı kurulmalıdır?",
      "a": "Hayır. İlkokul veya lise ile birlikte kurulabilir.",
      "h": "Bağımsızlık genel kuraldır.",
      "x": [
        "✅ Ortaokul liseyle **kurulabilir**.",
        "❌ Ortaokul liseyle **kurulamaz**."
      ],
      "practice": "222’ye göre yeni bir ortaokulu liseyle birlikte kurmayı planlayan ilçe için hangi yorum doğrudur?"
    },
    { id: "m2-tanim", e: "📖", t: "İlköğretim nedir?", p: 1,
      s: ["İlköğretim temel eğitim ve öğretimdir.",
          "Kadın erkek bütün Türklerin bedenî, zihnî ve **ahlakî** gelişmesine hizmet eder.",
          "Çağdaki çocuklar için mecburidir.",
          "Devlet okullarında **parasızdır**."],
      q: "222’ye göre ilköğretim Devlet okullarında nasıldır?", a: "Mecburi ve parasız",
      h: "Bedenî, zihnî, ahlakî. Mecburi ve parasız." },
    { id: "m2-cag", e: "🧒", t: "Çağ ve süre", p: 1,
      s: ["Mecburi çağ 6 ile 14 yaş arasıdır.",
          "O yılın 31 Aralık tarihinde **72 ayını** dolduran çocuk kaydedilir.",
          "İlköğretim dört yıllık ilkokul ve dört yıllık ortaokuldan oluşur.",
          "İkisi de **zorunludur**."],
      q: "222’ye göre ilköğretim hangi okullardan oluşur?", a: "Dört yıllık zorunlu ilkokul ve dört yıllık zorunlu ortaokul",
      h: "İlkokul ve ortaokul dörder yıl sürer." },
    { id: "m2-bagimsiz", e: "🏠", t: "Bağımsız okul esası", p: 2,
      s: ["İlkokul ve ortaokul **bağımsız** okullar olarak kurulur.",
          "Esas olan budur.",
          "İmkân ve şartlara göre ortaokul ilkokulla ya da **liseyle** birlikte de kurulabilir.",
          "Engelli çocukların özel eğitim görmesi sağlanır."],
      q: "222’ye göre ilkokul ve ortaokulların kuruluşunda esas olan nedir?", a: "Bağımsız okullar hâlinde kurulmaları",
      h: "Esas ayrı. İstisna birlikte." },
    { id: "m2-gorevli", e: "👥", t: "Okuldaki görevliler", p: 3,
      s: ["Okulun büyüklüğü görevli ihtiyacını etkiler.",
          "Ana sınıfının bulunması da dikkate alınır.",
          "Müdür ve müdür yardımcıları yönetim görevini üstlenir.",
          "Öğretmenler arasında gezici öğretmenler de vardır."],
      q: "Okulun hangi özelliği görevli ihtiyacını etkiler?", a: "Okulun büyüklüğü ve sınıf türleri.",
      h: "Önce okulun yapısına bak." },
    { id: "m2-takvim", e: "🗓️", t: "Okul takvimi", p: 4,
      s: ["Okulların açılma ve kapanma zamanlarını MEB **yönetmelikle** belirler.",
          "Öğretime ara verme zamanları da yönetmelikle belirlenir.",
          "Yaz tatili sınavların bitiminden yeni öğretim yılı başına kadar sürer.",
          "Öğretim yılı derslerden **bir hafta önce** başlar.",
          "Son sınıf sınavlarının bittiği gün sona erer."],
      q: "222’ye göre öğretim yılı ne zaman başlar?", a: "Derslerin başlamasından bir hafta önceki tarihte",
      h: "Öğretim yılı > ders yılı. Bir hafta önce başlar." },
    { id: "m2-kayit", e: "✍️", t: "Velinin yükümlülükleri", p: 4,
      s: ["Veli çocuğunu zamanında okula yazdırmakla yükümlüdür.",
          "Veli çocuğun okula düzenli devamını sağlar.",
          "Çocuk özrü yüzünden okula gidemezse veli bunu **en geç üç gün** içinde bildirir.",
          "Bildirim okul idaresine yapılır."],
      q: "222’ye göre veli çocuğun özrünü en geç kaç gün içinde okul idaresine bildirir?", a: "Üç gün",
      h: "Özür = 3 gün içinde haber." },
    { id: "m2-izin", e: "📝", t: "Devamsızlık ve izin", p: 6,
      s: ["Devamsızlığın sebebini okul idaresi araştırır.",
          "Giderilemezse köyde muhtara, diğer yerlerde mülki amire bildirilir.",
          "Ailede ölüm, düğün gibi sebeplerle okul yılda en çok **15 gün** izin verir.",
          "Hastalık, sel, kar, deprem ve yangında öğrenci izinli sayılır."],
      q: "222’ye göre aile mazeretleri için okul idaresi bir yılda en çok kaç gün izin verebilir?", a: "15 gün",
      h: "Aile işi = yılda 15 gün." },
    { id: "m2-ceza", e: "💰", t: "Okula göndermeyen veli", p: 6,
      s: ["Tebliğe rağmen çocuğunu okula göndermeyen veliye ceza verilir.",
          "Bu ceza bir **idarî para cezasıdır**.",
          "Çocuğun devam etmediği **her gün için** ayrı ayrı uygulanır.",
          "Okula devam etmeyen çağdaki çocuk hiçbir işte çalıştırılamaz."],
      q: "222’ye göre çocuğunu okula göndermeyen veliye hangi ceza verilir?", a: "Devam edilmeyen her gün için idarî para cezası",
      h: "Her gün ayrı ceza." },
    { id: "m2-gelir", e: "🏦", t: "İlköğretimin geliri", p: 10,
      s: ["Devlet bütçesinden yardım yapılır.",
          "Bu yardım her yıl Devlet gelirlerinin **yüzde 3**ünden az olamaz."],
      q: "222’ye göre Devlet bütçesinden ilköğretime yapılacak yardım en az ne kadardır?", a: "Devlet gelirlerinin yüzde 3’ü",
      h: "En az yüzde 3." },
  ],
};

export const rows = `
2|1|Tanım|222 sayılı Kanun’a göre ilköğretim aşağıdakilerden hangisidir?|Bütün Türklerin bedenî, zihnî ve ahlakî gelişmesine hizmet eden temel eğitim ve öğretim|Yalnızca okuma yazma öğretimi|Mesleki yönlendirme eğitimi|İsteğe bağlı temel eğitim|Madde 1 ilköğretimi bu şekilde tanımlar.
2|1|Parasız|222 sayılı Kanun’a göre ilköğretim Devlet okullarında nasıldır?|Mecburi ve parasız|İsteğe bağlı ve parasız|Mecburi ve ücretli|Yalnızca ilkokulda parasız|Madde 2’ye göre ilköğretim çağdaki çocuklar için mecburi, Devlet okullarında parasızdır.
2|2|Süre|222 sayılı Kanun’a göre ilköğretim kurumunun yapısı hangisidir?|Dört yıl ilkokul ve dört yıl ortaokul, ikisi de zorunlu|Beş yıl ilkokul ve üç yıl ortaokul|Sekiz yıl kesintisiz tek okul|Dört yıl ilkokul zorunlu, ortaokul isteğe bağlı|Madde 7’ye göre ilköğretim dört yıllık zorunlu ilkokul ile dört yıllık zorunlu ortaokuldan oluşur.
2|2|Bağımsız okul|222 sayılı Kanun’a göre ilkokul ve ortaokulların kuruluşunda esas olan nedir?|Bağımsız okullar hâlinde kurulmaları|Her zaman birlikte kurulmaları|Liselerle birlikte kurulmaları|Valilik kararıyla belirlenmeleri|Madde 9’a göre bağımsız kuruluş esastır. İmkân ve şartlara göre birlikte de kurulabilir.
2|3|Görevliler|222 sayılı Kanun’a göre okulda bulunacak görevliler belirlenirken hangisi dikkate alınır?|Okulun büyüklüğü|Sokağın adı|Binanın rengi|Okulun kuruluş yılı|Okulun büyüklüğü ve sınıf türleri personel ihtiyacını etkiler.
2|4|Takvim|222 sayılı Kanun’a göre ilköğretim kurumlarının açılma, kapanma ve öğretime ara verme zamanları nasıl düzenlenir?|MEB’in çıkaracağı yönetmelikle|Valilik kararıyla|Okul müdürünün onayıyla|Cumhurbaşkanı kararıyla|Madde 42’ye göre bu zamanlar Millî Eğitim Bakanlığınca çıkarılacak yönetmelikle düzenlenir.
2|5|Öğretim yılı|222 sayılı Kanun’a göre bir öğretim yılı hangi tarihler arasındaki süredir?|Derslerin başlamasından bir hafta önceki tarihten son sınıf sınavlarının bittiği güne kadar|Derslerin başladığı günden bittiği güne kadar|1 Eylül’den 30 Haziran’a kadar|Karne gününden yeni yıla kadar|Madde 47 öğretim yılını bu şekilde tanımlar.
2|5|Özür bildirme|222 sayılı Kanun’a göre veli, özrü nedeniyle okula gidemeyen çocuğun durumunu en geç kaç gün içinde okul idaresine bildirmelidir?|3|5|7|10|Madde 52’ye göre bildirim en geç üç gün içinde yapılır.
2|6|İzin|222 sayılı Kanun’a göre ailede ölüm, düğün gibi sebeplerle okul idaresince öğrenciye bir yıl içinde en çok kaç gün izin verilebilir?|15|10|20|30|Madde 54’e göre bir yıl içinde 15 günü geçmemek üzere izin verilir.
2|6|İzinli sayılma|222 sayılı Kanun’a göre aşağıdaki durumlardan hangisinde öğrenci izinli sayılmaz?|Velinin geç nakil yaptırması|Hastalık|Deprem|Kar|Madde 55’e göre hastalık, sel, kar, deprem ve yangında izinli sayılır. Geç nakil yaptıran veli ise yaptırıma tabidir.
2|6|Devamsızlık araştırması|222 sayılı Kanun’a göre devamsızlık sebepleri giderilemezse durum köylerde kime bildirilir?|Muhtara|Kaymakama|İl millî eğitim müdürüne|Jandarmaya|Madde 53’e göre köylerde muhtara, diğer yerlerde mülki amirlere bildirilir.
2|6|Ceza|222 sayılı Kanun’a göre tebliğe rağmen çocuğunu okula göndermeyen veliye nasıl bir ceza verilir?|Çocuğun devam etmediği her gün için idarî para cezası|Tek seferlik hapis cezası|Uyarı yazısı|Velayetin kaldırılması|Madde 56’ya göre devam edilmeyen her gün için idarî para cezası verilir.
2|7|Çalıştırma yasağı|222 sayılı Kanun’a göre okula devam etmeyen ilköğrenim çağındaki çocuklar için hangisi doğrudur?|Ücretli veya ücretsiz hiçbir işte çalıştırılamazlar|Yalnızca ücretsiz çalışabilirler|Velinin izniyle çalışabilirler|Yaz aylarında çalışabilirler|Madde 59 bu çocukların hiçbir işte çalıştırılamayacağını söyler.
2|10|Gelir|222 sayılı Kanun’a göre Devlet bütçesinden ilköğretime yapılacak yardım her yıl Devlet gelirlerinin en az yüzde kaçı olmalıdır?|3|1|5|10|Madde 76’ya göre bu yardım Devlet gelirlerinin %3’ünden az olamaz.
2|2|Ortaokul nerede kurulabilir?|222’ye göre yeni bir ortaokulu liseyle birlikte kurmayı planlayan ilçe için hangi yorum doğrudur?|Koşullar uygunsa mümkündür|Yalnız ilkokulla kurulabilir|Her durumda yasaktır|Yalnız anaokuluyla kurulabilir|Kanun bağımsız kuruluşu esas alır ancak ilkokul ve lise için birlikte kurulma imkânı tanır.
`;
