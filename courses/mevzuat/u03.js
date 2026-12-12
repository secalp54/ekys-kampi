// Ünite 3 · 657 sayılı Devlet Memurları Kanunu: ilkeler, ödevler, haklar, yasaklar, adaylık, izinler.

export const unit = {
  n: 3,
  title: '657 DMK: ödev, hak, izin',
  short: 'Memurun günlük hayatı',
  color: '#7A4EA3',
  e: '🪪',
  cards: [
    {
      "id": "ek-hak",
      "e": "🔎",
      "t": "Sendika ve grev ayrımı",
      "p": 11,
      "s": [
        "Memur kanundaki koşullarla sendikaya üye olabilir.",
        "Grev kararı alamaz.",
        "Başkasının düzenlediği greve de katılamaz.",
        "Grevi desteklemek de yasaktır."
      ],
      "q": "Memur greve katılmadan destek verebilir mi?",
      "a": "Hayır. Destek de yasaktır.",
      "h": "Üyelik ile eylemi ayır.",
      "x": [
        "✅ Memur **sendikaya** katılabilir.",
        "❌ Memur **greve** katılabilir."
      ],
      "practice": "657’ye tabi bir memur hangi davranışı yasak kapsamında değerlendirmelidir?"
    },
    { id: "m3-ilke", e: "🧭", t: "Üç temel ilke", p: 2,
      s: ["**Sınıflandırma**, memurları görevin gerektirdiği niteliklere göre sınıflara ayırmaktır.",
          "**Kariyer**, memura mesleğinde yükselme imkânı vermektir.",
          "**Liyakat**, yani ehliyet. Sistemin başarıya dayanmasıdır."],
      q: "657’nin üç temel ilkesi nedir?", a: "Sınıflandırma, kariyer, liyakat",
      h: "SKL: Sınıf, Kariyer, Liyakat." },
    { id: "m3-istihdam", e: "👷", t: "Dört istihdam şekli", p: 2,
      s: ["Kamu hizmetleri dört grup eliyle gördürülür.",
          "**Memurlar** ve sözleşmeli personel.",
          "Geçici personel ve **işçiler**."],
      q: "657’ye göre kamu hizmetleri hangi istihdam şekilleriyle gördürülür?", a: "Memur, sözleşmeli personel, geçici personel, işçi",
      h: "M-S-G-İ: dört grup." },
    { id: "m3-sadakat", e: "🇹🇷", t: "Sadakat ve tarafsızlık", p: 6,
      s: ["Memur Anayasaya ve kanunlara sadakatle bağlı kalır.",
          "Asli memurluğa atanınca en geç **bir ay** içinde törenle yemin eder.",
          "Memur siyasi partiye üye olamaz.",
          "Görevinde dil, ırk, cinsiyet, din ve mezhep ayrımı yapamaz."],
      q: "657’ye göre asli memurluğa atanan memur ne kadar süre içinde yemin eder?", a: "En geç bir ay içinde",
      h: "Sadakat bağlılık, tarafsızlık ayrım yapmamaktır." },
    { id: "m3-amir", e: "🧑‍💼", t: "Amirin görevi ve kanunsuz emir", p: 8,
      s: ["Amir, maiyetindeki memurları yetiştirir ve takip eder.",
          "Maiyet, yani amirin emri altında çalışanlardır.",
          "Memur, mevzuata aykırı bulduğu emri yerine getirmez ve amirine bildirir.",
          "Suç oluşturmayan emir yazıyla yenilenirse uygulanır.",
          "Konusu **suç** olan emir ise hiçbir şekilde yerine getirilmez."],
      q: "Amir suç oluşturmayan hukuka aykırı emrini nasıl yenilerse memur emri yerine getirir?", a: "Yazılı olarak",
      h: "Aykırı emir: bildir. Yazılı tekrar: yap. Suç: asla.",
      x: ["✅ Amir suç oluşturmayan aykırı emri **yazıyla** yeniledi. Memur yapar. Sorumluluk amirindir.","❌ Amir **suç** olan bir emri yazıyla verdi. Memur yine de yapmaz."] },
    { id: "m3-dava", e: "⚖️", t: "Zarar davası kuruma açılır", p: 8,
      s: ["Memur, kurumun malına verdiği zararı öder.",
          "Vatandaş, memurun görevi yüzünden zarar görürse dava açabilir.",
          "Bu dava **memura değil**, ilgili kuruma açılır.",
          "Kurumun, sorumlu memura **rücu** hakkı saklıdır. Yani ödediğini ondan geri isteyebilir."],
      q: "657’ye göre kişiler kamu görevinden doğan zararları için kime dava açar?", a: "İlgili kurum aleyhine",
      h: "Dava memura değil, kuruma açılır." },
    { id: "m3-hak", e: "🛡️", t: "Memurun hakları", p: 9,
      s: ["Kanundaki hâller dışında memurluğa son verilemez. Buna güvenlik denir.",
          "Memur memurluktan çekilebilir.",
          "Memur müracaat, şikâyet ve dava açma hakkına sahiptir.",
          "Şikâyet en yakın amirden başlanarak **silsile yoluyla** yapılır.",
          "Memur sendika kurabilir ve üye olabilir."],
      q: "657’ye göre memurun şikâyeti hangi yolla yapılır?", a: "En yakın amirden başlayarak silsile yoluyla",
      h: "Silsile = merdiven. Basamak basamak yukarı." },
    { id: "m3-yasak", e: "🚫", t: "Yasaklar", p: 11,
      s: ["Toplu eylem ve hareket yasaktır.",
          "Memur greve katılamaz ve grevi destekleyemez.",
          "Memur tacir ya da esnaf sayılacak bir iş yapamaz.",
          "Hediye istemek ve iş sahibinden borç almak yasaktır.",
          "Gizli bilgiyi yetkili bakanın yazılı izni olmadan açıklayamaz."],
      q: "657’ye göre memur, görevden ayrılmış olsa bile gizli bilgileri kimin izniyle açıklayabilir?", a: "Yetkili bakanın yazılı izniyle",
      h: "Sendika üyeliği serbesttir. Grev yasaktır." },
    { id: "m3-aday", e: "🐣", t: "🆕 Adaylıkta ilişik kesme", p: 35,
      s: ["Adaylıkta şu memurların ilişiği kesilir.",
          "Eğitim ya da stajda başarısız olanlar.",
          "**Birden fazla** uyarma ya da kınama alanlar.",
          "Aylıktan kesme ya da kademe durdurma cezası alanlar. Bunlar **üç yıl** memur olamaz."],
      q: "657’ye göre adaylık süresinde kaç uyarma ya da kınama alan memurun ilişiği kesilir?", a: "Birden fazla",
      h: "Tek uyarma kalır, iki uyarma gider. Ceza 3 yıl uzak kalmak." },
    { id: "m3-vekalet", e: "🔁", t: "Vekâlet", p: 49,
      s: ["Memur geçici olarak görevinden ayrılabilir.",
          "Sebebi izin, geçici görev, disiplin cezası ya da görevden uzaklaştırma olabilir.",
          "Bu durumda yerine **vekil** atanabilir.",
          "Vekil kurum içinden, başka kurumdan ya da açıktan atanabilir."],
      q: "657’ye göre izindeki memurun yerine kim atanabilir?", a: "Kurum içinden, diğer kurumlardan veya açıktan vekil",
      h: "Vekil = geçici yedek." },
    { id: "m3-izin", e: "🏖️", t: "İzinler", p: 56,
      s: ["Hizmeti 1 ile 10 yıl olan memur yılda **20 gün** izin alır.",
          "Hizmeti 10 yıldan fazla olan memur **30 gün** izin alır.",
          "Analık izni doğumdan önce 8, sonra 16 haftadır. Toplam 24 hafta.",
          "Sağlık raporuyla 18 aya kadar aylıksız izin verilebilir."],
      q: "Hizmeti 12 yıl olan memurun yıllık izni kaç gündür?", a: "30 gün",
      h: "10 yıl dahil 20 gün. 10’u geçince 30 gün.",
      x: ["✅ Hizmeti **10 yıl** olan memur 20 gün izin alır.","✅ Hizmeti **11 yıl** olan memur 30 gün izin alır."] },
  ],
};

export const rows = `
3|2|İlkeler|657 sayılı Kanun’un temel ilkeleri hangi seçenekte doğru verilmiştir?|Sınıflandırma, kariyer, liyakat|Eşitlik, tarafsızlık, sadakat|Hiyerarşi, disiplin, sorumluluk|Kariyer, kıdem, ödül|Madde 3’e göre temel ilkeler sınıflandırma, kariyer ve liyakattir.
3|2|İstihdam|657 sayılı Kanun’a göre aşağıdakilerden hangisi kamu hizmetlerini gördüren istihdam şekillerinden biri değildir?|Gönüllü personel|Memur|Geçici personel|İşçi|Madde 4’e göre dört istihdam şekli memur, sözleşmeli personel, geçici personel ve işçidir.
3|6|Yemin|657 sayılı Kanun’a göre memur, asli memurluğa atandıktan sonra en geç ne kadar süre içinde yemin eder?|Bir ay|On beş gün|Üç ay|Bir yıl|Madde 6’ya göre yemin, atamadan sonra en geç bir ay içinde düzenlenecek törenle yapılır.
3|6|Tarafsızlık|657 sayılı Kanun’a göre aşağıdakilerden hangisi memurun tarafsızlık yükümlülüğüne aykırıdır?|Siyasi partiye üye olmak|Sendikaya üye olmak|Dilekçe vermek|Yıllık izin kullanmak|Madde 7’ye göre memurlar siyasi partiye üye olamaz.
3|8|Kanunsuz emir|Memurun hukuka aykırı bulduğu ancak suç oluşturmayan emri amiri yazılı olarak yenilerse ne olur?|Memur emri yerine getirir, sorumluluk emri verene aittir|Memur emri yine yerine getirmez|Memur emri valiye bildirir|Memur görevden çekilir|Madde 11’e göre amir emrini yazıyla yenilerse memur emri yerine getirir ve sorumluluk emri verene aittir.
3|8|Suç emri|Konusu suç teşkil eden emir için hangisi doğrudur?|Hiçbir şekilde yerine getirilmez|Yazılı verilirse yerine getirilir|Vali onaylarsa yerine getirilir|Amir sorumluluğu alırsa yerine getirilir|Konusu suç olan emir hiçbir şekilde yerine getirilmez. Yerine getiren sorumluluktan kurtulamaz.
3|8|Zarar davası|657 sayılı Kanun’a göre kişiler kamu hukukuna tabi görevlerden doğan zararları için dava açarken kimi hedef alır?|İlgili kurumu|Zararı veren memuru|Memur ile kurumu birlikte|Memurun amirini|Madde 13’e göre dava personel aleyhine değil, ilgili kurum aleyhine açılır.
3|10|Şikâyet|657 sayılı Kanun’a göre memurun müracaat ve şikâyetleri nasıl yapılır?|En yakın amirden başlayarak silsile yoluyla|Doğrudan bakana|Doğrudan mahkemeye|Sendika aracılığıyla|Madde 21’e göre müracaat ve şikâyetler en yakın amirden başlayarak silsile yoluyla yapılır.
3|11|Yasaklar|Aşağıdakilerden hangisi 657 sayılı Kanun’da yer alan yasaklardan biri değildir?|Sendikaya üye olmak|Greve katılmak|Hediye kabul etmek|Toplu eylem yapmak|Sendikaya üye olmak madde 22’ye göre bir haktır.
3|12|Gizlilik|657 sayılı Kanun’a göre memur, görevinden ayrılmış olsa bile kamu hizmetiyle ilgili gizli bilgileri kimin izniyle açıklayabilir?|Yetkili bakanın yazılı izniyle|Bir üst amirin sözlü izniyle|Valinin izniyle|Hiçbir şekilde açıklayamaz|Madde 31’e göre yetkili bakanın yazılı izni olmadıkça açıklamak yasaktır.
3|35|Adaylık|23 Ocak 2026 değişikliğinden sonra 657 sayılı Kanun md. 56’ya göre aday memurlardan hangisinin ilişiği kesilmez?|Bir uyarma cezası alan|İki kınama cezası alan|Aylıktan kesme cezası alan|Hazırlayıcı eğitimde başarısız olan|Yeni metne göre birden fazla uyarma veya kınama alanların ilişiği kesilir. Tek uyarma ilişik kesme sebebi değildir.
3|35|Adaylık yasağı|657 sayılı Kanun md. 56’ya göre adaylıktan ilişiği kesilenler (sağlık nedenleri hariç) kaç yıl Devlet memurluğuna alınmaz?|3|1|2|5|Madde 56’ya göre ilişiği kesilenler üç yıl süreyle Devlet memurluğuna alınmaz.
3|49|Vekâlet|657 sayılı Kanun’a göre geçici olarak görevinden ayrılan memurun yerine vekil kimlerden atanabilir?|Kurum içinden, diğer kurumlardan veya açıktan|Yalnızca kurum içinden|Yalnızca aynı unvandan|Yalnızca sözleşmeli personelden|Madde 86’ya göre vekil kurum içinden, diğer kurumlardan veya açıktan atanabilir.
3|56|Yıllık izin|Hizmet süresi tam 10 yıl olan memurun yıllık izni kaç gündür?|20|15|25|30|Madde 102’ye göre on yıl dahil 20 gün, on yıldan fazla hizmette 30 gündür.
3|57|Analık izni|657 sayılı Kanun’a göre kadın memura tekil gebelikte toplam kaç hafta analık izni verilir?|24|16|20|26|Madde 104’e göre doğumdan önce sekiz, sonra on altı hafta olmak üzere toplam yirmi dört hafta verilir.
3|60|Aylıksız izin|657 sayılı Kanun md. 108/A’ya göre hastalık izninin bitiminden sonra sağlık kurulu raporuyla en çok ne kadar aylıksız izin verilebilir?|18 ay|6 ay|12 ay|24 ay|Madde 108/A’ya göre on sekiz aya kadar aylıksız izin verilebilir.
3|11|Sendika ve grev ayrımı|657’ye tabi bir memur hangi davranışı yasak kapsamında değerlendirmelidir?|Grev çağrısını desteklemek|Dava açmak|Şikâyette bulunmak|Memurluktan çekilmek|Grev yasağı destek vermeyi de kapsar. Diğer seçenekler genel haklardır.
`;
