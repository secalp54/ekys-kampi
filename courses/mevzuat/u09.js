// Ünite 9 · 4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun.

export const unit = {
  n: 9,
  title: '4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun',
  short: 'Soruşturma izni',
  color: '#6B5B95',
  e: '🔏',
  cards: [
    { id: "m9-kapsam", e: "📌", t: "Kanun neyi kapsar?", p: 1,
      story: {
        title: "Görevle bağlantı",
        scenes: [
          ["İhbar", "Ayşe iki örnek olay okuyor.", "İkisinde de adı geçen kişi memur."],
          ["Ayrım", "Biri görevle ilgisiz kişisel bir olay.", "Diğeri memurun görevi sebebiyle yaptığı işlemle ilgili."],
          ["İnceleme", "Ayşe ikinci dosyayı ayırıyor.", "Sonra özel usul veya istisna bulunup bulunmadığına bakıyor."],
        ],
        rule: "Kanun kapsamındaki kamu görevlilerinde suçun görev sebebiyle işlenmesi aranır.",
        note: "Ağır cezayı gerektiren suçüstü hâli genel hükümlere tabidir.",
        tip: "Kişinin memur olması tek başına yetmez, fiilin görevle bağını ara.",
        sourcePage: 1,
        sourceLabel: "4483 · md. 2",
      },
      s: ["Kanun, memurun **görevi sebebiyle** işlediği suçları kapsar.",
          "Görevle ilgisi olmayan suçlar bu kanuna girmez.",
          "Ağır cezalık **suçüstü** hâli genel hükümlere tabidir.",
          "Disiplin hükümleri saklıdır. Yani disiplin süreci ayrıca yürür."],
      q: "4483 hangi suçları kapsar?", a: "Memurların görevleri sebebiyle işledikleri suçları",
      h: "Görev + suç = 4483. Suçüstü ağır ceza hariç." },
    { id: "m9-merci", e: "🔑", t: "İzni kim verir?", p: 1,
      story: {
        title: "İki farklı ilçe",
        scenes: [
          ["İlk dosya", "Merkez dışındaki ilçede görevli bir memur hakkında izin isteniyor.", "Deniz kaymakamı işaretliyor."],
          ["İkinci dosya", "Aynı nitelikteki görev bu kez merkez ilçede.", "Ayşe adres farkını görüyor."],
          ["Sonuç", "İkinci dosyada vali yetkili.", "Görevin aynı kalması yetkili makamı sabit tutmuyor."],
        ],
        rule: "Genel kural olarak ilçedeki memur için kaymakam izin verir.",
        note: "İlde ve merkez ilçede görevli memur ile kaymakam hakkında vali yetkilidir.",
        tip: "İlçe kelimesinin önünde merkez yazıyorsa valiyi düşün.",
        sourcePage: 1,
        sourceLabel: "4483 · md. 3",
      },
      s: ["İlçede görevli memur için **kaymakam**.",
          "İlde ve merkez ilçede görevli memur için **vali**. Kaymakamlar için de vali.",
          "Bakanlık merkez teşkilatındaki memur için o kurumun en üst idari amiri."],
      q: "İlçe millî eğitim müdürlüğünde çalışan bir memur için soruşturma iznini kim verir?", a: "Kaymakam",
      h: "İlçe = kaymakam. İl ve merkez ilçe = vali.",
      x: ["✅ Bir ilçedeki okulun öğretmeni için izni **kaymakam** verir.","✅ İl merkezindeki okulun öğretmeni için izni **vali** verir."] },
    { id: "m9-savci", e: "👨‍⚖️", t: "Savcının yapacağı", p: 2,
      story: {
        title: "Kaybolabilecek kayıt",
        scenes: [
          ["Bildirim", "Cumhuriyet başsavcılığına kanun kapsamında bir ihbar geliyor.", "Bir kaydın kısa sürede kaybolma ihtimali var."],
          ["Acil adım", "Savcı kaybolabilecek delili tespit ediyor.", "Hakkında ihbar bulunan memurun ifadesini almıyor."],
          ["İzin", "Evrakın bir örneğini ilgili makama gönderiyor.", "Soruşturma izni istiyor."],
        ],
        rule: "Savcı izin öncesinde yalnız ivedi ve kaybolması muhtemel delilleri tespit eder.",
        note: "Hakkında ihbar bulunan görevlinin ifadesini bu aşamada almaz.",
        tip: "Delilin kaybolma riski memurun ifadesini alma yetkisi vermez.",
        sourcePage: 2,
        sourceLabel: "4483 · md. 4",
      },
      s: ["Savcı ihbar alınca sınırlı işlem yapar.",
          "Yalnızca **kaybolabilecek delilleri** tespit eder.",
          "Memurun **ifadesini almaz**.",
          "Evrakın örneğini yetkili mercie gönderir ve soruşturma izni ister."],
      q: "4483’e göre savcı ihbar aldığında memurun ifadesini alabilir mi?", a: "Hayır; yalnızca kaybolabilecek delilleri tespit edip izin ister",
      h: "Savcı: delil topla, izin iste, ifade alma." },
    { id: "m9-on", e: "🔎", t: "Ön inceleme", p: 3,
      story: {
        title: "Ön inceleme raporu",
        scenes: [
          ["Başlangıç", "Yetkili makam görevle ilgili iddiayı öğreniyor.", "Ön inceleme başlatıyor."],
          ["İnceleme", "Görevlendirilen kişi belgeleri topluyor.", "Hakkında inceleme yapılan memurun ifadesini alıyor."],
          ["Rapor", "İncelemeci görüşünü rapora yazıyor.", "İzin kararını verecek makama sunuyor."],
        ],
        rule: "Ön incelemeyi yapan kişi ifade alır ve görüşünü raporlar.",
        note: "Soruşturma izni kararını yetkili merci verir.",
        tip: "Raporu yazan kişiyle izin kararını veren makamı ayır.",
        sourcePage: 3,
        sourceLabel: "4483 · md. 5 ve 6",
      },
      s: ["Yetkili merci önce bir **ön inceleme** başlatır.",
          "Ön incelemeyi kendisi yapabilir ya da birini görevlendirebilir.",
          "Ön incelemeci memurun ifadesini alır.",
          "Bilgi ve belgeleri toplar. Görüşünü bir **raporla** mercie sunar."],
      q: "4483’e göre memurun ifadesini kim alır?", a: "Ön inceleme yapan kişi",
      h: "İfade savcıda değil, ön incelemecide." },
    { id: "m9-sure", e: "⏳", t: "Karar süresi", p: 3,
      story: {
        title: "İnceleme günleri sayılır mı?",
        scenes: [
          ["Takvim", "Yetkili merci olayı öğreniyor.", "Ayşe gün sayımını başlatıyor."],
          ["İnceleme", "Ön incelemede yirmi gün geçiyor.", "Olağan süreden on gün kalıyor."],
          ["Uzatma", "Zorunlu bir durum ortaya çıkıyor.", "Süre yalnız bir kez en çok on beş gün uzatılabilir."],
        ],
        rule: "Öğrenmeden itibaren karar süresi ön inceleme dahil en çok 30 gündür.",
        note: "Zorunlu hâlde tek uzatmayla toplam süre en fazla 45 güne çıkar.",
        tip: "Ön inceleme bitince yeni bir otuz günlük süre başlatma.",
        sourcePage: 4,
        sourceLabel: "4483 · md. 7",
      },
      s: ["Merci kararını en geç **30 gün** içinde verir.",
          "Süre suçun öğrenilmesinden başlar. Ön inceleme de bu süreye dahildir.",
          "Zorunlu hâllerde süre bir defa **15 gün** uzatılabilir."],
      q: "Soruşturma izni kararı en geç kaç gün içinde verilir?", a: "30 gün, zorunlu hâlde 15 gün uzatılabilir",
      h: "30 + 15 = en çok 45 gün." },
    { id: "m9-itiraz", e: "📮", t: "İtiraz", p: 4,
      story: {
        title: "İzin kararına itiraz",
        scenes: [
          ["Karar", "Vali ilde çalışan bir memur hakkında soruşturma izni veriyor.", "Karar memura tebliğ ediliyor."],
          ["Başvuru", "Memur itiraz etmek istiyor.", "Ayşe tebliğ gününü gösteriyor."],
          ["Adres", "Bu örnekte itirazı bölge idare mahkemesi inceleyecek.", "Memur on günlük süreyi kontrol ediyor."],
        ],
        rule: "İzin verilmesine hakkında inceleme yapılan görevli itiraz edebilir.",
        note: "İzin verilmezse Cumhuriyet başsavcılığı veya şikâyetçi itiraz edebilir.",
        tip: "Kimin itiraz edeceğini belirlemek için önce iznin verilip verilmediğine bak.",
        sourcePage: 4,
        sourceLabel: "4483 · md. 9",
      },
      s: ["Karara itiraz süresi tebliğden itibaren **10 gündür**.",
          "İzin verilmesine memur itiraz eder. Verilmemesine savcı ya da şikâyetçi itiraz eder.",
          "Kaymakam ve vali kararlarına itiraz **bölge idare mahkemesine** yapılır.",
          "Üst düzey merci kararlarına itiraz Danıştay İkinci Dairesine yapılır.",
          "İtiraz en geç üç ayda karara bağlanır. Karar kesindir."],
      q: "Valinin soruşturma izni kararına nereye itiraz edilir?", a: "Bölge idare mahkemesine",
      h: "İtiraz 10 gün. Vali ve kaymakam: bölge idare. Üst merci: Danıştay." },
  ],
};

export const rows = `
9|1|Kapsam|4483 sayılı Kanun hangi suçlar hakkında uygulanır?|Memurların görevleri sebebiyle işledikleri suçlar|Memurların özel hayatlarında işledikleri tüm suçlar|Yalnızca disiplin suçları|Ağır cezalık suçüstü hâlleri|Madde 2’ye göre kanun, memurların görevleri sebebiyle işledikleri suçları kapsar.
9|1|Suçüstü|4483 sayılı Kanun’a göre ağır cezayı gerektiren suçüstü hâli için hangisi doğrudur?|Genel hükümlere tabidir|Soruşturma izni gerekir|Valinin onayı gerekir|Disiplin kurulunda görülür|Madde 2’ye göre ağır cezayı gerektiren suçüstü hâli genel hükümlere tabidir.
9|1|İlçe|İlçede görevli bir öğretmen hakkında soruşturma izni vermeye yetkili merci kimdir?|Kaymakam|Vali|İlçe millî eğitim müdürü|Bakan|Madde 3/a’ya göre ilçede görevli memurlar için kaymakam yetkilidir.
9|1|Merkez ilçe|İl merkezindeki bir okulda görevli öğretmen hakkında soruşturma izni vermeye yetkili merci kimdir?|Vali|Kaymakam|İl millî eğitim müdürü|Bakan yardımcısı|Madde 3/b’ye göre ilde ve merkez ilçede görevli memurlar için vali yetkilidir.
9|1|Kaymakam hakkında|4483 sayılı Kanun’a göre kaymakamlar hakkında soruşturma izni vermeye yetkili merci kimdir?|Vali|İçişleri Bakanı|Cumhurbaşkanı|Danıştay|Madde 3/b’ye göre kaymakamlar hakkında vali yetkilidir.
9|2|Savcı|4483 sayılı Kanun’a göre ihbar alan Cumhuriyet başsavcısı aşağıdakilerden hangisini yapamaz?|Memurun ifadesini almak|Kaybolma ihtimali olan delilleri tespit etmek|Evrakın örneğini yetkili mercie göndermek|Soruşturma izni istemek|Madde 4’e göre savcı memurun ifadesine başvurmaksızın izin ister.
9|3|Ön inceleme|4483 sayılı Kanun’a göre yetkili merci suçu öğrendiğinde ilk olarak ne yapar?|Ön inceleme başlatır|Memuru görevden uzaklaştırır|Dosyayı mahkemeye gönderir|Disiplin cezası verir|Madde 5’e göre yetkili merci bir ön inceleme başlatır.
9|3|Karar süresi|4483 sayılı Kanun’a göre soruşturma izni kararı suçun öğrenilmesinden itibaren en geç kaç gün içinde verilir?|30|15|45|60|Madde 7’ye göre ön inceleme dahil en geç otuz gün içinde karar verilir.
9|3|Uzatma|4483 sayılı Kanun’a göre soruşturma izni süresi zorunlu hâllerde en çok kaç gün uzatılabilir?|15|10|30|7|Madde 7’ye göre bu süre zorunlu hâllerde on beş günü geçmemek üzere bir defa uzatılabilir.
9|4|İtiraz süresi|Soruşturma izni verilmesine veya verilmemesine ilişkin karara itiraz süresi tebliğden itibaren kaç gündür?|10|7|15|30|Madde 9’a göre itiraz süresi on gündür.
9|4|İtiraz eden|4483 sayılı Kanun’a göre soruşturma izni verilmemesi kararına kim itiraz edebilir?|Cumhuriyet başsavcılığı veya şikâyetçi|Yalnızca hakkında inceleme yapılan memur|Yalnızca vali|Disiplin kurulu|Madde 9’a göre izin verilmemesine karşı Cumhuriyet başsavcılığı veya şikâyetçi itiraz edebilir.
9|4|İtiraz mercii|Kaymakamın verdiği soruşturma izni kararına itiraz nereye yapılır?|Bölge idare mahkemesine|Danıştay İkinci Dairesine|Valiye|Ağır ceza mahkemesine|Madde 9’a göre kaymakam ve vali kararlarına itiraz bölge idare mahkemesinde incelenir.
`;
