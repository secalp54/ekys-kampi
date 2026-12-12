// Ünite 8 · 1 sayılı Cumhurbaşkanlığı Kararnamesi, 11. bölüm: Millî Eğitim Bakanlığı (md. 301–335).
// "p" = 05a dosyasının sayfası (tam metnin 162–175. sayfaları).

export const unit = {
  n: 8,
  title: '1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi',
  short: 'Millî Eğitim Bakanlığı bölümü',
  color: '#3A6EA5',
  e: '🏢',
  cards: [
    {
      "id": "ek-sinav",
      story: {
        title: "Sonuca itiraz",
        scenes: [
          ["Sonuç", "Bir aday Bakanlığın merkezî sınav sonucunu inceliyor.", "Hesaplamaya itiraz ediyor."],
          ["İşlem", "Ayşe itirazı inceleyecek birimi araştırıyor.", "Sınav sonuç belgeleriyle ilgili görevi buluyor."],
          ["Eşleştirme", "İtiraz işlemleri de aynı listede.", "Dosyayı ders kitabı işiyle karıştırmıyor."],
        ],
        rule: "Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü sınav itirazlarının incelenmesi işlemlerini yürütür.",
        note: "Sınav sonuç belgelerinin düzenlenmesi de bu kapsamdadır.",
        tip: "Sınav itirazı ile ilkokul kitabı hazırlatmayı aynı genel müdürlüğe verme.",
        sourcePage: 6,
        sourceLabel: "1 sayılı CBK · md. 313",
      },
      "e": "🔎",
      "t": "Sınav biriminin görev sınırı",
      "p": 6,
      "s": [
        "Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü merkezî yerleştirme sınavlarını planlar.",
        "Kendi sınavlarının sorularını hazırlar veya hazırlatır.",
        "Soruların güvenli saklanmasını sağlar.",
        "Sınav itirazlarını inceler."
      ],
      "q": "Sınav birimi soruların saklanmasından da sorumlu mudur?",
      "a": "Evet. Güvenlik tedbirlerini alır.",
      "h": "Sınavdan önce güvenlik, sonra itiraz.",
      "x": [
        "✅ Birim **sınav itirazlarını** inceler.",
        "❌ Birim **ilkokul ders kitaplarını** hazırlatıp kurula sunar."
      ],
      "practice": "Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğünün görevleri dışında kalan işlem hangisidir?"
    },
    {
      "id": "ek-temel",
      story: {
        title: "İlkokulun yeni kitabı",
        scenes: [
          ["Düzey", "Ece ikinci sınıf için ders kitabı hazırlama sürecini inceliyor.", "Önce okul kademesini belirliyor."],
          ["Hazırlık", "Temel Eğitim Genel Müdürlüğü kitabı hazırlatıyor.", "Dosya inceleme için hazır oluyor."],
          ["Sunum", "Genel müdürlük kitabı Talim ve Terbiye Kuruluna sunuyor.", "Ece iki kurumun rolünü ayırıyor."],
        ],
        rule: "Temel Eğitim Genel Müdürlüğü ilgili ders kitaplarını hazırlar veya hazırlatır.",
        note: "Hazırlanan kitapları Talim ve Terbiye Kuruluna sunar.",
        tip: "İlkokul kitabını kurula sunan birim soruluyorsa Temel Eğitim Genel Müdürlüğünü seç.",
        sourcePage: 3,
        sourceLabel: "1 sayılı CBK · md. 304",
      },
      "e": "🔎",
      "t": "İlkokul ders kitabını kim sunar?",
      "p": 3,
      "s": [
        "Önce okul kademesine bak.",
        "İlkokul için **Temel Eğitim** Genel Müdürlüğü görevlidir.",
        "Ders kitaplarını hazırlar veya hazırlatır.",
        "Sonra Talim ve Terbiye Kuruluna sunar."
      ],
      "q": "İlkokul kitabını hazırlatan birim kitabı nereye sunar?",
      "a": "Talim ve Terbiye Kuruluna.",
      "h": "Hazırlayan ile inceleyen farklıdır.",
      "x": [
        "✅ Kitabı **Temel Eğitim** Genel Müdürlüğü sunar.",
        "❌ Kitabı **Ortaöğretim** Genel Müdürlüğü sunar."
      ],
      "practice": "İlkokulda kullanılacak eğitim araçlarını hazırlatıp Talim ve Terbiye Kuruluna sunacak birim hangisidir?"
    },
    { id: "m8-kapsam", e: "📍", t: "Bakanlığın program görevi", p: 1,
      story: {
        title: "Program hazırlandıktan sonra",
        scenes: [
          ["Başlangıç", "Ece yeni ders programını açıyor.", "Kazandırılacak becerileri inceliyor."],
          ["Uygulama", "Okul programı uyguluyor.", "Zamanla güncelleme ihtiyacı beliriyor."],
          ["Devam", "Deniz Bakanlığın görev listesini gösteriyor.", "Tasarımın yanında uygulama ve güncelleme de var."],
        ],
        rule: "MEB eğitim ve öğretim programlarını tasarlar, uygular ve günceller.",
        note: "Eğitim hizmetlerini bu çerçevede yürütür ve denetler.",
        tip: "Programın hazırlanması Bakanlığın sorumluluğunu sona erdirmez.",
        sourcePage: 1,
        sourceLabel: "1 sayılı CBK · md. 301",
      },
      s: ["MEB okul öncesinden ortaöğretime kadar program tasarlar.",
          "Bu programları uygular ve günceller.",
          "Eğitim hizmetlerini yürütür ve denetler."],
      q: "Program uygulandıktan sonra MEB’in görevi biter mi?", a: "Hayır. Güncelleme ve denetim de görevleri arasındadır.",
      h: "Tasarla, uygula, güncelle." },
    { id: "m8-teskilat", e: "🏗️", t: "Üç teşkilat", p: 2,
      story: {
        title: "Üç dosya rafı",
        scenes: [
          ["Merkez", "Ayşe Bakanlık merkezinden gelen yazıları bir rafa koyuyor.", "Rafa merkez yazıyor."],
          ["Taşra", "İl ve ilçe müdürlüklerini ikinci gruba ayırıyor.", "Bu grup taşra teşkilatı."],
          ["Yurt dışı", "Türkiye dışındaki teşkilat için üçüncü raf açıyor.", "Böylece üç ana grubu tamamlıyor."],
        ],
        rule: "MEB merkez, taşra ve yurt dışı teşkilatından oluşur.",
        note: "İl ve ilçe aynı ana grubun içindedir.",
        tip: "İl ve ilçeyi ayrı ana teşkilatlar sayarsan yurt dışını gözden kaçırırsın.",
        sourcePage: 2,
        sourceLabel: "1 sayılı CBK · md. 302",
      },
      s: ["Bakanlık üç teşkilattan oluşur.",
          "**Merkez** teşkilatı.",
          "**Taşra** teşkilatı.",
          "Yurt dışı teşkilatı."],
      q: "MEB hangi teşkilatlardan oluşur?", a: "Merkez, taşra ve yurt dışı teşkilatı",
      h: "Merkez, taşra, yurt dışı." },
    { id: "m8-birim", e: "🗃️", t: "MEB’in hizmet birimleri", p: 2,
      story: {
        title: "Listenin sonundaki başkanlık",
        scenes: [
          ["Hazırlık", "Bora hizmet birimlerini listeliyor.", "Önce genel müdürlükleri yazıyor."],
          ["Eksik", "Ayşe Teftiş Kurulu Başkanlığını soruyor.", "Bora adında genel müdürlük geçmediğini söylüyor."],
          ["Kontrol", "Resmî listede başkanlığı da buluyorlar.", "Bora listeye ekliyor."],
        ],
        rule: "MEB hizmet birimleri arasında genel müdürlükler ve başkanlıklar yer alır.",
        note: "Teftiş Kurulu Başkanlığı bu birimlerdendir.",
        tip: "Yalnız adının sonuna bakarak bir başkanlığı hizmet birimleri dışına çıkarma.",
        sourcePage: 2,
        sourceLabel: "1 sayılı CBK · md. 303",
      },
      s: ["Temel Eğitim Genel Müdürlüğü bir hizmet birimidir.",
          "Ortaöğretim Genel Müdürlüğü de bu yapıdadır.",
          "Teftiş Kurulu Başkanlığı da hizmet birimleri arasında yer alır."],
      q: "Hizmet birimlerinin tümü genel müdürlük müdür?", a: "Hayır. Teftiş Kurulu Başkanlığı da bir hizmet birimidir.",
      h: "Birim adının sonuna dikkat et." },
    { id: "m8-mulga", e: "🆕", t: "🆕 Kaldırılan genel müdürlük", p: 2,
      story: {
        title: "Eski adres defteri",
        scenes: [
          ["Arşiv", "Ayşe eski bir yazıda Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğünü görüyor.", "Adresi kopyalamadan önce duruyor."],
          ["Karşılaştırma", "Kararnamede eski başlığın yanında mülga yazıyor.", "Bu söz hükmün kaldırıldığını gösteriyor."],
          ["Güncelleme", "Ayşe eski adı güncel birim olarak kullanmıyor.", "Değişiklik tarihini not ediyor."],
        ],
        rule: "Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğüne ilişkin hüküm kaldırılmıştır.",
        note: "Değişiklik 28 Aralık 2024 tarihli Resmî Gazete’de yayımlanmıştır.",
        tip: "Eski başlığın metinde görünmesi yetmez, yanındaki mülga kaydını kontrol et.",
        sourcePage: 6,
        sourceLabel: "1 sayılı CBK · md. 312",
      },
      s: ["**Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü** kaldırıldı.",
          "Bu değişiklik 28 Aralık 2024 tarihli Resmî Gazete’de yayımlandı."],
      q: "Aralık 2024’te kaldırılan MEB genel müdürlüğü hangisidir?", a: "Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü",
      h: "Mülga, yürürlükten kaldırılmış demektir." },
    { id: "m8-ttk", e: "📘", t: "Talim ve Terbiye Kurulu", p: 9,
      story: {
        title: "Bilimsel görüş arayışı",
        scenes: [
          ["Soru", "Ece öğretim programı üzerine bilimsel inceleme yapacak organı arıyor.", "İki kurul adı görüyor."],
          ["Anahtar", "Deniz metindeki danışma ve inceleme sözlerini gösteriyor.", "Ece bunları denetimden ayırıyor."],
          ["Seçim", "Ece Talim ve Terbiye Kurulu Başkanlığını işaretliyor.", "Seçimini görevin niteliğiyle açıklıyor."],
        ],
        rule: "Talim ve Terbiye Kurulu Başkanlığı Bakanlığın bilimsel danışma ve inceleme organıdır.",
        note: "Bu tanım kurulun Bakanlık içindeki işlevini açıklar.",
        tip: "Bilimsel danışma ifadesi Teftiş Kurulunu değil Talim ve Terbiye Kurulunu gösterir.",
        sourcePage: 9,
        sourceLabel: "1 sayılı CBK · md. 319",
      },
      s: ["Talim ve Terbiye Kurulu, Bakanlığın **bilimsel danışma ve inceleme** organıdır.",
          "Eğitim programlarını ve ders kitaplarını hazırlatır ve inceler.",
          "Görüşünü Bakana sunar.",
          "Yurt dışı diplomalarının denkliğine ilişkin ilke kararlarını da Bakanın onayına sunar."],
      q: "MEB’in bilimsel danışma ve inceleme organı hangisidir?", a: "Talim ve Terbiye Kurulu Başkanlığı",
      h: "TTK = programın ve kitabın bekçisi." },
    { id: "m8-tasra", e: "🗺️", t: "Taşra teşkilatı", p: 12,
      story: {
        title: "İlçeden ile",
        scenes: [
          ["Harita", "Ayşe okulun bağlı olduğu ilçeyi işaretliyor.", "İlçenin millî eğitim müdürlüğünü gösteriyor."],
          ["Bağlantı", "Bora ildeki müdürlüğün rolünü soruyor.", "Ayşe iki müdürlüğü aynı haritada birleştiriyor."],
          ["Sonuç", "İlçenin görevlerini yürütürken ile karşı da sorumlu olduğunu görüyorlar.", "Haritaya bu bağı ekliyorlar."],
        ],
        rule: "Her il ve ilçede millî eğitim müdürlüğü kurulur.",
        note: "İlçe müdürlüğü görev ve hizmetlerinde il millî eğitim müdürlüğüne karşı da sorumludur.",
        tip: "Sorudaki “de” sözcüğünü koru, il müdürlüğünü tek sorumluluk makamı sayma.",
        sourcePage: 12,
        sourceLabel: "1 sayılı CBK · md. 327",
      },
      s: ["Bakanlık taşra teşkilatı kurmaya yetkilidir.",
          "Her **ilde ve ilçede** bir millî eğitim müdürlüğü kurulur.",
          "İlçe müdürlüğü il millî eğitim müdürlüğüne karşı da **sorumludur**.",
          "Müdürlükler nüfusa ve öğrenci sayısına göre farklı tiplerde kurulabilir."],
      q: "İlçe millî eğitim müdürlükleri kime karşı da sorumludur?", a: "İl millî eğitim müdürlüklerine",
      h: "Her il ve ilçede bir müdürlük." },
    { id: "m8-ders", e: "🕘", t: "Öğretmenin ders yükü", p: 13,
      story: {
        title: "Ders dağılımından önce",
        scenes: [
          ["Plan", "Deniz öğretmenlerin ders çizelgesini hazırlıyor.", "Ece alanına göre aylık karşılığı okutacağı dersleri soruyor."],
          ["Belge", "Ayşe okulun geçen yılki çizelgesini getiriyor.", "Deniz genel kuralın kaynağını arıyor."],
          ["Dayanak", "Bakanlığın yönetmeliğini açıyorlar.", "Çizelgeyi bu düzenlemeye göre inceliyorlar."],
        ],
        rule: "Alanlara göre aylık karşılığı okutulacak dersleri Bakanlık yönetmelikle belirler.",
        note: "Okulun haftalık çizelgesi bu düzenlemenin yerini tutmaz.",
        tip: "Yetkili makam MEB, düzenleme türü yönetmeliktir.",
        sourcePage: 13,
        sourceLabel: "1 sayılı CBK · md. 334",
      },
      s: ["Öğretmenin aylık karşılığı okutacağı dersleri Bakanlık belirler.",
          "Bu belirleme **yönetmelikle** yapılır.",
          "Dersler öğretmenin alanına göre belirlenir."],
      q: "Öğretmenlerin aylık karşılığı okutacağı dersler nasıl belirlenir?", a: "Bakanlıkça yürürlüğe konulan yönetmelikle",
      h: "Maaş karşılığı ders = Bakanlık yönetmeliği." },
  ],
};

export const rows = `
8|1|Program görevi|MEB öğretim programını tasarladıktan sonra hangi sorumluluğu taşır?|Programı uygulamak ve güncellemek|Belediye bütçesini onaylamak|Mahkeme kurmak|Kanun çıkarmak|Programın hazırlanmasıyla görev bitmez. Uygulama ve güncelleme de MEB’e aittir.
8|2|Teşkilat|1 sayılı CBK’ya göre Millî Eğitim Bakanlığı hangi teşkilatlardan oluşur?|Merkez, taşra ve yurt dışı|Merkez ve taşra|Merkez, bölge ve taşra|Merkez, il ve okul|Madde 302’ye göre Bakanlık merkez, taşra ve yurt dışı teşkilatından oluşur.
8|2|Mülga birim|28 Aralık 2024 tarihli değişiklikle MEB’in hangi genel müdürlüğü kaldırılmıştır?|Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü|Temel Eğitim Genel Müdürlüğü|Hayat Boyu Öğrenme Genel Müdürlüğü|Yenilik ve Eğitim Teknolojileri Genel Müdürlüğü|Madde 303/ğ ve madde 312 bu tarihte mülga olmuştur.
8|2|Hizmet birimi|Aşağıdakilerden hangisi 1 sayılı CBK md. 303’e göre MEB’in hizmet birimlerinden biridir?|Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü|Öğretmen Yetiştirme ve Geliştirme Genel Müdürlüğü|Yükseköğretim Kurulu|Eğitim Araştırma ve Geliştirme Dairesi Başkanlığı|Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü (h) bendindedir. Öğretmen Yetiştirme GM kaldırılmıştır.
8|9|TTK|1 sayılı CBK’ya göre Millî Eğitim Bakanlığının bilimsel danışma ve inceleme organı hangisidir?|Talim ve Terbiye Kurulu Başkanlığı|Teftiş Kurulu Başkanlığı|Strateji Geliştirme Başkanlığı|Millî Eğitim Şûrası|Madde 319’a göre Talim ve Terbiye Kurulu Başkanlığı bu organdır.
8|9|TTK görevi|Eğitim ve öğretim plan ve programlarını, ders kitaplarını hazırlatmak ve incelemek hangi birimin görevidir?|Talim ve Terbiye Kurulu|Temel Eğitim Genel Müdürlüğü|Teftiş Kurulu|Personel Genel Müdürlüğü|Madde 319’a göre bu görev Talim ve Terbiye Kuruluna aittir.
8|12|Taşra|1 sayılı CBK’ya göre millî eğitim müdürlükleri nerelerde kurulur?|Her ilde ve ilçede|Yalnızca illerde|Bölge merkezlerinde|Nüfusu 100.000’i geçen ilçelerde|Madde 327’ye göre her ilde ve ilçede bir millî eğitim müdürlüğü kurulur.
8|12|İlçe sorumluluğu|1 sayılı CBK’ya göre ilçe millî eğitim müdürlükleri görev ve hizmetleri yürütürken kime karşı da sorumludur?|İl millî eğitim müdürlüklerine|Kaymakamlığa bağlı belediyeye|Bakanlık müfettişlerine|Okul aile birliklerine|Madde 327’ye göre ilçe müdürlükleri il millî eğitim müdürlüklerine karşı da sorumludur.
8|13|Ders yükü|1 sayılı CBK’ya göre öğretmenlerin alanlarına göre aylık karşılığı okutacağı dersler nasıl belirlenir?|Bakanlık tarafından yürürlüğe konulan yönetmelikle|Cumhurbaşkanı kararıyla|Valilik genelgesiyle|Okul müdürünün kararıyla|Madde 334’e göre bu dersler Bakanlık yönetmeliğiyle belirlenir.
8|3|İlkokul ders kitabını kim sunar?|İlkokulda kullanılacak eğitim araçlarını hazırlatıp Talim ve Terbiye Kuruluna sunacak birim hangisidir?|Temel Eğitim Genel Müdürlüğü|Ortaöğretim Genel Müdürlüğü|Personel Genel Müdürlüğü|Teftiş Kurulu Başkanlığı|İlkokul temel eğitim kapsamındadır. Kurula sunma işi ilgili kademenin genel müdürlüğündedir.
8|6|Sınav biriminin görev sınırı|Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğünün görevleri dışında kalan işlem hangisidir?|İlkokul ders kitabını hazırlatıp kurula sunmak|Sınav sonuç belgelerini düzenlemek|Sınav itirazlarını incelemek|Ölçme tekniklerini araştırmak|Kitap hazırlatıp sunmak Temel Eğitim Genel Müdürlüğünün görevidir. Diğer üç işlem sınav birimine aittir.
`;
