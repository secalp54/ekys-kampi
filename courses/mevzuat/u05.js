// Ünite 5 · T.C. Anayasası: eğitim ve kamu görevlisiyle ilgili maddeler.

export const unit = {
  n: 5,
  title: 'Anayasa',
  short: 'Eğitim hakkı, idare, memur',
  color: '#C0392B',
  e: '🇹🇷',
  cards: [
    {
      "id": "ek-esit",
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
      s: ["Devletin şekli Cumhuriyettir.",
          "Cumhuriyetin nitelikleri de korunur.",
          "Devletin bütünlüğü, dili ve simgeleri bu koruma içindedir.",
          "Başkent Ankara’dır.",
          "Bu hükümler için değişiklik teklif edilemez."],
      q: "Başkent değişikliği teklif edilebilir mi?", a: "Hayır. Başkent de korunan hükümler arasındadır.",
      h: "Koruma teklif aşamasında başlar." },
    { id: "m5-din", e: "📿", t: "Din kültürü dersi", p: 8,
      s: ["Kimse ibadete ya da dini törene katılmaya zorlanamaz.",
          "Din ve ahlak eğitimi Devletin gözetim ve denetimi altında yapılır.",
          "**Din kültürü ve ahlak öğretimi** ilk ve ortaöğretimde **zorunlu** derslerdendir."],
      q: "Din kültürü ve ahlak öğretimi nerede zorunludur?", a: "İlk ve ortaöğretim kurumlarında.",
      h: "Ders zorunluluğu ibadete zorlamaya izin vermez." },
    { id: "m5-egitim", e: "📚", t: "Eğitim ve öğrenim hakkı", p: 14,
      s: ["Kimse eğitim ve öğrenim hakkından yoksun bırakılamaz.",
          "Eğitim, Atatürk ilkeleri doğrultusunda ve **Devletin gözetim ve denetimi** altında yapılır.",
          "İlköğretim herkes için **zorunludur**.",
          "Devlet okullarında parasızdır."],
      q: "İlköğretim hangi okullarda parasızdır?", a: "Devlet okullarında.",
      h: "Zorunluluk öğrenciyi, parasızlık okul türünü anlatır." },
    { id: "m5-haklar", e: "✊", t: "Sendika özgürlüğü", p: 16,
      s: ["Çalışanlar önceden izin almadan sendika kurabilir.",
          "Üye olmak serbesttir.",
          "Kimse üyeliğe veya üyelikten ayrılmaya zorlanamaz."],
      q: "Sendika kurmak için önceden izin gerekir mi?", a: "Hayır.",
      h: "Üyelik kişinin seçimidir." },
    { id: "m5-dilekce", e: "✉️", t: "Dilekçe hakkı kimlerin?", p: 23,
      s: ["Vatandaşlar dilekçe verebilir.",
          "Türkiye’de oturan yabancılar da verebilir. Ama **karşılıklılık** şartı vardır.",
          "Başvuru yetkili makamlara ve **TBMM**’ye yazıyla yapılır.",
          "Kişiyi ilgilendiren başvurunun sonucu gecikmeden yazıyla bildirilir."],
      q: "Türkiye’de oturan yabancılar dilekçe hakkını hangi şartla kullanır?", a: "Karşılıklılık esası gözetilerek",
      h: "Yabancı = karşılıklılık şartı." },
    { id: "m5-idare", e: "🏛️", t: "İdarenin yapısı", p: 40,
      s: ["İdare bir bütündür ve kanunla düzenlenir.",
          "İdare **merkezden yönetim** ve yerinden yönetim esasına dayanır.",
          "Türkiye illere, iller diğer kademeli bölümlere ayrılır.",
          "İllerin idaresi **yetki genişliği** esasına dayanır."],
      q: "Anayasa’ya göre illerin idaresi hangi esasa dayanır?", a: "Yetki genişliği",
      h: "İl = yetki genişliği. Belediye = yerinden yönetim." },
    { id: "m5-memur", e: "🪪", t: "Memurların ödevleri", p: 42,
      s: ["Memurların nitelikleri ve hakları kanunla düzenlenir.",
          "Memur Anayasa ve kanunlara sadık kalır.",
          "**Savunma hakkı** tanınmadan disiplin cezası verilemez.",
          "Disiplin kararları yargı denetimi dışında bırakılamaz."],
      q: "Disiplin cezasından önce memura hangi hak tanınır?", a: "Savunma hakkı.",
      h: "Önce savunma fırsatı verilir." },
    { id: "m5-emir", e: "🛑", t: "Kanunsuz emir", p: 46,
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
