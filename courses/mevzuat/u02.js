// Ünite 2 · 222 sayılı İlköğretim ve Eğitim Kanunu.

export const unit = {
  n: 2,
  title: '222 sayılı İlköğretim ve Eğitim Kanunu',
  short: 'Kayıt, devam, takvim',
  color: '#2E7D5B',
  e: '🏫',
  cards: [
    {
      "id": "ek-okul",
      story: {
        title: "Lisenin yanındaki ortaokul",
        scenes: [
          ["İhtiyaç", "Mahallede ortaokul ihtiyacı doğuyor.", "İlçedeki ekip okul yerlerini inceliyor."],
          ["Öneri", "Bir üye ortaokulun liseyle birlikte kurulmasını öneriyor.", "Diğeri yalnız ilkokulla olabileceğini düşünüyor."],
          ["İnceleme", "Deniz iki seçeneğin de kanunda bulunduğunu gösteriyor.", "Ekip koşulları değerlendirmeye alıyor."],
        ],
        rule: "İmkân ve şartlara göre ortaokul ilkokulla veya liseyle birlikte kurulabilir.",
        note: "Bağımsız okul kurulması genel kuraldır.",
        tip: "Ortaokulun birlikte kurulabileceği kurumlar arasında lise de vardır.",
        sourcePage: 2,
        sourceLabel: "222 · md. 9",
      },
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
      story: {
        title: "İki kardeşin kaydı",
        scenes: [
          ["Kayıt günü", "Ada ve Efe ilköğretim çağında.", "Babaları devlet okuluna geliyor."],
          ["Tereddüt", "Baba yalnızca bir çocuk için eğitim ücreti ayırabilmiş.", "Ayşe onu dinliyor."],
          ["Açıklama", "Ayşe iki kardeşin de okula devam etmesi gerektiğini anlatıyor.", "Devlet okulunda ilköğretim parasız."],
        ],
        rule: "İlköğretim çağındaki kız ve erkek çocuklar için ilköğretim zorunludur.",
        note: "Parasızlık hükmü devlet okullarını kapsar.",
        tip: "Zorunluluk için çocuğun çağına, parasızlık için okulun türüne bak.",
        sourcePage: 1,
        sourceLabel: "222 · md. 2",
      },
      s: ["İlköğretim temel eğitim ve öğretimdir.",
          "Kadın erkek bütün Türklerin bedenî, zihnî ve **ahlakî** gelişmesine hizmet eder.",
          "Çağdaki çocuklar için mecburidir.",
          "Devlet okullarında **parasızdır**."],
      q: "222’ye göre ilköğretim Devlet okullarında nasıldır?", a: "Mecburi ve parasız",
      h: "Bedenî, zihnî, ahlakî. Mecburi ve parasız." },
    { id: "m2-cag", e: "🧒", t: "Çağ ve süre", p: 1,
      story: {
        title: "Dördüncü sınıfın son günü",
        scenes: [
          ["Karne", "Ada ilkokulu bitiriyor.", "İlköğretimin de bittiğini düşünüyor."],
          ["Çizelge", "Ece kâğıda dört kutu çiziyor.", "Yanına dört kutu daha ekliyor."],
          ["Devam", "İlk dört kutu ilkokulu gösteriyor.", "Ada sonraki dört kutuya ortaokul yazıyor."],
        ],
        rule: "İlköğretim dört yıllık ilkokul ile dört yıllık ortaokuldan oluşur.",
        note: "İki aşama da zorunludur.",
        tip: "İlkokul dört yıl sürer, ilköğretimin tamamı sekiz yıldır.",
        sourcePage: 2,
        sourceLabel: "222 · md. 7",
      },
      s: ["Mecburi çağ 6 ile 14 yaş arasıdır.",
          "O yılın 31 Aralık tarihinde **72 ayını** dolduran çocuk kaydedilir.",
          "İlköğretim dört yıllık ilkokul ve dört yıllık ortaokuldan oluşur.",
          "İkisi de **zorunludur**."],
      q: "222’ye göre ilköğretim hangi okullardan oluşur?", a: "Dört yıllık zorunlu ilkokul ve dört yıllık zorunlu ortaokul",
      h: "İlkokul ve ortaokul dörder yıl sürer." },
    { id: "m2-bagimsiz", e: "🏠", t: "Bağımsız okul esası", p: 2,
      story: {
        title: "İki ayrı okul",
        scenes: [
          ["Proje", "Yeni yerleşimde iki okul için yeterli alan var.", "Plan ekibi ilkokulu ve ortaokulu ayrı tasarlıyor."],
          ["İtiraz", "Bir veli iki okulun birleşmek zorunda olduğunu sanıyor.", "Deniz planı açıyor."],
          ["Sonuç", "Deniz bağımsız kuruluşun temel kural olduğunu gösteriyor.", "Birlikte kuruluş zorunlu tutulmuyor."],
        ],
        rule: "İlkokul ve ortaokulun bağımsız okullar olarak kurulması esastır.",
        note: "Koşullar birlikte kurulmaya da imkân verebilir.",
        tip: "Soru genel esası soruyorsa bağımsız kuruluşu seç.",
        sourcePage: 2,
        sourceLabel: "222 · md. 9",
      },
      s: ["İlkokul ve ortaokul **bağımsız** okullar olarak kurulur.",
          "Esas olan budur.",
          "İmkân ve şartlara göre ortaokul ilkokulla ya da **liseyle** birlikte de kurulabilir.",
          "Engelli çocukların özel eğitim görmesi sağlanır."],
      q: "222’ye göre ilkokul ve ortaokulların kuruluşunda esas olan nedir?", a: "Bağımsız okullar hâlinde kurulmaları",
      h: "Esas ayrı. İstisna birlikte." },
    { id: "m2-gorevli", e: "👥", t: "Okuldaki görevliler", p: 3,
      story: {
        title: "Yeni ana sınıfı",
        scenes: [
          ["Değişiklik", "Okulda ana sınıfı açılıyor.", "Ayşe geçen yılın görevli listesini çıkarıyor."],
          ["Kontrol", "Deniz okulun büyüklüğünü kontrol ediyor.", "Yeni sınıf türünü listeye ekliyor."],
          ["Plan", "Ekip okul öncesi öğretmeni ihtiyacını değerlendiriyor.", "Eski listeyi aynen kullanmıyor."],
        ],
        rule: "Görevliler belirlenirken okulun büyüklüğü ve sınıf türleri dikkate alınır.",
        note: "Ana sınıfı ve özel eğitim sınıfı bulunması önemlidir.",
        tip: "Okulun büyüklüğü aynı kalsa bile ana sınıfı açılması görevli ihtiyacını etkiler.",
        sourcePage: 3,
        sourceLabel: "222 · md. 14",
      },
      s: ["Okulun büyüklüğü görevli ihtiyacını etkiler.",
          "Ana sınıfının bulunması da dikkate alınır.",
          "Müdür ve müdür yardımcıları yönetim görevini üstlenir.",
          "Öğretmenler arasında gezici öğretmenler de vardır."],
      q: "Okulun hangi özelliği görevli ihtiyacını etkiler?", a: "Okulun büyüklüğü ve sınıf türleri.",
      h: "Önce okulun yapısına bak." },
    { id: "m2-takvim", e: "🗓️", t: "Okul takvimi", p: 4,
      story: {
        title: "Derslerden önceki hafta",
        scenes: [
          ["Takvim", "İlk ders 16 Eylül’de yapılacak.", "Ayşe öğretim yılının başlangıcını yazacak."],
          ["Hesap", "Ece takvimde bir hafta geri gidiyor.", "9 Eylül’ü işaretliyor."],
          ["Bitiş", "Ayşe son sınıf sınavlarının bittiği günü de buluyor.", "Öğretim yılının iki sınırı belli oluyor."],
        ],
        rule: "Öğretim yılı derslerin başlamasından bir hafta önce başlar.",
        note: "Son sınıf sınavlarının bittiği gün sona erer.",
        tip: "İlk ders 16 Eylül ise öğretim yılı 9 Eylül’de başlar.",
        sourcePage: 5,
        sourceLabel: "222 · md. 47",
      },
      s: ["Okulların açılma ve kapanma zamanlarını MEB **yönetmelikle** belirler.",
          "Öğretime ara verme zamanları da yönetmelikle belirlenir.",
          "Yaz tatili sınavların bitiminden yeni öğretim yılı başına kadar sürer.",
          "Öğretim yılı derslerden **bir hafta önce** başlar.",
          "Son sınıf sınavlarının bittiği gün sona erer."],
      q: "222’ye göre öğretim yılı ne zaman başlar?", a: "Derslerin başlamasından bir hafta önceki tarihte",
      h: "Öğretim yılı > ders yılı. Bir hafta önce başlar." },
    { id: "m2-kayit", e: "✍️", t: "Velinin yükümlülükleri", p: 4,
      story: {
        title: "Okula gelemeyen Efe",
        scenes: [
          ["Sabah", "Efe hastalanıyor.", "Babası okulun durumu bilmesi gerektiğini düşünüyor."],
          ["Bildirim", "Baba aynı gün okul idaresine haber veriyor.", "Efe’nin neden gelemediğini açıklıyor."],
          ["Hatırlatma", "Ayşe son günü beklemediği için teşekkür ediyor.", "Bildirim süresinin en çok üç gün olduğunu anlatıyor."],
        ],
        rule: "Çocuğun düzenli devamını sağlamak veli, vasi veya aile başkanının görevidir.",
        note: "Özür nedeniyle devamsızlık en geç üç gün içinde okul idaresine bildirilir.",
        tip: "Üç gün öğrencinin izin süresi değil, özrü bildirme süresidir.",
        sourcePage: 5,
        sourceLabel: "222 · md. 52",
      },
      s: ["Veli çocuğunu zamanında okula yazdırmakla yükümlüdür.",
          "Veli çocuğun okula düzenli devamını sağlar.",
          "Çocuk özrü yüzünden okula gidemezse veli bunu **en geç üç gün** içinde bildirir.",
          "Bildirim okul idaresine yapılır."],
      q: "222’ye göre veli çocuğun özrünü en geç kaç gün içinde okul idaresine bildirir?", a: "Üç gün",
      h: "Özür = 3 gün içinde haber." },
    { id: "m2-izin", e: "📝", t: "Devamsızlık ve izin", p: 6,
      story: {
        title: "Aile düğünü",
        scenes: [
          ["Talep", "Ada’nın ailesi düğün için dört gün izin istiyor.", "Ada’nın ailenin yanında kalması gerekiyor."],
          ["Kayıt", "Ayşe aynı yıl bu kapsamda 12 gün izin kullanıldığını görüyor.", "Üst sınır 15 gün."],
          ["Karar", "Okul idaresi talebi inceliyor.", "Bu kapsamda en fazla üç gün daha verilebilir."],
        ],
        rule: "Aile yanında kalmayı gerektiren belirtilen nedenlerle okul idaresi izin verebilir.",
        note: "Bu izinler bir yıl içinde toplam 15 günü geçemez.",
        tip: "Her başvuruda yeni 15 gün başlamaz, önce kullanılan günleri düş.",
        sourcePage: 6,
        sourceLabel: "222 · md. 54",
      },
      s: ["Devamsızlığın sebebini okul idaresi araştırır.",
          "Giderilemezse köyde muhtara, diğer yerlerde mülki amire bildirilir.",
          "Ailede ölüm, düğün gibi sebeplerle okul yılda en çok **15 gün** izin verir.",
          "Hastalık, sel, kar, deprem ve yangında öğrenci izinli sayılır."],
      q: "222’ye göre aile mazeretleri için okul idaresi bir yılda en çok kaç gün izin verebilir?", a: "15 gün",
      h: "Aile işi = yılda 15 gün." },
    { id: "m2-ceza", e: "💰", t: "Okula göndermeyen veli", p: 6,
      story: {
        title: "Bildirimden sonra",
        scenes: [
          ["Uyarı", "Muhtarlık veliye resmî bildirim yapıyor.", "Veli buna rağmen çocuğunu okula göndermiyor."],
          ["Takip", "Okul idaresi bildirimden sonraki devamsızlık günlerini belirliyor.", "İki ayrı gün kayda geçiyor."],
          ["Ayrım", "Ayşe dosyaya iki tarihi de yazıyor.", "Ceza hesabında her gün ayrı değerlendiriliyor."],
        ],
        rule: "Tebliğe rağmen çocuğunu göndermeyen veli veya vasiye idari para cezası verilir.",
        note: "Okul idaresi devam edilmeyen günleri tespit eder.",
        tip: "Önce tebliği kontrol et, ardından devam edilmeyen her günü hesaba kat.",
        sourcePage: 6,
        sourceLabel: "222 · md. 56",
      },
      s: ["Tebliğe rağmen çocuğunu okula göndermeyen veliye ceza verilir.",
          "Bu ceza bir **idarî para cezasıdır**.",
          "Çocuğun devam etmediği **her gün için** ayrı ayrı uygulanır.",
          "Okula devam etmeyen çağdaki çocuk hiçbir işte çalıştırılamaz."],
      q: "222’ye göre çocuğunu okula göndermeyen veliye hangi ceza verilir?", a: "Devam edilmeyen her gün için idarî para cezası",
      h: "Her gün ayrı ceza." },
    { id: "m2-gelir", e: "🏦", t: "İlköğretimin geliri", p: 10,
      story: {
        title: "Bütçedeki alt sınır",
        scenes: [
          ["Ders", "Deniz örnek bir bütçe hazırlıyor.", "Devlet gelirlerini 100 birim kabul ediyor."],
          ["Teklif", "Ayşe ilköğretim yardımı için iki birim ayırıyor.", "Ece alt sınırı hatırlatıyor."],
          ["Düzeltme", "Ayşe yardımı üç birime çıkarıyor.", "Böylece örnekteki asgari tutara ulaşıyor."],
        ],
        rule: "Devlet bütçesinden ilköğretime yapılacak yıllık yardım devlet gelirlerinin en az yüzde üçüdür.",
        note: "Bu oran bir alt sınırdır.",
        tip: "Yüzde üçü hesaplarken okulun gelirini değil devlet gelirini esas al.",
        sourcePage: 10,
        sourceLabel: "222 · md. 76",
      },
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
