// Ünite 4 · 657 sayılı Devlet Memurları Kanunu: disiplin ve görevden uzaklaştırma.

export const unit = {
  n: 4,
  title: '657 sayılı Devlet Memurları Kanunu',
  short: 'Disiplin cezaları ve itiraz',
  color: '#A23B5B',
  e: '⚠️',
  cards: [
    {
      "id": "ek-devamsiz",
      story: {
        title: "Dört ayrı dönem",
        scenes: [
          ["Çizelge", "Deniz bir memurun aynı yıldaki devamsızlıklarını inceliyor.", "Dört ayrı dönemde beşer gün var."],
          ["Kontrol", "Günlerin tümü özürsüz.", "Ayşe dört dönemi topluyor."],
          ["Sonuç", "Toplam yirmi gün ediyor.", "Aralarda çalışılmış olması toplamı değiştirmiyor."],
        ],
        rule: "Bir yılda toplam yirmi gün özürsüz göreve gelmemek memurluktan çıkarma cezasını gerektirir.",
        note: "Bu hüküm günlerin aralıksız olmasını aramaz.",
        tip: "Bir yıl içindeki ayrı özürsüz günleri de toplama kat.",
        sourcePage: 66,
        sourceLabel: "657 · md. 125/E",
      },
      "e": "🔎",
      "t": "Özürsüz devamsızlıkta toplam gün",
      "p": 66,
      "s": [
        "Önce devamsızlığın özürsüz olup olmadığına bak.",
        "Bir yıl içindeki özürsüz günleri topla.",
        "Toplam **yirmi gün** memurluktan çıkarma cezasını gerektirir.",
        "Günlerin art arda gelmesi şart değildir."
      ],
      "q": "Ayrı aylardaki özürsüz günler birlikte sayılır mı?",
      "a": "Evet. Aynı bir yıllık dönemdeki günler toplanır.",
      "h": "Toplam sözüne dikkat et.",
      "x": [
        "✅ Yirmi gün **aralıklı olabilir**.",
        "❌ Yirmi gün **kesintisiz olmalıdır**."
      ],
      "practice": "Bir memur aynı yıl içinde on ayrı ayda ikişer gün özürsüz işe gelmemiştir. 657’de bu toplam için öngörülen ceza nedir?"
    },
    {
      "id": "ek-silme",
      story: {
        title: "Beş yıl dolunca",
        scenes: [
          ["Takvim", "Bir memurun kınama cezasının uygulanmasından beş yıl geçiyor.", "Kayıt hâlâ dosyada."],
          ["İstek", "Memur atamaya yetkili amire başvuruyor.", "Kaydın silinmesini istiyor."],
          ["İnceleme", "Amir bu dönemdeki davranışları değerlendiriyor.", "Yalnız sürenin geçmesiyle kayıt silinmiyor."],
        ],
        rule: "Uyarma ve kınamada uygulamadan beş yıl sonra silme talep edilebilir.",
        note: "Aylıktan kesmede başvuru için on yıl beklenir.",
        tip: "Beş yılın dolması kınama kaydını kendiliğinden silmez.",
        sourcePage: 70,
        sourceLabel: "657 · md. 133",
      },
      "e": "🔎",
      "t": "Disiplin kaydının silinmesi",
      "p": 70,
      "s": [
        "Süre cezanın uygulandığı gün başlar.",
        "Uyarma ve kınama için **beş yıl** beklenir.",
        "Aylıktan kesme için süre **on yıldır**.",
        "Memur atamaya yetkili amire başvurur.",
        "Amir bu süredeki davranışları değerlendirir."
      ],
      "q": "Süre dolduğunda ceza kendiliğinden silinir mi?",
      "a": "Hayır. Başvuru ve değerlendirme gerekir.",
      "h": "Süre başvuru hakkı verir.",
      "x": [
        "✅ Kınama için beş yıl sonra **başvurulur**.",
        "❌ Kınama beş yıl sonra **otomatik silinir**."
      ],
      "practice": "Aylıktan kesme cezası altı yıl önce uygulanan memur kaydını sildirmek istiyor. Hangi gerekçeyle henüz erken olduğu söylenebilir?"
    },
    { id: "m4-bes", e: "🪜", t: "Beş disiplin cezası", p: 64,
      story: {
        title: "Beş basamak",
        scenes: [
          ["Hazırlık", "Ayşe beş cezanın adını kartlara yazıyor.", "En alta uyarmayı koyuyor."],
          ["Orta sıra", "Önce kınama geliyor.", "Sonra aylıktan kesme ve kademe ilerlemesinin durdurulması geliyor."],
          ["Son kart", "Ayşe en üste memurluktan çıkarmayı yerleştiriyor.", "Masada beş basamak oluşuyor."],
        ],
        rule: "En hafif disiplin cezası uyarma, en ağırı devlet memurluğundan çıkarmadır.",
        note: "Aylıktan kesme sıralamada üçüncü cezadır.",
        tip: "Kınama ile kademe ilerlemesinin durdurulması arasında aylıktan kesme vardır.",
        sourcePage: 64,
        sourceLabel: "657 · md. 125",
      },
      s: ["Uyarma ve **kınama**.",
          "Aylıktan kesme.",
          "Kademe ilerlemesinin durdurulması.",
          "Devlet memurluğundan çıkarma."],
      q: "En hafif ve en ağır disiplin cezası hangileridir?", a: "En hafif uyarma, en ağır Devlet memurluğundan çıkarma",
      h: "U-K-A-K-Ç: Uyar, Kına, Aylık kes, Kademe durdur, Çıkar." },
    { id: "m4-tanim", e: "📏", t: "Cezaların anlamı", p: 64,
      story: {
        title: "Bordro örneği",
        scenes: [
          ["Çalışma", "Ayşe örnek bordroya 24 bin lira brüt aylık yazıyor.", "Net tutarı kapatıyor."],
          ["Alt sınır", "Bora brüt aylığı otuza bölüyor.", "Sonuç 800 lira."],
          ["Üst sınır", "Ayşe aynı tutarı sekize bölüyor.", "Bu kez sonuç üç bin lira."],
        ],
        rule: "Aylıktan kesme cezası brüt aylığın otuzda biri ile sekizde biri arasındadır.",
        note: "Örnekteki tutarlar yalnızca oran hesabını gösterir.",
        tip: "Kesinti hesabının başlangıç noktası net ödeme değil brüt aylıktır.",
        sourcePage: 65,
        sourceLabel: "657 · md. 125/C",
      },
      s: ["**Uyarma**, daha dikkatli olması gerektiğinin yazıyla bildirilmesidir.",
          "**Kınama**, kusurlu olduğunun yazıyla bildirilmesidir.",
          "Aylıktan kesme, brüt aylıktan otuzda bir ile sekizde bir arası kesintidir.",
          "Kademe durdurma, kademe ilerlemesinin 1 ile 3 yıl durdurulmasıdır.",
          "Çıkarma, bir daha memurluğa atanmamak üzere memurluktan çıkarmaktır."],
      q: "Aylıktan kesme cezasında brüt aylıktan ne kadar kesinti yapılır?", a: "1/30 ile 1/8 arası",
      h: "Uyarma = dikkat et. Kınama = kusurlusun.",
      x: ["✅ \"Daha dikkatli olmalısınız\" yazısı **uyarma**dır.","✅ \"Kusurlu bulundunuz\" yazısı **kınama**dır."] },
    { id: "m4-zaman", e: "⏱️", t: "🆕 Zamanaşımı", p: 67,
      story: {
        title: "İki tarihli dosya",
        scenes: [
          ["Olay", "İnceleme dosyasında fiilin işlendiği tarih var.", "Yetkili amir olayı daha sonra öğreniyor."],
          ["Takvim", "Olayın kınama gerektirdiği varsayılıyor.", "Ayşe öğrenme tarihini işaretliyor."],
          ["İlk adım", "Soruşturmaya başlama süresini buradan sayıyor.", "Bir aylık sınırı not ediyor."],
        ],
        rule: "İlk dört disiplin cezasında soruşturmaya öğrenmeden itibaren bir ay içinde başlanır.",
        note: "Memurluktan çıkarmada kovuşturmaya başlama süresi altı aydır.",
        tip: "Başlama süresi sorulduğunda fiilin öğrenildiği tarihi bul.",
        sourcePage: 68,
        sourceLabel: "657 · md. 127",
      },
      s: ["Fiilin öğrenilmesinden itibaren ilk dört cezada **bir ay** içinde soruşturmaya başlanmalıdır.",
          "Memurluktan çıkarmada **altı ay** içinde kovuşturmaya başlanmalıdır.",
          "Fiilden itibaren iki yıl içinde ceza verilmezse yetki zamanaşımına uğrar.",
          "Bu iki yıl fıkrası Ocak 2026’da değişti."],
      q: "Kınama gerektiren fiili öğrenen amir ne kadar sürede soruşturmaya başlamalıdır?", a: "Bir ay içinde",
      h: "1 ay, 6 ay, 2 yıl." },
    { id: "m4-karar", e: "📅", t: "Karar süreleri", p: 68,
      story: {
        title: "Dosya kurula ulaştı",
        scenes: [
          ["Dosya", "Kademe ilerlemesinin durdurulması gündemde.", "Soruşturma dosyası hazır."],
          ["Gönderim", "Dosya on beş günlük süre içinde kurula gönderiliyor.", "Kurul teslim tarihini kaydediyor."],
          ["Karar", "Kurul karar bildirme süresini teslimden başlatıyor.", "Bu aşama için otuz günü var."],
        ],
        rule: "Dosya yetkili disiplin kuruluna 15 gün içinde verilir.",
        note: "Kurul dosyayı aldığı tarihten itibaren 30 gün içinde kararını bildirir.",
        tip: "Dosyayı gönderme süresi 15 gün, kurulun karar süresi 30 gündür.",
        sourcePage: 68,
        sourceLabel: "657 · md. 128",
      },
      s: ["Uyarma, kınama ve aylıktan kesme **15 gün** içinde verilir.",
          "Süre soruşturmanın tamamlandığı günden başlar.",
          "Kademe durdurmada dosya 15 gün içinde disiplin kuruluna gider.",
          "Kurul dosyayı aldıktan sonra **30 gün** içinde karar verir.",
          "Memurluktan çıkarmada yüksek disiplin kurulu en çok altı ayda karar verir."],
      q: "Disiplin kurulu kademe durdurma dosyasını aldıktan sonra kaç gün içinde karar verir?", a: "30 gün",
      h: "Amir 15 gün. Kurul 30 gün. Yüksek kurul 6 ay." },
    { id: "m4-savunma", e: "🗣️", t: "Savunma hakkı", p: 69,
      story: {
        title: "Beş günlük taslak",
        scenes: [
          ["Yazı", "Savunma isteminin taslağında beş gün yazıyor.", "Ayşe süreyi kontrol ediyor."],
          ["Düzeltme", "Soruşturmayı yapan görevli süreyi sekiz güne çıkarıyor.", "Memura savunma fırsatı veriliyor."],
          ["Sonuç", "Memur süresinde açıklamasını sunuyor.", "Dosyaya savunması ekleniyor."],
        ],
        rule: "Savunma için en az yedi gün verilmelidir.",
        note: "Usulüne uygun süre içinde savunma yapmayan kişi bu hakkından vazgeçmiş sayılır.",
        tip: "Yedi gün alt sınırdır, sekiz günlük süre bu koşulu karşılar.",
        sourcePage: 69,
        sourceLabel: "657 · md. 130",
      },
      s: ["Savunması alınmadan memura disiplin cezası verilemez.",
          "Savunma için en az **7 gün** süre verilir.",
          "Bu sürede savunma yapmayan memur savunma hakkından **vazgeçmiş** sayılır."],
      q: "Savunma için memura en az kaç gün süre verilir?", a: "7 gün",
      h: "Savunmasız ceza yok. Süre en az 7 gün." },
    { id: "m4-itiraz", e: "📮", t: "İtiraz", p: 70,
      story: {
        title: "İki ayrı zarf",
        scenes: [
          ["Tebliğ", "Ayşe iki örnek karar hazırlıyor.", "Birinde aylıktan kesme, diğerinde kademe durdurma yazıyor."],
          ["Adres", "İlk zarf disiplin kuruluna gidiyor.", "İkinci zarf yüksek disiplin kuruluna ayrılıyor."],
          ["Süre", "Bora iki zarfa da aynı hatırlatmayı ekliyor.", "Tebliğden itibaren yedi gün içinde itiraz edilebilir."],
        ],
        rule: "Uyarma, kınama ve aylıktan kesmeye disiplin kurulunda itiraz edilir.",
        note: "Kademe ilerlemesinin durdurulmasında yetkili makam yüksek disiplin kuruludur.",
        tip: "Ceza türü itiraz merciini değiştirir, yedi günlük süreyi değiştirmez.",
        sourcePage: 70,
        sourceLabel: "657 · md. 135",
      },
      s: ["Uyarma, kınama ve aylıktan kesmeye **disiplin kuruluna** itiraz edilir.",
          "Kademe durdurmaya **yüksek disiplin kuruluna** itiraz edilir.",
          "İtiraz süresi kararın tebliğinden itibaren **7 gündür**.",
          "İtiraz mercii 30 gün içinde karar verir.",
          "Süresinde itiraz edilmeyen ceza kesinleşir."],
      q: "Kademe ilerlemesinin durdurulması cezasına nereye itiraz edilir?", a: "Yüksek disiplin kuruluna",
      h: "Hafif üç ceza: disiplin kurulu. Kademe: yüksek kurul. Süre 7 gün." },
    { id: "m4-uzak", e: "🚪", t: "Görevden uzaklaştırma", p: 71,
      story: {
        title: "Üçüncü ayın sonu",
        scenes: [
          ["Tedbir", "Bir memur disiplin kovuşturması nedeniyle görevden uzaklaştırılıyor.", "Ayşe başlangıcı kaydediyor."],
          ["Kontrol", "Üç ay geçiyor.", "Memur hakkında hâlâ karar verilmemiş."],
          ["Dönüş", "Bu tedbirin süresi doluyor.", "Memur görevine başlatılıyor."],
        ],
        rule: "Disiplin kovuşturması nedeniyle uzaklaştırma en çok üç ay sürer.",
        note: "Süre sonunda karar verilmemişse memur görevine başlatılır.",
        tip: "Üç aylık sınırı uygulamadan önce uzaklaştırmanın disiplin kovuşturmasına dayandığını doğrula.",
        sourcePage: 73,
        sourceLabel: "657 · md. 145",
      },
      s: ["Görevden uzaklaştırma bir ceza değildir.",
          "Görevde kalması sakıncalı memur için alınan **ihtiyati tedbirdir**, yani önlemdir.",
          "Soruşturmanın her aşamasında alınabilir.",
          "Disiplin sebebiyle en çok **3 ay** sürer.",
          "Süre bitince karar yoksa memur görevine başlatılır."],
      q: "Disiplin kovuşturması sebebiyle görevden uzaklaştırma en çok ne kadar sürer?", a: "3 ay",
      h: "Tedbir, ceza değil. Disiplinde 3 ay." },
    { id: "m4-yetki", e: "🔑", t: "Kim uzaklaştırabilir?", p: 71,
      story: {
        title: "İlçedeki özel koşul",
        scenes: [
          ["Dosya", "Kaymakamlıkta uzaklaştırma işlemi inceleniyor.", "Dosya bir ilçe idare şube başkanına ait."],
          ["Kontrol", "Ayşe görev unvanının altını çiziyor.", "Bu unvan ek bir koşul getiriyor."],
          ["Onay", "Kaymakam valinin onayını alıyor.", "Sonra tedbir kararını veriyor."],
        ],
        rule: "Kaymakam ilçede görevden uzaklaştırmaya yetkilidir.",
        note: "İlçe idare şube başkanları için valinin onayı şarttır.",
        tip: "Dosyada ilçe idare şube başkanı yazıyorsa kaymakamın yetkisine vali onayını ekle.",
        sourcePage: 71,
        sourceLabel: "657 · md. 138",
      },
      s: ["Atamaya yetkili amirler.",
          "Bakanlık ve genel müdürlük müfettişleri.",
          "İllerde **valiler**, ilçelerde **kaymakamlar**.",
          "İlçe idare şube başkanı için kaymakam valinin onayını almalıdır."],
      q: "İlçe idare şube başkanını görevden uzaklaştırmak için kaymakam kimin muvafakatini almalıdır?", a: "Valinin",
      h: "Atayan, müfettiş, vali, kaymakam." },
  ],
};

export const rows = `
4|64|Ceza sırası|657 sayılı Kanun’daki disiplin cezaları hafiften ağıra doğru hangi seçenekte doğru sıralanmıştır?|Uyarma, kınama, aylıktan kesme, kademe ilerlemesinin durdurulması, Devlet memurluğundan çıkarma|Kınama, uyarma, aylıktan kesme, kademe durdurma, çıkarma|Uyarma, aylıktan kesme, kınama, kademe durdurma, çıkarma|Uyarma, kınama, kademe durdurma, aylıktan kesme, çıkarma|Madde 125 cezaları bu sırayla sayar.
4|64|Uyarma|Memura görevinde ve davranışlarında daha dikkatli olması gerektiğinin yazıyla bildirilmesi hangi cezadır?|Uyarma|Kınama|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Madde 125/A uyarmayı bu şekilde tanımlar.
4|64|Kınama|Memura görevinde ve davranışlarında kusurlu sayıldığının yazıyla bildirilmesi hangi cezadır?|Kınama|Uyarma|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Madde 125/B kınamayı bu şekilde tanımlar.
4|65|Aylıktan kesme|Aylıktan kesme cezasında memurun brüt aylığından ne kadar kesinti yapılır?|1/30 – 1/8|1/10 – 1/4|1/8 – 1/4|1/30 – 1/15|Madde 125/C’ye göre brüt aylıktan 1/30 – 1/8 arası kesinti yapılır.
4|65|Kademe durdurma|Kademe ilerlemesinin durdurulması cezasında kademe ilerlemesi ne kadar süre durdurulur?|1 – 3 yıl|6 ay – 1 yıl|1 – 2 yıl|2 – 5 yıl|Madde 125/D’ye göre fiilin ağırlığına göre 1 – 3 yıl durdurulur.
4|67|Zamanaşımı|Memurluktan çıkarma cezasını gerektiren fiilin öğrenilmesinden itibaren kaç ay içinde disiplin kovuşturmasına başlanmalıdır?|6|1|3|12|Madde 127/b’ye göre altı ay içinde başlanmazsa yetki zamanaşımına uğrar.
4|67|Zamanaşımı|Uyarma cezasını gerektiren fiilin öğrenilmesinden itibaren ne kadar süre içinde soruşturmaya başlanmalıdır?|Bir ay|On beş gün|İki ay|Altı ay|Madde 127/a’ya göre ilk dört cezada bir ay içinde soruşturmaya başlanmalıdır.
4|67|İki yıl|657 md. 127’ye göre disiplin cezasını gerektiren fiilin işlendiği tarihten itibaren kaç yıl içinde ceza verilmezse ceza verme yetkisi zamanaşımına uğrar?|2|1|3|5|23 Ocak 2026’da değişen fıkraya göre bu süre iki yıldır.
4|68|Karar süresi|Disiplin amirleri uyarma, kınama ve aylıktan kesme cezalarını soruşturmanın tamamlandığı günden itibaren kaç gün içinde vermek zorundadır?|15|7|30|45|Madde 128’e göre bu süre 15 gündür.
4|68|Kurul süresi|Kademe ilerlemesinin durdurulması cezası için dosyayı alan disiplin kurulu kaç gün içinde kararını bildirir?|30|15|45|60|Madde 128’e göre disiplin kurulu dosyayı aldığı tarihten itibaren 30 gün içinde karar verir.
4|69|Savunma|657 sayılı Kanun’a göre disiplin soruşturmasında memura savunma için en az kaç gün süre verilir?|7|3|10|15|Madde 130’a göre savunma süresi 7 günden az olamaz.
4|69|Savunma yapmama|Verilen süre içinde savunmasını yapmayan memur için hangisi doğrudur?|Savunma hakkından vazgeçmiş sayılır|Ceza verilemez|Süre kendiliğinden uzar|Soruşturma düşer|Madde 130’a göre süresinde savunma yapmayan memur savunma hakkından vazgeçmiş sayılır.
4|70|İtiraz mercii|Aylıktan kesme cezasına nereye itiraz edilir?|Disiplin kuruluna|Yüksek disiplin kuruluna|İdare mahkemesine|Valiliğe|Madde 135’e göre uyarma, kınama ve aylıktan kesmeye disiplin kuruluna itiraz edilir.
4|70|İtiraz süresi|657 sayılı Kanun’a göre disiplin cezalarına itiraz süresi kararın tebliğinden itibaren kaç gündür?|7|10|15|30|Madde 135’e göre itiraz süresi yedi gündür.
4|71|Uzaklaştırma niteliği|657 sayılı Kanun’a göre görevden uzaklaştırmanın hukuki niteliği nedir?|İhtiyati bir tedbir|Bir disiplin cezası|Bir idari para cezası|Bir yargı kararı|Madde 137’ye göre görevden uzaklaştırma ihtiyati bir tedbirdir.
4|71|Uzaklaştırma yetkisi|Aşağıdakilerden hangisi 657 sayılı Kanun’a göre görevden uzaklaştırmaya yetkili değildir?|Okul müdürü|Atamaya yetkili amir|Bakanlık müfettişi|İlçede kaymakam|Madde 138’e göre yetkililer atamaya yetkili amirler, bakanlık ve genel müdürlük müfettişleri, valiler ve kaymakamlardır.
4|73|Uzaklaştırma süresi|Disiplin kovuşturması gereği görevden uzaklaştırma en çok ne kadar sürebilir?|3 ay|1 ay|6 ay|1 yıl|Madde 145’e göre disiplin kovuşturması icabından olduğunda en çok 3 ay devam edebilir.
4|70|Disiplin kaydının silinmesi|Aylıktan kesme cezası altı yıl önce uygulanan memur kaydını sildirmek istiyor. Hangi gerekçeyle henüz erken olduğu söylenebilir?|On yıllık süre dolmadı|Beş yıl daha beklemeli|Bu ceza asla silinmez|Yalnız emekliler başvurabilir|Beş yıllık süre uyarma ve kınama içindir. Aylıktan kesmede on yılın dolması gerekir.
4|66|Özürsüz devamsızlıkta toplam gün|Bir memur aynı yıl içinde on ayrı ayda ikişer gün özürsüz işe gelmemiştir. 657’de bu toplam için öngörülen ceza nedir?|Devlet memurluğundan çıkarma|Kınama|Uyarma|Aylıktan kesme|On kez iki gün, toplam yirmi gündür. Kural bir yıllık toplama bakar.
`;
