// Ünite 9 · 4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun.

export const unit = {
  n: 9,
  title: '4483 Memurların Yargılanması',
  short: 'Soruşturma izni',
  color: '#6B5B95',
  e: '🔏',
  cards: [
    { id: 'm9-kapsam', e: '📌', t: 'Kanun neyi kapsar?', p: 1,
      s: ['**Madde 2**: Kanun, memurun **görevi sebebiyle** işlediği suçları kapsar.',
          'Görevle ilgisi olmayan suçlar bu kanuna girmez.',
          'Ağır cezalık **suçüstü** hâli genel hükümlere tabidir.',
          'Disiplin hükümleri saklıdır. Yani disiplin süreci ayrıca yürür.'],
      q: '4483 hangi suçları kapsar?', a: 'Memurların görevleri sebebiyle işledikleri suçları',
      h: 'Görev + suç = 4483. Suçüstü ağır ceza hariç.' },
    { id: 'm9-merci', e: '🔑', t: 'İzni kim verir?', p: 1,
      s: ['**Madde 3** soruşturma izni vermeye yetkili mercileri sayar.',
          'İlçede görevli memur için **kaymakam**.',
          'İlde ve merkez ilçede görevli memur için **vali**. Kaymakamlar için de vali.',
          'Bakanlık merkez teşkilatındaki memur için o kurumun en üst idari amiri.'],
      q: 'İlçe millî eğitim müdürlüğünde çalışan bir memur için soruşturma iznini kim verir?', a: 'Kaymakam',
      h: 'İlçe = kaymakam. İl ve merkez ilçe = vali.',
      x: ['✅ Bir ilçedeki okulun öğretmeni için izni **kaymakam** verir.',
          '✅ İl merkezindeki okulun öğretmeni için izni **vali** verir.'] },
    { id: 'm9-savci', e: '👨‍⚖️', t: 'Savcının yapacağı', p: 2,
      s: ['**Madde 4**: Savcı ihbar alınca sınırlı işlem yapar.',
          'Yalnızca **kaybolabilecek delilleri** tespit eder.',
          'Memurun **ifadesini almaz**.',
          'Evrakın örneğini yetkili mercie gönderir ve soruşturma izni ister.'],
      q: '4483’e göre savcı ihbar aldığında memurun ifadesini alabilir mi?', a: 'Hayır; yalnızca kaybolabilecek delilleri tespit edip izin ister',
      h: 'Savcı: delil topla, izin iste, ifade alma.' },
    { id: 'm9-on', e: '🔎', t: 'Ön inceleme', p: 3,
      s: ['**Madde 5**: Yetkili merci önce bir **ön inceleme** başlatır.',
          'Ön incelemeyi kendisi yapabilir ya da birini görevlendirebilir.',
          '**Madde 6**: Ön incelemeci memurun ifadesini alır.',
          'Bilgi ve belgeleri toplar. Görüşünü bir **raporla** mercie sunar.'],
      q: '4483’e göre memurun ifadesini kim alır?', a: 'Ön inceleme yapan kişi',
      h: 'İfade savcıda değil, ön incelemecide.' },
    { id: 'm9-sure', e: '⏳', t: 'Karar süresi', p: 3,
      s: ['**Madde 7**: Merci kararını en geç **30 gün** içinde verir.',
          'Süre suçun öğrenilmesinden başlar. Ön inceleme de bu süreye dahildir.',
          'Zorunlu hâllerde süre bir defa **15 gün** uzatılabilir.'],
      q: 'Soruşturma izni kararı en geç kaç gün içinde verilir?', a: '30 gün, zorunlu hâlde 15 gün uzatılabilir',
      h: '30 + 15 = en çok 45 gün.' },
    { id: 'm9-itiraz', e: '📮', t: 'İtiraz', p: 4,
      s: ['**Madde 9**: Karara itiraz süresi tebliğden itibaren **10 gündür**.',
          'İzin verilmesine memur itiraz eder. Verilmemesine savcı ya da şikâyetçi itiraz eder.',
          'Kaymakam ve vali kararlarına itiraz **bölge idare mahkemesine** yapılır.',
          'Üst düzey merci kararlarına itiraz Danıştay İkinci Dairesine yapılır.',
          'İtiraz en geç üç ayda karara bağlanır. Karar kesindir.'],
      q: 'Valinin soruşturma izni kararına nereye itiraz edilir?', a: 'Bölge idare mahkemesine',
      h: 'İtiraz 10 gün. Vali ve kaymakam: bölge idare. Üst merci: Danıştay.' },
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
