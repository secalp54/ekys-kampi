// Ünite 3 · Program tasarımı ve kavramsal beceriler. Kaynak: TYMM Ortak Metni, s. 14–21.

export const unit = {
  n: 3,
  title: 'Kavramsal beceriler',
  short: 'KB1, KB2, KB3',
  color: '#7A4EA3',
  e: '🧩',
  cards: [
    { id: 't3-orgu', e: '🕸️', t: 'Program bir örgüdür', p: 15,
      s: ['Program tasarımı **ilişkisel ve döngüsel** bir yapıdadır.',
          'Beceriler, eğilimler ve değerler bir **örgü** gibi birbirine bağlanır.',
          'Bu yüzden bazı kavramlar farklı başlıklarda tekrar görünür.'],
      q: 'TYMM program tasarımının yapısı nasıl nitelendirilir?', a: 'İlişkisel ve döngüsel',
      h: 'Örgü: ilmekler birbirine bağlı.' },
    { id: 't3-cikti', e: '🧮', t: 'Öğrenme çıktısı neyden oluşur?', p: 15,
      s: ['Öğrenme çıktısı üç parçanın birleşmesiyle oluşur.',
          'Bunlar **kavramsal beceriler**, alan becerileri ve içerik çerçevesidir.',
          'İçerik çerçevesi derse ait bilgi kümeleridir.',
          'Çıktıya ulaşılıp ulaşılmadığını **öğrenme kanıtları** gösterir.'],
      q: 'Öğrenciler öğrenme çıktısına ne düzeyde ulaştı? Bunu belirlemek için ne kullanılır?', a: 'Öğrenme kanıtları',
      h: 'Kavramsal + alan + içerik = çıktı. Kanıt = ölçme.' },
    { id: 't3-uc', e: '🪜', t: 'Kavramsal becerilerin üç düzeyi', p: 16,
      s: ['Kavramsal beceriler üç düzeye ayrılır.',
          '**KB1** temel becerilerdir. Karmaşık süreç gerektirmez.',
          '**KB2** bütünleşik becerilerdir. Sayısı yirmidir.',
          'KB3 üst düzey düşünme becerileridir. Sayısı üçtür.'],
      q: 'Kavramsal beceriler hangi üç düzeyde ele alınır?', a: 'Temel (KB1), bütünleşik (KB2), üst düzey düşünme (KB3)',
      h: 'KB1 basit, KB2 yirmi, KB3 üç.' },
    { id: 't3-kb1', e: '✏️', t: 'KB1: temel beceriler', p: 16,
      s: ['Temel beceriler karmaşık bir süreç gerektirmez.',
          'Kolayca edinilir ve **gözlenebilir**.',
          'Örnekler: saymak, okumak, yazmak, çizmek, bulmak.',
          'Seçmek, belirlemek, ölçmek, sunmak ve kaydetmek de temel beceridir.'],
      q: 'Saymak, okumak, yazmak, ölçmek hangi beceri düzeyine örnektir?', a: 'Temel beceriler (KB1)',
      h: 'KB1 = tek adımda yapılan işler.' },
    { id: 't3-kb2a', e: '🔗', t: 'KB2: bütünleşik beceriler (1–10)', p: 16,
      s: ['Yirmi bütünleşik beceri vardır. İlk onu şunlardır.',
          'Çelişki giderme, **gözlemleme**, özetleme, çözümleme, sınıflandırma.',
          'Bilgi toplama, karşılaştırma, **sorgulama**, genelleme, çıkarım yapma.'],
      q: 'KB2.1 kodlu bütünleşik beceri hangisidir?', a: 'Çelişki giderme',
      h: 'Listenin başı "çelişki giderme", sonu "sentezleme".' },
    { id: 't3-kb2b', e: '🔗', t: 'KB2: bütünleşik beceriler (11–20)', p: 16,
      s: ['Gözleme dayalı tahmin etme ve mevcut bilgiye dayalı tahmin etme.',
          'Yapılandırma, **yorumlama**, yansıtma.',
          'Muhakeme, yani akıl yürütme. Sonra değerlendirme ve tartışma.',
          'Mantıksal denetleme ve en sonda **sentezleme**.'],
      q: 'KB2.20 kodlu, listenin son bütünleşik becerisi hangisidir?', a: 'Sentezleme',
      h: 'İki çeşit tahmin var: gözleme dayalı ve bilgiye dayalı.' },
    { id: 't3-muhakeme', e: '🧠', t: 'Muhakemenin üç türü', p: 19,
      s: ['Muhakeme, yani akıl yürütme, KB2.16 kodlu beceridir.',
          'Üç türü vardır.',
          '**Tümevarımsal** akıl yürütme. Gözlemden genellemeye gider.',
          '**Tümdengelimsel** akıl yürütme. Genelden özele gider.',
          'Analojik akıl yürütme. Benzerlikten çıkarım yapar.'],
      q: 'Muhakeme becerisinin üç türü nelerdir?', a: 'Tümevarımsal, tümdengelimsel ve analojik akıl yürütme',
      h: 'Tümevarım yukarı çıkar, tümdengelim aşağı iner, analoji yana bakar.',
      x: ['✅ Üç kuğu beyaz gördüm. **Bütün kuğular beyazdır** dedim. Bu tümevarım.',
          '✅ Bütün metaller iletkendir. Bakır metaldir. **Bakır iletkendir.** Bu tümdengelim.'] },
    { id: 't3-kb3', e: '🏔️', t: 'KB3: üst düzey düşünme', p: 21,
      s: ['Üç üst düzey düşünme becerisi vardır.',
          'KB3.1 **karar verme**.',
          'KB3.2 **problem çözme**.',
          'KB3.3 eleştirel düşünme.',
          'Bütünleşik beceriler bunların süreç bileşeni olarak çalışabilir.'],
      q: 'Üç üst düzey düşünme becerisi hangileridir?', a: 'Karar verme, problem çözme, eleştirel düşünme',
      h: 'KPE: Karar, Problem, Eleştirel.' },
    { id: 't3-sb', e: '🔢', t: 'Süreç bileşenleri (SB)', p: 17,
      s: ['Her becerinin adım adım yapılan parçaları vardır.',
          'Bunlara **süreç bileşeni** denir. Kodu SB ile biter.',
          'Öğretmen öğrencinin gelişimini bu adımlar üzerinden izler.'],
      q: 'Bir becerinin adım adım parçalarına ne ad verilir?', a: 'Süreç bileşenleri',
      h: 'SB = süreç bileşeni = becerinin basamakları.',
      x: ['✅ **KB2.6.SB1**: bilgiye ulaşmak için kullanacağı araçları belirlemek.',
          '✅ **KB2.6.SB3**: ulaşılan bilgileri doğrulamak.'] },
  ],
};

export const rows = `
3|15|Program yapısı|TYMM program geliştirme tasarımının yapısı ortak metinde nasıl nitelendirilir?|İlişkisel ve döngüsel|Doğrusal ve aşamalı|Konu merkezli ve sarmal|Hiyerarşik ve kapalı|Metin, program tasarımının ilişkisel ve döngüsel yapısını vurgular. Kavramlar örgü temelinde birbirine bağlanır.
3|15|Öğrenme çıktısı|Ortak metne göre öğrenme çıktılarını hangi üç bileşen birlikte oluşturur?|Kavramsal beceriler, alan becerileri, içerik çerçevesi|Eğilimler, değerler, okuryazarlık|Temel kabuller, köprü kurma, uygulamalar|Sosyal-duygusal beceriler, eğilimler, değerler|Kavramsal beceriler ve alan becerileri, içerik çerçevesi ile bütünleşerek öğrenme çıktılarını oluşturur.
3|15|Öğrenme kanıtları|Öğrencilerin öğrenme çıktılarına ulaşma düzeyini belirlemek için ne kullanılır?|Öğrenme kanıtları|Temel kabuller|Eğilimler|Program dışı etkinlikler|Metne göre öğrenme çıktılarına ulaşma düzeyini belirlemek için öğrenme kanıtları kullanılır.
3|16|KB1|"Saymak, okumak, yazmak, çizmek, ölçmek" aşağıdakilerden hangisine örnektir?|Temel beceriler (KB1)|Bütünleşik beceriler (KB2)|Üst düzey düşünme becerileri (KB3)|Alan becerileri|Bu eylemler karmaşık süreç gerektirmeyen ve gözlenebilen temel becerilerdir.
3|16|KB2 sayısı|TYMM’de kaç bütünleşik beceri tanımlanmıştır?|20|10|15|21|Metinde yirmi bütünleşik beceri tanımlanmıştır.
3|16|KB2|Aşağıdakilerden hangisi bütünleşik becerilerden (KB2) biri değildir?|Karar verme|Sınıflandırma|Yorumlama|Sentezleme|Karar verme bir üst düzey düşünme becerisidir (KB3.1). Diğerleri bütünleşik beceridir.
3|16|KB2|Aşağıdakilerden hangisi bütünleşik beceriler arasında yer alır?|Çelişki giderme|Problem çözme|Eleştirel düşünme|Empati|Çelişki giderme KB2.1’dir. Problem çözme ve eleştirel düşünme KB3, empati ise bir sosyal eğilimdir.
3|16|Tahmin etme|Bütünleşik beceriler arasında hangi iki tahmin etme becerisi yer alır?|Gözleme dayalı ve mevcut bilgiye/veriye dayalı tahmin etme|Sezgisel ve mantıksal tahmin etme|Sayısal ve sözel tahmin etme|Kısa vadeli ve uzun vadeli tahmin etme|KB2.11 gözleme dayalı, KB2.12 mevcut bilgiye/veriye dayalı tahmin etmedir.
3|19|Muhakeme|Muhakeme (akıl yürütme) becerisinin alt türleri hangi seçenekte doğru verilmiştir?|Tümevarımsal, tümdengelimsel, analojik|Tümevarımsal, sezgisel, eleştirel|Analitik, sentetik, yaratıcı|Tümdengelimsel, deneysel, yansıtıcı|KB2.16 muhakemenin üç türü vardır: tümevarımsal, tümdengelimsel ve analojik akıl yürütme.
3|19|Tümevarım|"Gözlem yapmak, örüntü bulmak, genelleme yapmak" süreç bileşenleri hangi beceriye aittir?|Tümevarımsal akıl yürütme|Tümdengelimsel akıl yürütme|Analojik akıl yürütme|Sınıflandırma|Bu üç adım KB2.16.1 tümevarımsal akıl yürütmenin süreç bileşenleridir.
3|21|KB3|Aşağıdakilerden hangisi üst düzey düşünme becerilerinden biri değildir?|Sorgulama|Karar verme|Problem çözme|Eleştirel düşünme|Üç üst düzey düşünme becerisi karar verme, problem çözme ve eleştirel düşünmedir. Sorgulama bütünleşik beceridir (KB2.8).
3|17|Süreç bileşeni|"KB2.6.SB1" kodundaki "SB" neyi ifade eder?|Süreç bileşeni|Sosyal beceri|Sınıf bilgisi|Seviye basamağı|Kodun sonundaki SB, becerinin adım adım parçası olan süreç bileşenini gösterir.
`;
