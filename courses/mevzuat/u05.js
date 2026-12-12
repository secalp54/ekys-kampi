// Ünite 5 · T.C. Anayasası: eğitim ve kamu görevlisiyle ilgili maddeler.

export const unit = {
  n: 5,
  title: '2709 sayılı Türkiye Cumhuriyeti Anayasası',
  short: 'Eğitim hakkı, idare, memur',
  color: '#C0392B',
  e: '🇹🇷',
  cards: [
    {
      "id": "ek-esit",
      story: {
        title: "Aynı sıradaki iki başvuru",
        scenes: [
          ["Başvuru", "İki öğrenci aynı şartlarla okula başvuruyor.", "Bir yakını Deniz’den aile adına öncelik istiyor."],
          ["Ölçüt", "Deniz iki dosyayı aynı kurallarla inceliyor.", "Soyadına ayrı bir puan vermiyor."],
          ["Sonuç", "Ayşe karar ölçütlerini kaydediyor.", "Aileye özel bir üstünlük tanınmıyor."],
        ],
        rule: "Kanun önünde eşitlik devlet organlarının işlemlerinde gözetilir.",
        note: "Hiçbir aileye ayrıcalık tanınamaz.",
        tip: "Tek fark aile bağıysa öncelik tanımak eşitlik ilkesine aykırıdır.",
        sourcePage: 3,
        sourceLabel: "Anayasa · md. 10",
      },
      "e": "🔎",
      "t": "Kanun önünde eşitlik",
      "p": 3,
      "s": [
        "Devlet organları işlemlerinde eşitliği gözetir.",
        "Bir aileye özel ayrıcalık tanınamaz.",
        "Çocukları koruyan tedbirler eşitliğe aykırı sayılmaz."
      ],
      "q": "Bir aileye soyadı nedeniyle öncelik verilebilir mi?",
      "a": "Hayır. Bu bir ayrıcalıktır.",
      "h": "Koruyucu önlem ile ayrıcalığı ayır.",
      "x": [
        "✅ Çocuklara **koruyucu önlem** alınabilir.",
        "❌ Bir aileye **soyu nedeniyle öncelik** verilebilir."
      ],
      "practice": "Bir idare aynı koşullardaki başvuranlardan birine yalnız ailesi nedeniyle öncelik veriyor. Hangi anayasal ilke doğrudan ihlal edilir?"
    },
    { id: "m5-degismez", e: "🔒", t: "Değiştirilemeyen hükümler", p: 2,
      story: {
        title: "Meclis canlandırması",
        scenes: [
          ["Öneri", "Sınıf bir meclis oturumu canlandırıyor.", "Kerem başkentin değiştirilmesini öneriyor."],
          ["Kontrol", "Ada başkentin Anayasa’da nasıl korunduğunu araştırıyor.", "Oylamadan önce bir engel fark ediyor."],
          ["Sonuç", "Ece değişiklik teklifinin bile yapılamadığını açıklıyor.", "Sınıf başka bir gündem seçiyor."],
        ],
        rule: "Devletin şekli, Cumhuriyetin nitelikleri ve üçüncü maddede yer alan hükümler korunur.",
        note: "Başkent de bu kapsamdadır.",
        tip: "Koruma yalnız kabulü değil değişiklik teklifini de engeller.",
        sourcePage: 2,
        sourceLabel: "Anayasa · md. 4",
      },
      s: ["Devletin şekli Cumhuriyettir.",
          "Cumhuriyetin nitelikleri de korunur.",
          "Devletin bütünlüğü, dili ve simgeleri bu koruma içindedir.",
          "Başkent Ankara’dır.",
          "Bu hükümler için değişiklik teklif edilemez."],
      q: "Başkent değişikliği teklif edilebilir mi?", a: "Hayır. Başkent de korunan hükümler arasındadır.",
      h: "Koruma teklif aşamasında başlar." },
    { id: "m5-din", e: "📿", t: "Din kültürü dersi", p: 8,
      story: {
        title: "Ders ve tören",
        scenes: [
          ["Program", "Ada ders çizelgesinde din kültürü ve ahlak bilgisini görüyor.", "Babası okul dışındaki dinî töreni soruyor."],
          ["Ayrım", "Ece dersin durumunu açıklıyor.", "Törene katılma konusunu ayrı ele alıyor."],
          ["Cevap", "Baba zorunlu ders hükmünün kapsamını anlıyor.", "Kimsenin ibadete zorlanamayacağını öğreniyor."],
        ],
        rule: "Din kültürü ve ahlak öğretimi ilk ve ortaöğretimde zorunlu dersler arasındadır.",
        note: "Kimse ibadete veya dinî törene katılmaya zorlanamaz.",
        tip: "Dersin zorunluluğunu ibadete katılma zorunluluğu olarak yorumlama.",
        sourcePage: 8,
        sourceLabel: "Anayasa · md. 24",
      },
      s: ["Kimse ibadete ya da dini törene katılmaya zorlanamaz.",
          "Din ve ahlak eğitimi Devletin gözetim ve denetimi altında yapılır.",
          "**Din kültürü ve ahlak öğretimi** ilk ve ortaöğretimde **zorunlu** derslerdendir."],
      q: "Din kültürü ve ahlak öğretimi nerede zorunludur?", a: "İlk ve ortaöğretim kurumlarında.",
      h: "Ders zorunluluğu ibadete zorlamaya izin vermez." },
    { id: "m5-egitim", e: "📚", t: "Eğitim ve öğrenim hakkı", p: 14,
      story: {
        title: "İlkokul masrafı",
        scenes: [
          ["Kaygı", "Bir veli devlet ilkokulunda öğrenim ücreti ödeyemeyeceğini söylüyor.", "Çocuğunu kaydettirmemeyi düşünüyor."],
          ["Yanıt", "Deniz ilköğretimin zorunlu olduğunu anlatıyor.", "Devlet okullarındaki parasızlık güvencesini gösteriyor."],
          ["Kayıt", "Veli kaydı tamamlıyor.", "Ayşe bu kuralın hangi eğitim basamağına ait olduğunu not ediyor."],
        ],
        rule: "İlköğretim kız ve erkek bütün vatandaşlar için zorunludur.",
        note: "Anayasa devlet okullarında ilköğretimin parasızlığını güvenceye alır.",
        tip: "Soruda bütün eğitim kademeleri deniyorsa ilköğretime özgü hükmü genelleme.",
        sourcePage: 14,
        sourceLabel: "Anayasa · md. 42",
      },
      s: ["Kimse eğitim ve öğrenim hakkından yoksun bırakılamaz.",
          "Eğitim, Atatürk ilkeleri doğrultusunda ve **Devletin gözetim ve denetimi** altında yapılır.",
          "İlköğretim herkes için **zorunludur**.",
          "Devlet okullarında parasızdır."],
      q: "İlköğretim hangi okullarda parasızdır?", a: "Devlet okullarında.",
      h: "Zorunluluk öğrenciyi, parasızlık okul türünü anlatır." },
    { id: "m5-haklar", e: "✊", t: "Sendika özgürlüğü", p: 16,
      story: {
        title: "Ön izin sorusu",
        scenes: [
          ["Hazırlık", "Ece arkadaşlarıyla bir sendika kurmak istiyor.", "Önce işverenden izin gerekip gerekmediğini soruyor."],
          ["Araştırma", "Ayşe sendika kurma hakkını inceliyor.", "Önceden izin şartı bulunmadığını görüyor."],
          ["Tercih", "Bir arkadaşları üye olmak istemiyor.", "Ece katılma kararını ona bırakıyor."],
        ],
        rule: "Çalışanlar önceden izin almadan sendika kurma hakkına sahiptir.",
        note: "Kimse sendikaya üye olmaya veya üyelikten ayrılmaya zorlanamaz.",
        tip: "Kuruluş belgelerini teslim etmek ile önceden izin almak farklı işlemlerdir.",
        sourcePage: 16,
        sourceLabel: "Anayasa · md. 51",
      },
      s: ["Çalışanlar önceden izin almadan sendika kurabilir.",
          "Üye olmak serbesttir.",
          "Kimse üyeliğe veya üyelikten ayrılmaya zorlanamaz."],
      q: "Sendika kurmak için önceden izin gerekir mi?", a: "Hayır.",
      h: "Üyelik kişinin seçimidir." },
    { id: "m5-dilekce", e: "✉️", t: "Dilekçe hakkı kimlerin?", p: 23,
      story: {
        title: "Mahalledeki yaya yolu",
        scenes: [
          ["İstek", "Türkiye’de ikamet eden yabancı bir veli okul yoluyla ilgili dilekçe hazırlıyor.", "Ayşe başvuru koşullarını araştırıyor."],
          ["İkinci koşul", "Veli ikametini açıklıyor.", "Kendi ülkesinde Türk vatandaşlarına benzer hakkın tanınması da inceleniyor."],
          ["Başvuru", "Örnekte karşılıklılık koşulu sağlanıyor.", "Veli yetkili makama yazılı başvuruyor."],
        ],
        rule: "Türkiye’de ikamet eden yabancılar karşılıklılık gözetilerek dilekçe hakkını kullanabilir.",
        note: "Karşılıklılık, diğer ülkenin de benzer hakkı tanımasıdır.",
        tip: "Yabancı başvurucuda ikamet ve karşılıklılık koşullarını birlikte kontrol et.",
        sourcePage: 23,
        sourceLabel: "Anayasa · md. 74",
      },
      s: ["Vatandaşlar dilekçe verebilir.",
          "Türkiye’de oturan yabancılar da verebilir. Ama **karşılıklılık** şartı vardır.",
          "Başvuru yetkili makamlara ve **TBMM**’ye yazıyla yapılır.",
          "Kişiyi ilgilendiren başvurunun sonucu gecikmeden yazıyla bildirilir."],
      q: "Türkiye’de oturan yabancılar dilekçe hakkını hangi şartla kullanır?", a: "Karşılıklılık esası gözetilerek",
      h: "Yabancı = karşılıklılık şartı." },
    { id: "m5-idare", e: "🏛️", t: "İdarenin yapısı", p: 40,
      story: {
        title: "İl haritası",
        scenes: [
          ["Harita", "Ece tahtaya bir il çiziyor.", "Sınıftan merkezî idarenin ilde nasıl işlediğini düşünmesini istiyor."],
          ["Örnek", "Vali merkez adına kendisine tanınan bir yetkiyi kullanıyor.", "Ada bunu belediye kararıyla karıştırıyor."],
          ["Ayrım", "Ece valiyi merkezî idare tarafına yerleştiriyor.", "Haritaya yetki genişliği yazıyor."],
        ],
        rule: "İllerin idaresi yetki genişliği esasına dayanır.",
        note: "Bu ilke merkezî idare içinde uygulanır.",
        tip: "İlde merkez adına karar alınması yerinden yönetimle karıştırılmamalıdır.",
        sourcePage: 41,
        sourceLabel: "Anayasa · md. 126",
      },
      s: ["İdare bir bütündür ve kanunla düzenlenir.",
          "İdare **merkezden yönetim** ve yerinden yönetim esasına dayanır.",
          "Türkiye illere, iller diğer kademeli bölümlere ayrılır.",
          "İllerin idaresi **yetki genişliği** esasına dayanır."],
      q: "Anayasa’ya göre illerin idaresi hangi esasa dayanır?", a: "Yetki genişliği",
      h: "İl = yetki genişliği. Belediye = yerinden yönetim." },
    { id: "m5-memur", e: "🪪", t: "Memurların ödevleri", p: 42,
      story: {
        title: "Eksik kalan aşama",
        scenes: [
          ["Dosya", "Deniz disiplin işlemleriyle ilgili bir eğitim örneği inceliyor.", "Dosyada iddia ve belgeler var."],
          ["Eksik", "Ayşe memura kendisini açıklama fırsatı verilmediğini fark ediyor.", "Karar taslağını işaretliyor."],
          ["Düzeltme", "Ekip önce memura savunma imkânı tanıyor.", "Sonra değerlendirmeye geçiyor."],
        ],
        rule: "Savunma hakkı tanınmadan memura disiplin cezası verilemez.",
        note: "Disiplin kararları yargı denetimi dışında bırakılamaz.",
        tip: "Delillerin hazır olması savunma hakkı tanıma zorunluluğunu kaldırmaz.",
        sourcePage: 42,
        sourceLabel: "Anayasa · md. 129",
      },
      s: ["Memurların nitelikleri ve hakları kanunla düzenlenir.",
          "Memur Anayasa ve kanunlara sadık kalır.",
          "**Savunma hakkı** tanınmadan disiplin cezası verilemez.",
          "Disiplin kararları yargı denetimi dışında bırakılamaz."],
      q: "Disiplin cezasından önce memura hangi hak tanınır?", a: "Savunma hakkı.",
      h: "Önce savunma fırsatı verilir." },
    { id: "m5-emir", e: "🛑", t: "Kanunsuz emir", p: 46,
      story: {
        title: "İmzalı emir",
        scenes: [
          ["Talimat", "Bir amir Bora’dan suç oluşturan bir işlem istiyor.", "Bora emri yerine getirmiyor."],
          ["Israr", "Amir talimatı yazıp imzalıyor.", "Bora işlemin hâlâ suç olduğunu görüyor."],
          ["Karar", "Bora yazılı emri de uygulamıyor.", "İmzanın kendisini sorumluluktan kurtarmayacağını biliyor."],
        ],
        rule: "Konusu suç olan emir hiçbir şekilde yerine getirilmez.",
        note: "Uygulayan kişi sorumluluktan kurtulamaz.",
        tip: "Önce emrin suç oluşturup oluşturmadığına bak, yazılı olması ikinci adımdır.",
        sourcePage: 46,
        sourceLabel: "Anayasa · md. 137",
      },
      s: ["Kamu görevlisi hukuka aykırı emri yerine getirmez.",
          "Aykırılığı emri verene bildirir.",
          "Emir suç oluşturmuyorsa üst emrinde ısrar eder ve emri **yazıyla** yenilerse emir yerine getirilir.",
          "Bu durumda emri yerine getiren sorumlu olmaz.",
          "Konusu suç olan emir **hiçbir şekilde** yerine getirilmez."],
      q: "Konusu suç olan emir yazıyla yenilenirse ne yapılır?", a: "Emir uygulanmaz.",
      h: "Yazılı emir suçu ortadan kaldırmaz." },
  ],
};

export const rows = `
5|2|Değiştirilemez|Anayasa’nın 4. maddesine göre aşağıdakilerden hangisi değiştirilemez ve değiştirilmesi teklif edilemez?|Cumhuriyetin nitelikleri|Eğitim ve öğrenim hakkı|Sendika kurma hakkı|İllerin idaresi|Madde 4’e göre madde 1, 2 ve 3 değiştirilemez. Cumhuriyetin nitelikleri madde 2’dedir.
5|8|Din kültürü|Anayasa hangi dersi ilk ve ortaöğretimde zorunlu dersler arasında açıkça sayar?|Din kültürü ve ahlak öğretimi|Felsefe|Sosyoloji|Mantık|Bu dersin zorunluluğu ibadete zorlamaya izin vermez.
5|14|Eğitim hakkı|Anayasa devlet okullarında hangi eğitim basamağı için parasızlığı açıkça güvenceye alır?|İlköğretim|Lisans|Doktora|Yüksek lisans|İlköğretim zorunludur ve devlet okullarında parasızdır.
5|14|Eğitim esasları|Anayasa’nın 42. maddesine göre eğitim ve öğretim nasıl yapılır?|Atatürk ilkeleri doğrultusunda, Devletin gözetim ve denetimi altında|Yalnızca devlet okullarında|Valiliklerin denetiminde|Ailenin tercihine göre serbestçe|Madde 42 eğitimin Atatürk ilkeleri ve inkılapları doğrultusunda, Devletin gözetim ve denetimi altında yapılacağını söyler.
5|14|Zorunlu ilköğretim|Anayasa’ya göre ilköğretim için hangisi doğrudur?|Kız ve erkek bütün vatandaşlar için zorunlu, Devlet okullarında parasızdır|İsteğe bağlı ve parasızdır|Zorunlu ama ücretlidir|Yalnızca 6–10 yaş için zorunludur|Madde 42 bu hükmü içerir.
5|16|Sendika|Sendika kuracak çalışanlar için hangi ifade Anayasa’ya uygundur?|Önceden izin almaları gerekmez|Vali izni gerekir|İşverenin onayı gerekir|Mahkeme izni gerekir|Kuruluş için önceden izin şartı yoktur.
5|23|Kamu hizmeti|Kamu hizmetine girişte hangi ölçüt esas alınabilir?|Görevin gerektirdiği nitelikler|Ailenin mesleği|Akrabalık ilişkisi|Ailenin serveti|Görevin gerektirdiği nitelikler dışında ayrım yapılamaz.
5|23|Dilekçe|Anayasa’ya göre Türkiye’de ikamet eden yabancılar dilekçe hakkını hangi şartla kullanabilir?|Karşılıklılık esası gözetilmek kaydıyla|Oturma izni beş yılı geçmişse|Yalnızca TBMM’ye başvurarak|Bu hakkı kullanamazlar|Madde 74’e göre karşılıklılık esası gözetilmek kaydıyla bu haktan yararlanırlar.
5|40|İdare|Anayasa’ya göre idarenin kuruluş ve görevleri hangi esaslara dayanır?|Merkezden yönetim ve yerinden yönetim|Yetki devri ve hiyerarşi|Vesayet ve denetim|Yerel özerklik|Madde 123’e göre idarenin kuruluş ve görevleri merkezden yönetim ve yerinden yönetim esaslarına dayanır.
5|41|Yetki genişliği|Anayasa’ya göre illerin idaresi hangi esasa dayanır?|Yetki genişliği|Yerinden yönetim|Yetki devri|İdari vesayet|Madde 126’ya göre illerin idaresi yetki genişliği esasına dayanır.
5|42|Savunma hakkı|Memura kendisini açıklama fırsatı verilmeden disiplin cezası veriliyor. Hangi hak ihlal edilmiştir?|Savunma hakkı|İzin hakkı|Sendika hakkı|Seçme hakkı|Disiplin cezasından önce savunma hakkı tanınır.
5|42|Yargı denetimi|Anayasa’ya göre memurlara verilen disiplin kararları için hangisi doğrudur?|Yargı denetimi dışında bırakılamaz|Uyarma ve kınama yargı denetimi dışındadır|Yalnızca idari itiraza açıktır|Kesindir|Madde 129’a göre disiplin kararları yargı denetimi dışında bırakılamaz.
5|46|Kanunsuz emir|Anayasa’ya göre üst, suç oluşturmayan hukuka aykırı emrinde ısrar eder ve emri yazıyla yenilerse ne olur?|Emir yerine getirilir ve yerine getiren sorumlu olmaz|Emir yine yerine getirilmez|Emir yerine getirilir ve sorumluluk yerine getirene aittir|Emir mahkeme onayıyla yerine getirilir|Madde 137’ye göre bu hâlde emir yerine getirilir ve emri yerine getiren sorumlu olmaz. Konusu suç olan emir ise hiçbir şekilde yerine getirilmez.
5|3|Kanun önünde eşitlik|Bir idare aynı koşullardaki başvuranlardan birine yalnız ailesi nedeniyle öncelik veriyor. Hangi anayasal ilke doğrudan ihlal edilir?|Kanun önünde eşitlik|Yetki genişliği|İdarenin bütünlüğü|Yargı bağımsızlığı|Aile bağına dayanarak ayrıcalık tanımak eşitlik ilkesiyle bağdaşmaz.
`;
