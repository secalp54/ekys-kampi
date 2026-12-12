// Ünite 1 · 1739 sayılı Millî Eğitim Temel Kanunu.

export const unit = {
  n: 1,
  title: '1739 Millî Eğitim Temel Kanunu',
  short: 'Amaçlar ve ilkeler',
  color: '#1F4E79',
  e: '📜',
  cards: [
    {
      "id": "ek-dis",
      "e": "🔎",
      "t": "Yurt dışında eğitim hizmetleri",
      "p": 16,
      "s": [
        "Türk vatandaşları yurt dışında öğrenim görebilir.",
        "Bu eğitimle ilgili devlet hizmetlerini **MEB** düzenler.",
        "Uzmanlık eğitimi de bu kapsama girer.",
        "Askerî öğrenciler bu kuralın dışındadır."
      ],
      "q": "Yurt dışı eğitim hizmetlerinde hangi grup kapsam dışıdır?",
      "a": "Askerî öğrenciler.",
      "h": "Önce öğrencinin statüsüne bak.",
      "x": [
        "✅ Yurt dışında okuyan **sivil** Türk öğrenci kapsamdadır.",
        "❌ Yurt dışında okuyan **askerî** Türk öğrenci kapsamdadır."
      ],
      "practice": "1739’a göre yurt dışında uzmanlık eğitimi alan sivil bir Türk vatandaşına ilişkin eğitim hizmetlerini düzenleme sorumluluğu kimdedir?"
    },
    { id: "m1-amac", e: "🎯", t: "Genel amaç ve özel amaç", p: 2,
      s: ["Genel amaçlar bütün eğitim sistemine yön verir.",
          "Özel amaçlar okulun türüne ve derecesine göre belirlenir.",
          "Okulun özel amaçları genel amaçlara ve temel ilkelere uyar."],
      q: "Okulun özel amaçları neye uygun olmalıdır?", a: "Genel amaçlara ve temel ilkelere.",
      h: "Sistem bütünü, okul bir parçayı gösterir." },
    { id: "m1-ilke1", e: "🧱", t: "Yöneltme ve fırsat eşitliği", p: 2,
      s: ["Öğretmen öğrencinin ilgisini ve yeteneğini tanır.",
          "Buna uygun program önermesi **yöneltmedir**.",
          "Maddi imkânı sınırlı başarılı öğrenciye burs verilmesi farklıdır.",
          "Burs **fırsat eşitliğini** destekler."],
      q: "Yeteneğe uygun okul önerisi hangi ilkeye dayanır?", a: "Yöneltme.",
      h: "Program seçimi ile maddi desteği ayır." },
    { id: "m1-ilke2", e: "🧱", t: "Karma eğitimde kural ve istisna", p: 4,
      s: ["Kız ve erkek öğrencilerin birlikte öğrenim görmesi esastır.",
          "Eğitimin türü ve koşullar bazı okullarda ayrımı gerektirebilir.",
          "Bu durumda okul yalnız kızlara veya yalnız erkeklere ayrılabilir."],
      q: "Karma eğitim her okul için istisnasız mı uygulanır?", a: "Hayır. Eğitimin türü, imkânlar ve zorunluluklar dikkate alınır.",
      h: "Esas sözü istisnaya izin verir.",
      x: ["✅ Karma eğitim **esastır**.","❌ Karma eğitim **istisnasızdır**."] },
    { id: "m1-yapi", e: "🏛️", t: "Örgün ve yaygın eğitim", p: 5,
      s: ["Sistem iki ana bölümden oluşur.",
          "Bunlar **örgün eğitim** ve yaygın eğitimdir.",
          "Örgün eğitim okul öncesi, ilköğretim, ortaöğretim ve yükseköğretimdir.",
          "Yaygın eğitim okul dışındaki eğitimdir."],
      q: "1739’a göre millî eğitim sistemi hangi iki ana bölümden oluşur?", a: "Örgün eğitim ve yaygın eğitim",
      h: "Örgün = okul. Yaygın = okul dışı." },
    { id: "m1-cag", e: "🧒", t: "Mecburi ilköğretim çağı", p: 6,
      s: ["Mecburi ilköğretim çağı **6 ile 14 yaş** arasıdır.",
          "Okula kayıt için çocuğun o yılın **31 Aralık** tarihinde 72 ayını doldurması gerekir."],
      q: "İlkokula kayıt için çocuk hangi tarihte kaç ayını doldurmuş olmalıdır?", a: "O yılın 31 Aralık tarihinde 72 ay",
      h: "72 ay = 6 yaş. Tarih 31 Aralık." },
    { id: "m1-orta", e: "🎓", t: "Ortaöğretim", p: 7,
      s: ["Ortaöğretim ilköğretime dayalı eğitimdir.",
          "Ortaöğretim **dört yıllık zorunlu** eğitimdir.",
          "Böylece zorunlu eğitim toplam 12 yıl olur."],
      q: "1739’a göre ortaöğretim kaç yıllık zorunlu eğitimdir?", a: "Dört yıl",
      h: "4 + 4 + 4 = 12 yıl zorunlu." },
    { id: "m1-ogretmen", e: "🧑‍🏫", t: "Öğretmenin yaz izni", p: 13,
      s: ["Öğretmen yaz tatilinde **aralıksız iki ay** izinlidir.",
          "Mesleki çalışmalar bu süreyi kısaltamaz.",
          "Öğretmen kalan tatil zamanında belirlenen çalışmalara katılır."],
      q: "Mesleki çalışma için yaz izni bölünebilir mi?", a: "Hayır. İki aylık izin korunur.",
      h: "Çalışma izin dışında yapılır.",
      x: ["✅ İzin **aralıksız** verilir.","❌ İzin **ikiye bölünür**."] },
    { id: "m1-meb", e: "🏢", t: "Sorumluluk MEB’dedir", p: 15,
      s: ["Eğitimin yürütülmesinden MEB sorumludur.",
          "Gözetim ve denetim de **Millî Eğitim Bakanlığına** aittir.",
          "Bakanlık bu hizmeti **Devlet adına** yürütür."],
      q: "1739’a göre eğitim hizmetlerinin yürütülmesi, gözetimi ve denetiminden kim sorumludur?", a: "Millî Eğitim Bakanlığı",
      h: "Yürütür, gözetir, denetler: MEB." },
  ],
};

export const rows = `
1|2|Genel amaçlar|Bir okul özel amaçlarını belirlerken hangi ölçütleri birlikte gözetmelidir?|Genel amaçlar ve temel ilkeler|Bina yaşı ve kat sayısı|Yalnız sınav sonuçları|Yalnız veli tercihleri|Okulun türü değişse de genel amaçlara ve temel ilkelere uygunluk aranır.
1|2|Burs|Başarılı bir öğrencinin maddi engelleri bursla aşması hangi ilkeyi örnekler?|Fırsat ve imkân eşitliği|Yöneltme|Karma eğitim|Planlılık|Burs öğrencinin ekonomik engeli aşmasına yardım eder.
1|2|Yöneltme|Fertlerin ilgi, istidat ve kabiliyetleri doğrultusunda çeşitli programlara veya okullara yönlendirilerek yetiştirilmesini öngören ilke hangisidir?|Yöneltme|Süreklilik|Planlılık|Bilimsellik|Yöneltme ilkesi 1739 md. 6’dadır.
1|2|İlkeler|Aşağıdakilerden hangisi 1739 sayılı Kanun’daki temel ilkelerden biri değildir?|Rekabet|Laiklik|Karma eğitim|Her yerde eğitim|Rekabet bir temel ilke değildir. Laiklik md. 12, karma eğitim md. 15, her yerde eğitim md. 17’dedir.
1|4|Karma eğitim|1739’a göre karma eğitim için hangi yorum doğrudur?|Esastır ancak istisnaları vardır|Yalnız liselerde uygulanır|Her durumda zorunludur|Yalnız özel okullarda uygulanır|Eğitim türü, imkânlar ve zorunluluklar dikkate alınır.
1|3|Laiklik|1739’a göre din kültürü ve ahlak öğretiminin zorunlu olduğu kademeler hangi ilke kapsamında belirtilir?|Laiklik|Bilimsellik|Planlılık|Süreklilik|Laiklik ilkesi ilk ve ortaöğretimde bu dersin zorunluluğunu da düzenler.
1|5|Sistem|1739 sayılı Kanun’a göre Türk millî eğitim sistemi hangi iki ana bölümden oluşur?|Örgün eğitim ve yaygın eğitim|Resmî ve özel eğitim|Temel ve mesleki eğitim|Zorunlu ve isteğe bağlı eğitim|Madde 18’e göre sistem örgün eğitim ve yaygın eğitim olmak üzere iki ana bölümden oluşur.
1|6|Çağ|1739 sayılı Kanun’a göre mecburi ilköğretim çağı hangi yaşları kapsar?|6–14|5–13|7–15|6–18|Madde 22’ye göre mecburi ilköğretim çağı 6–14 yaş grubundaki çocukları kapsar.
1|6|72 ay|İlkokula kayıt için çocuğun hangi tarihte 72 ayını doldurmuş olması gerekir?|Kayıt yılının 31 Aralık tarihinde|Eylül ayının ilk gününde|Kayıt yılının 1 Ocak tarihinde|Okulların açıldığı gün|Madde 22’ye göre o yılın 31 Aralık tarihinde 72 ayını dolduran çocukların kaydı yapılır.
1|7|Ortaöğretim|1739 sayılı Kanun’a göre ortaöğretimin süresi ve niteliği hangisidir?|Dört yıllık zorunlu eğitim|Üç yıllık isteğe bağlı eğitim|Dört yıllık isteğe bağlı eğitim|İki yıllık zorunlu eğitim|Madde 26’ya göre ortaöğretim dört yıllık zorunlu eğitimdir.
1|13|Mesleki çalışma|Yazın mesleki çalışma planlayan okul hangi koşulu korumalıdır?|İki aylık kesintisiz izni|Bir aylık kesintisiz izni|İznin ikiye bölünmesini|Tüm yazın çalışma dışı olmasını|Çalışma iki aylık izin dışında planlanır.
1|13|Yaz izni|1739 sayılı Kanun’a göre öğretmenler yaz tatilinde ne kadar süre izinli sayılır?|Aralıksız iki ay|Bir ay|Kırk beş gün|Üç ay|Madde 50/A’ya göre öğretmenler yaz tatilinde aralıksız iki ay izinlidir.
1|15|Sorumluluk|1739 sayılı Kanun’a göre eğitim hizmetlerinin yürütülmesi, gözetim ve denetiminden kim sorumludur?|Millî Eğitim Bakanlığı|Valilikler|Talim ve Terbiye Kurulu|Okul müdürlükleri|Madde 56’ya göre bu sorumluluk Millî Eğitim Bakanlığına aittir.
1|16|Yurt dışında eğitim hizmetleri|1739’a göre yurt dışında uzmanlık eğitimi alan sivil bir Türk vatandaşına ilişkin eğitim hizmetlerini düzenleme sorumluluğu kimdedir?|Millî Eğitim Bakanlığı|Dışişleri Bakanlığı|İçişleri Bakanlığı|Millî Savunma Bakanlığı|Yurt dışında bulunmak tek başına Dışişleri Bakanlığını yetkili kılmaz. Eğitim hizmeti MEB’in sorumluluğundadır.
`;
