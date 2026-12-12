// Ünite 6 · 4688 sayılı Kamu Görevlileri Sendikaları ve Toplu Sözleşme Kanunu.

export const unit = {
  n: 6,
  title: '4688 sayılı Kamu Görevlileri Sendikaları ve Toplu Sözleşme Kanunu',
  short: 'Sendika ve üyelik',
  color: '#B8860B',
  e: '🤝',
  cards: [
    { id: "m6-kol", e: "🗂️", t: "On bir hizmet kolu", p: 2,
      story: {
        title: "Hangi hizmet kolu?",
        scenes: [
          ["Başlangıç", "Ece öğretmen olarak çalışıyor.", "Bir sendikaya katılmak istiyor."],
          ["Liste", "Ayşe hizmet kollarını açıyor.", "Büro hizmetleri ile eğitim hizmetlerini ayrı satırlarda görüyor."],
          ["Seçim", "Ece okulunun bulunduğu hizmet koluna bakıyor.", "Eğitim, öğretim ve bilim hizmetlerini buluyor."],
        ],
        rule: "Sendikalar hizmet kolları temelinde kurulur.",
        note: "Üyelikte çalışılan işyerinin girdiği hizmet kolu belirleyicidir.",
        tip: "Eğitim, öğretim ve bilim tek hizmet kolunun adıdır.",
        sourcePage: 2,
        sourceLabel: "4688 · md. 5",
      },
      s: ["Sendikalar hizmet kollarında kurulur.",
          "Toplam **11 hizmet kolu** vardır.",
          "Bu kolun adı \"Eğitim, öğretim ve bilim hizmetleri\"dir."],
      q: "Öğretmenlerin hizmet kolu hangisidir?", a: "Eğitim, öğretim ve bilim hizmetleri.",
      h: "Hizmet kolunu işin niteliği belirler." },
    { id: "m6-kurulus", e: "🏗️", t: "Sendika nasıl kurulur?", p: 3,
      story: {
        title: "Kuruluş dosyası",
        scenes: [
          ["Belgeler", "Kurucular tüzüğü hazırlıyor.", "Kamu görevlisi olduklarını gösteren belgeleri topluyorlar."],
          ["Yönetim", "İlk genel kurula kadar yönetecek kişileri yazıyorlar.", "Belgeleri dilekçeye ekliyorlar."],
          ["Teslim", "Sendikanın merkezi Ankara’da olacak.", "Dosyayı Ankara Valiliğine veriyorlar."],
        ],
        rule: "Sendika kuruluş belgeleri merkezin bulunacağı ilin valiliğine verilir.",
        note: "Kuruluş için önceden izin alınmaz.",
        tip: "Valiliği belirlerken kurucunun ev adresine değil sendikanın merkezine bak.",
        sourcePage: 3,
        sourceLabel: "4688 · md. 6",
      },
      s: ["Sendikalar **önceden izin almadan** serbestçe kurulur.",
          "Kurucu olmak için kamu görevlisi olarak çalışmak yeterlidir.",
          "Kurucular belgeleri sendika merkezinin bulunacağı ilin **valiliğine** verir.",
          "Belgeler tüzük, kamu görevlisi belgesi ve yöneticilerin isimleridir."],
      q: "Sendika kuruluş belgeleri nereye verilir?", a: "Sendika merkezinin bulunacağı ilin valiliğine",
      h: "İzin yok, bildirim var. Adres valilik." },
    { id: "m6-organ", e: "🧩", t: "Dört zorunlu organ", p: 5,
      story: {
        title: "Kurul listesindeki boşluk",
        scenes: [
          ["Taslak", "Ece listede genel kurul ve yönetim kurulunu görüyor.", "Altında denetleme kurulu yazıyor."],
          ["Kontrol", "Dördüncü satıra kültür komisyonu eklenmiş.", "Ayşe zorunlu organları karşılaştırıyor."],
          ["Düzeltme", "Listeye disiplin kurulu ekleniyor.", "Kültür komisyonu onun yerini tutmuyor."],
        ],
        rule: "Genel kurul, yönetim, denetleme ve disiplin kurulları zorunludur.",
        note: "Ek organ kurulması zorunlu organları ortadan kaldırmaz.",
        tip: "Örnek listede üç zorunlu organ varsa eksik olan dördüncüyü bul.",
        sourcePage: 5,
        sourceLabel: "4688 · md. 8",
      },
      s: ["**Genel kurul** ve yönetim kurulu.",
          "Denetleme kurulu ve **disiplin kurulu**.",
          "Sendika bunların dışında başka organlar da kurabilir."],
      q: "4688’e göre sendikanın zorunlu organları nelerdir?", a: "Genel kurul, yönetim kurulu, denetleme kurulu, disiplin kurulu",
      h: "G-Y-D-D: Genel, Yönetim, Denetleme, Disiplin." },
    { id: "m6-genel", e: "🗳️", t: "Genel kurul", p: 5,
      story: {
        title: "İki toplantı tarihi",
        scenes: [
          ["Kuruluş", "Sendika tüzel kişilik kazanıyor.", "Ece ilk genel kurulu beş ay sonrasına yazıyor."],
          ["İlk kontrol", "Beş ay altı aylık sınırı aşmıyor.", "İlk toplantı planı uygun."],
          ["Sonraki dönem", "Tüzük olağan toplantıyı üç yılda bir öngörüyor.", "Bu süre de dört yılı geçmiyor."],
        ],
        rule: "İlk genel kurul tüzel kişilik kazanılmasından itibaren altı ay içinde yapılır.",
        note: "Olağan genel kurul aralığını tüzük belirler ve süre dört yılı aşamaz.",
        tip: "İlk toplantı için ay, olağan toplantılar için yıl hesabı yap.",
        sourcePage: 5,
        sourceLabel: "4688 · md. 10",
      },
      s: ["İlk genel kurul tüzel kişilikten itibaren **altı ay** içinde yapılır.",
          "Olağan genel kurul **dört yılı** aşmamak üzere yapılır.",
          "Toplantı için üye ya da delegelerin salt çoğunluğu gerekir.",
          "İlk toplantıda çoğunluk olmazsa ikinci toplantı en geç 15 gün sonra yapılır.",
          "İkinci toplantıda çoğunluk aranmaz."],
      q: "Olağan genel kurul en geç kaç yılda bir yapılır?", a: "Dört yıl",
      h: "İlk kurul 6 ay. Olağan kurul 4 yıl." },
    { id: "m6-uye", e: "🔢", t: "Kurulların üye sayıları", p: 7,
      story: {
        title: "Sekiz kişilik liste",
        scenes: [
          ["Liste", "Ece sendika yönetim kurulu için sekiz isim görüyor.", "Üst sınırı kontrol ediyor."],
          ["Karşılaştırma", "Sendika yönetiminde en çok yedi üye olabilir.", "Sekiz isim bu sınırı aşıyor."],
          ["Yeni soru", "Aynı sayı konfederasyon yönetiminde değerlendiriliyor.", "Sekiz kişi bu kez aralıkta kalıyor."],
        ],
        rule: "Sendika ve şube yönetim kurulları üç ile yedi üyeden oluşur.",
        note: "Konfederasyon yönetiminde sınır beş ile on üyedir.",
        tip: "Sekiz kişilik yönetim kurulunda önce kuruluşun sendika mı konfederasyon mu olduğuna bak.",
        sourcePage: 7,
        sourceLabel: "4688 · md. 13",
      },
      s: ["Sendika ve şube yönetim kurulu en az 3, en çok **7** üyedir.",
          "Konfederasyon yönetim kurulu en az 5, en çok **10** üyedir.",
          "Disiplin kurulu ve denetleme kurulu en az 3, en çok 5 üyedir."],
      q: "Sendika yönetim kurulu en az ve en çok kaç üyeden oluşur?", a: "En az 3, en çok 7",
      h: "3-7 sendika. 5-10 konfederasyon. 3-5 disiplin ve denetleme." },
    { id: "m6-uyelik", e: "📝", t: "Üye olmak", p: 7,
      story: {
        title: "Cevap gelmeyince",
        scenes: [
          ["Form", "Ece üyelik formunu üç nüsha imzalıyor.", "Sendikaya başvuruyor."],
          ["Bekleyiş", "Otuz gün boyunca ret kararı gelmiyor.", "Ece hâlâ beklemesi gerektiğini sanıyor."],
          ["Sonuç", "Ayşe süreyi kontrol ediyor.", "Süresinde reddedilmeyen başvuru kabul edilmiş sayılıyor."],
        ],
        rule: "Üyelik başvurusu sendikanın yetkili organınca kabul edilir.",
        note: "En çok otuz gün içinde reddedilmeyen başvuru kabul edilmiş sayılır.",
        tip: "Üyelikte otuz günlük sessizlik ret sonucu doğurmaz.",
        sourcePage: 7,
        sourceLabel: "4688 · md. 14",
      },
      s: ["Sendikaya üye olmak serbesttir.",
          "Kamu görevlisi kendi hizmet kolundaki bir sendikaya üye olabilir.",
          "Üye formu **üç nüsha** doldurulup imzalanır.",
          "Sendika **30 gün** içinde reddetmezse üyelik kabul edilmiş sayılır."],
      q: "Sendika üyelik başvurusunu kaç gün içinde reddetmezse başvuru kabul edilmiş sayılır?", a: "30 gün",
      h: "Üç nüsha form. Otuz gün sessizlik = kabul." },
    { id: "m6-cekilme", e: "🚪", t: "Üyelikten çekilmek", p: 9,
      story: {
        title: "Çekilme bildirimi",
        scenes: [
          ["Karar", "Bora sendikadan ayrılmaya karar veriyor.", "Bildirimi üç nüsha hazırlayıp imzalıyor."],
          ["Teslim", "Bildirimi çalıştığı kuruma veriyor.", "Tarihli bir örneğini alıyor."],
          ["Takvim", "Bora teslim tarihini işaretliyor.", "Çekilme otuz gün sonra geçerli olacak."],
        ],
        rule: "Üyelikten çekilme bildirimi görevlinin kurumuna verilir.",
        note: "Çekilme kuruma başvurudan otuz gün sonra geçerli olur.",
        tip: "Süreyi sendikanın haberdar olduğu günden değil kuruma teslimden başlat.",
        sourcePage: 9,
        sourceLabel: "4688 · md. 16",
      },
      s: ["Her üye üyelikten serbestçe çekilebilir.",
          "Çekilme bildirimi de üç nüsha doldurulur. Bildirim **kuruma** verilir.",
          "Kamu işvereni bildirimin örneğini 15 gün içinde sendikaya gönderir.",
          "Çekilme, bildirimin kuruma verilmesinden **30 gün sonra** geçerli olur."],
      q: "Üyelikten çekilme bildirimi nereye verilir?", a: "Kamu görevlisinin çalıştığı kuruma",
      h: "Üye olmak: sendikaya başvur. Çekilmek: kuruma bildir." },
    { id: "m6-temsilci", e: "🙋", t: "İşyeri sendika temsilcisi", p: 14,
      story: {
        title: "Bir kişi daha",
        scenes: [
          ["Sayım", "Bir işyerinde 600 kamu görevlisi var.", "En çok üyesi olan sendika temsilci seçecek."],
          ["İlk hesap", "Ece tabloyu okuyor.", "Bu sayıda en çok iki temsilci seçilebiliyor."],
          ["Yeni örnek", "Çalışan sayısı 601 olsaydı sınır üçe çıkardı.", "Tek kişi aralığı değiştiriyor."],
        ],
        rule: "Temsilci seçme yetkisi işyerinde en çok üyesi bulunan sendikadadır.",
        note: "Üst sınır 201 ile 600 görevli için iki, 601 ile 1000 için üçtür.",
        tip: "Yetki için üye sayısına, temsilci sınırı için işyerindeki kamu görevlisi sayısına bak.",
        sourcePage: 14,
        sourceLabel: "4688 · md. 23",
      },
      s: ["Temsilciyi en çok üyesi olan sendika seçer.",
          "İşyerinde 200’e kadar kamu görevlisi varsa **bir** temsilci seçilir.",
          "201 ile 600 arası en çok iki, 601 ile 1000 arası en çok üç temsilci.",
          "1001 ile 2000 arası en çok dört, 2000’den fazla ise en çok **beş** temsilci."],
      q: "450 kamu görevlisinin çalıştığı işyerinde en çok kaç sendika temsilcisi seçilebilir?", a: "İki",
      h: "200, 600, 1000, 2000 eşikleri. 1’den 5’e." },
    { id: "m6-aidat", e: "💳", t: "Aidat ve üye tespiti", p: 15,
      story: {
        title: "Kesinti ve sayım",
        scenes: [
          ["Bordro", "Ayşe üyelik aidatının aylıktan kesildiğini görüyor.", "Paranın nereye gideceğini kontrol ediyor."],
          ["Aktarım", "Kamu işvereni kesintiyi sendika hesabına aktarıyor.", "Bunun için beş günlük süre var."],
          ["Sayım", "Ece ayrıca üye tespit listesini açıyor.", "Listede 15 Mayıs itibarıyla durum esas alınıyor."],
        ],
        rule: "Aidatı kamu işvereni keser ve beş gün içinde sendika hesabına yatırır.",
        note: "Üye sayısının tespitinde esas alınan tarih 15 Mayıs’tır.",
        tip: "Aidat aktarımındaki beş gün ile üye tespitindeki 15 Mayıs tarihini ayır.",
        sourcePage: 15,
        sourceLabel: "4688 · md. 25 ve 30",
      },
      s: ["Üyelik aidatı kamu işverenince maaştan kesilir.",
          "Kesilen para **beş gün** içinde sendikanın hesabına yatırılır.",
          "Üye sayıları her yıl tespit edilir.",
          "Tespitte esas alınan tarih **15 Mayıs**tır."],
      q: "Sendika üye sayılarının tespitinde esas alınan tarih hangisidir?", a: "15 Mayıs",
      h: "Aidat 5 gün. Tespit 15 Mayıs." },
  ],
};

export const rows = `
6|2|Hizmet kolu|4688 sayılı Kanun’a göre sendikaların kurulabileceği kaç hizmet kolu vardır?|11|10|12|9|Madde 5’te on bir hizmet kolu sayılmıştır.
6|2|Eğitim kolu|4688’e göre öğretmen hangi hizmet kolunda sendikaya üye olabilir?|Eğitim, öğretim ve bilim hizmetleri|Sağlık ve sosyal hizmetler|Yerel yönetim hizmetleri|Ulaştırma hizmetleri|Üyelik çalışılan hizmet koluna göre belirlenir.
6|3|Kuruluş|4688 sayılı Kanun’a göre sendikaların kuruluşu için hangisi doğrudur?|Önceden izin almaksızın serbestçe kurulurlar|Valilik izniyle kurulurlar|Bakanlık onayıyla kurulurlar|Mahkeme kararıyla kurulurlar|Madde 6’ya göre sendika ve konfederasyonlar önceden izin almaksızın serbestçe kurulur.
6|3|Valilik|Sendika kurucuları kuruluş dilekçesini ve eklerini nereye vermek zorundadır?|Sendika merkezinin bulunacağı ilin valiliğine|Çalışma ve Sosyal Güvenlik Bakanlığına|Noterliğe|İl millî eğitim müdürlüğüne|Madde 6’ya göre belgeler sendika merkezinin bulunacağı ilin valiliğine verilir.
6|5|Zorunlu organlar|Aşağıdakilerden hangisi 4688 sayılı Kanun’a göre sendikaların zorunlu organlarından biri değildir?|Danışma kurulu|Genel kurul|Denetleme kurulu|Disiplin kurulu|Madde 8’e göre zorunlu organlar genel kurul, yönetim kurulu, denetleme kurulu ve disiplin kuruludur.
6|5|İlk genel kurul|4688 sayılı Kanun’a göre sendikanın ilk genel kurulu tüzel kişilik kazanmasından itibaren ne kadar süre içinde yapılır?|Altı ay|Üç ay|Bir yıl|İki yıl|Madde 10’a göre ilk genel kurul altı ay içinde yapılır.
6|5|Olağan genel kurul|4688 sayılı Kanun’a göre olağan genel kurul toplantıları en geç kaç yılda bir yapılır?|4|2|3|5|Madde 10’a göre olağan genel kurul dört yılı aşmamak üzere tüzükte belirtilen sürede yapılır.
6|5|İkinci toplantı|Genel kurulun ilk toplantısında çoğunluk sağlanamazsa ikinci toplantı en çok kaç gün sonra yapılır?|15|7|30|45|Madde 10’a göre ikinci toplantı en çok 15 gün sonra yapılır ve bu toplantıda çoğunluk aranmaz.
6|7|Yönetim kurulu|4688 sayılı Kanun’a göre sendika yönetim kurulu en az ve en çok kaç üyeden oluşur?|3 – 7|5 – 10|3 – 5|5 – 7|Madde 13’e göre sendika ve şube yönetim kurulları en az üç, en çok yedi üyedir.
6|7|Konfederasyon|4688 sayılı Kanun’a göre konfederasyon yönetim kurulu en az ve en çok kaç üyeden oluşur?|5 – 10|3 – 7|3 – 5|7 – 11|Madde 13’e göre konfederasyon yönetim kurulu en az beş, en çok on üyedir.
6|7|Üyelik formu|4688 sayılı Kanun’a göre sendika üyelik formu kaç nüsha doldurulur?|3|2|1|4|Madde 14’e göre üye formu üç nüsha olarak doldurulup imzalanır.
6|7|Sessiz kabul|Üyelik başvurusu sendika tarafından en çok kaç gün içinde reddedilmezse kabul edilmiş sayılır?|30|15|45|60|Madde 14’e göre otuz gün içinde reddedilmeyen başvuru kabul edilmiş sayılır.
6|9|Çekilme|4688 sayılı Kanun’a göre üyelikten çekilme bildirimi nereye verilir?|Kamu görevlisinin kurumuna|Sendikaya|Valiliğe|Konfederasyona|Madde 16’ya göre çekilme, bildirimin kuruma verilmesiyle gerçekleşir.
6|14|Temsilci sayısı|İşyerinde 800 kamu görevlisi çalışıyorsa en çok kaç işyeri sendika temsilcisi seçilebilir?|3|2|4|5|Madde 23’e göre 601–1000 arasında en çok üç temsilci seçilebilir.
6|15|Aidat|Kamu işverenince maaştan kesilen sendika aidatı kaç gün içinde sendika hesabına yatırılır?|5|3|7|10|Madde 25’e göre kesilen ödentiler beş gün içinde sendikanın banka hesabına yatırılır.
6|18|Tespit tarihi|4688 sayılı Kanun’a göre sendika üye sayılarının tespitinde hangi tarih esas alınır?|15 Mayıs|1 Ocak|15 Haziran|31 Aralık|Madde 30’a göre tespitte her yıl 15 Mayıs tarihi esas alınır.
`;
