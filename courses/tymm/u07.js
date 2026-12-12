// Ünite 7 · Farklılaştırma, okul temelli planlama ve program yapısı. Kaynak: TYMM Ortak Metni, s. 50–57.

export const unit = {
  n: 7,
  title: 'Farklılaştırma ve okul',
  short: 'Okul yöneticisinin alanı',
  color: '#4A6B8A',
  e: '🏫',
  cards: [
    { id: 't7-fark', e: '🎨', t: 'Farklılaştırılmış öğretim', p: 50,
      s: ['**Farklılaştırılmış öğretim**, her öğrencinin farklı ihtiyacını karşılayan bir stratejidir.',
          'Üç boyut özelleştirilir: **içerik, süreç ve ürün**.',
          'Özelleştirme öğrencinin hazırbulunuşluğuna, ilgisine ve öğrenme profiline göre yapılır.',
          'Hazırbulunuşluk, öğrencinin yeni öğrenmeye hazır olma düzeyidir.'],
      q: 'Farklılaştırılmış öğretimde hangi üç boyut özelleştirilir?', a: 'İçerik, süreç ve ürün',
      h: 'Ne öğrenir (içerik), nasıl öğrenir (süreç), nasıl gösterir (ürün).' },
    { id: 't7-ilke', e: '6️⃣', t: 'Farklılaştırmanın altı ilkesi', p: 50,
      s: ['Birinci ilke **esnekliktir**. Farklılaştırmanın en önemli özelliğidir.',
          'Sonra bireysel farklılıklara saygı ve değişime açıklık gelir.',
          'Bireysel ve grup beklentileri arasında denge kurulur.',
          'Her öğrenci **kendi hızında** ilerler.',
          'Değerlendirme sürekli, geliştirici ve çeşitlidir.'],
      q: 'Farklılaştırmanın en önemli özelliği hangi ilkedir?', a: 'Esneklik',
      h: 'Esnek, saygılı, açık, dengeli, kendi hızında, sürekli değerlendiren.' },
    { id: 't7-zengin', e: '🚀', t: 'Zenginleştirme', p: 50,
      s: ['**Zenginleştirme**, ileri düzeydeki öğrenciler için yapılır.',
          'Daha soyut kavramlara ve genellemelere odaklanır.',
          'Üst düzey düşünme, açık uçlu problemler ve keşif öne çıkar.',
          'Öğrenci ürünlerini **gerçek bir kitleye** sunar.'],
      q: 'Açık uçlu problemler ve gerçek alıcı kitleye ürün sunma hangi yaklaşımın parçasıdır?', a: 'Zenginleştirme',
      h: 'Zenginleştirme = daha derine, daha ileriye.' },
    { id: 't7-destek', e: '🤲', t: 'Destekleme', p: 53,
      s: ['**Destekleme**, akranlarının gerisinde kalan öğrenciler için yapılır.',
          'Amaç öğrencinin sınıftaki **akranlarına yetişmesidir**.',
          'İçerik küçük parçalara bölünür, adım adım anlatılır.',
          'Sesli kitap, alt yazılı video ve görsel ipuçları kullanılır.'],
      q: 'Destekleme yaklaşımının amacı nedir?', a: 'Öğrencinin performans yönünden akranlarına yetişmesini desteklemek',
      h: 'Zenginleştirme ileri götürür. Destekleme yetiştirir.',
      x: ['✅ Konuyu küçük adımlara bölmek **destekleme**dir.',
          '✅ Ürünü gerçek bir kitleye sunmak **zenginleştirme**dir.'] },
    { id: 't7-otp', e: '🗓️', t: 'Okul temelli planlama', p: 53,
      s: ['**Okul temelli planlama**, öğretmenlere programı uyarlama imkânı veren süredir.',
          'Bu süreye **zümre öğretmenler kurulu** karar verir.',
          'Araştırma, gözlem, proje, yerel çalışma ve okuma etkinlikleri yapılabilir.',
          'Süre her dersin süre tablosunda yazar. Yıllık plana işlenir.',
          '1739 sayılı Kanun’daki genel amaçlar dikkate alınır.'],
      q: 'Okul temelli planlamada yapılacak çalışmalara hangi kurul karar verir?', a: 'Zümre öğretmenler kurulu',
      h: 'OTP = zümre karar verir, yıllık plana yazılır.' },
    { id: 't7-pde', e: '⛺', t: 'Program dışı etkinlikler', p: 54,
      s: ['**Program dışı etkinlikler** eğitimi sınıf ve okul sınırlarının ötesine taşır.',
          'Zihinsel, sosyal-duygusal, fiziksel ve **ahlaki gelişimi** destekler.',
          'Bütüncül eğitimin destekleyicisi olarak görülür.',
          'Alt başlıkları arasında **sosyal sorumluluk** ve hayat boyu öğrenme vardır.'],
      q: 'Program dışı etkinlikler eğitimde nasıl bir rol üstlenir?', a: 'Bütüncül eğitimin destekleyicisi',
      h: 'Okulun dışına taşan öğrenme.' },
    { id: 't7-hbo', e: '♾️', t: 'Hayat boyu öğrenme', p: 55,
      s: ['Model, öğrenmenin okulla bitmediğini vurgular.',
          '**Hayat boyu öğrenme**, kişinin bilgiyi içsel bir istekle aramasıdır.',
          'Amaç, sınıfın dışına uzanan bir öğrenme sevgisi kazandırmaktır.'],
      q: 'Hayat boyu öğrenme ortak metinde genel olarak nasıl tanımlanır?', a: 'Kişinin bilgiyi içsel bir motivasyonla arayışı',
      h: 'İçten gelen merak, ömür boyu sürer.' },
    { id: 't7-yansitma', e: '🪞', t: 'Öğretmen yansıtmaları', p: 56,
      s: ['Yansıtmanın amacı öğretmenin ve öğretimin **gelişimini desteklemektir**.',
          'Öğretmen hem kendisinin hem programın güçlü ve zayıf yönlerini değerlendirir.',
          'Yöneticiden, veliden ve akademisyenden geri bildirim alabilir.',
          'Veri kaynakları: öz değerlendirme formu, günlük, **zümre raporları**, mikro öğretim.'],
      q: 'Öğretmen yansıtmalarının temel amacı nedir?', a: 'Öğretmen ve öğretimin gelişimini desteklemek',
      h: 'Yansıtma = aynaya bakmak.' },
    { id: 't7-yapi', e: '🏗️', t: 'İki program yapısı', p: 56,
      s: ['Modelde iki tür program yapısı vardır.',
          '**Süreç detaylı** yapı tüm süreci adım adım tanımlar.',
          'Tutarlılığın ve uygulama birliğinin önemli olduğu derslerde kullanılır.',
          '**Esnek tasarıma dayalı** yapı ise temel unsurları belirler.',
          'Öğretmene öğrenme yaşantılarını kendisi kurgulama alanı tanır.'],
      q: 'Tutarlılığın ve uygulama birliğinin kritik olduğu dersler için hangi program yapısı kullanılır?', a: 'Süreç detaylı öğretim programı yapısı',
      h: 'Detaylı = birlik gerekir. Esnek = öğretmen tasarlar.' },
  ],
};

export const rows = `
7|50|Farklılaştırma boyutları|Farklılaştırılmış öğretimde özelleştirilen üç boyut hangi seçenekte doğru verilmiştir?|İçerik, süreç, ürün|Amaç, yöntem, sınav|Öğretmen, öğrenci, veli|Ders, kitap, ödev|Farklılaştırma yaklaşımıyla içerik, süreç ve ürün boyutları özelleştirilir.
7|50|Özelleştirme ölçütü|Farklılaştırmada yapılan özelleştirme öğrencilerin hangi özelliklerine uygun olmalıdır?|Hazırbulunuşluk, ilgi alanları, öğrenme profilleri|Yaş, cinsiyet, sınıf düzeyi|Not ortalaması, devamsızlık, disiplin|Ailenin geliri, okul türü, şube|Metne göre özelleştirme hazırbulunuşluk seviyeleri, ilgi alanları ve öğrenme profillerine göre yapılır.
7|50|Altı ilke|Aşağıdakilerden hangisi farklılaştırılmış öğretim ilkelerinden biri değildir?|Tüm sınıfın aynı hızda ilerlemesi|Esneklik|Değişime açıklık|Bireysel farklılıklara saygı|İlkelerden biri her öğrencinin kendi hızında ilerlemesidir.
7|50|Esneklik|Ortak metne göre farklılaştırmanın en önemli özelliği hangisidir?|Esneklik|Bireysel farklılıklara saygı|Değişime açıklık|Sürekli değerlendirme|Metin, esnekliği farklılaştırmanın en önemli özelliği olarak tanımlar.
7|51|Zenginleştirme|"Birden fazla çözüm yolu sunan problemlere odaklanılmalı" ifadesi hangi yaklaşımın süreç boyutuna aittir?|Zenginleştirme|Destekleme|Köprü kurma|Ön değerlendirme|Açık uçluluk, zenginleştirmenin süreç boyutundaki alt bölümlerden biridir.
7|51|Zenginleştirme ürün|"Projeler gerçek hedef kitlelere sunulmalı" ifadesi zenginleştirmenin hangi boyutuyla ilgilidir?|Ürün|İçerik|Süreç|Öğrenme ortamı|Gerçek alıcı kitle, zenginleştirmenin ürün boyutunda yer alır.
7|53|Destekleme|Destekleme yaklaşımının temel amacı nedir?|Öğrencilerin performans yönünden akranlarına yetişebilmesini desteklemek|Üstün yetenekli öğrencileri hızlandırmak|Sınav başarısını artırmak|Öğretmenin iş yükünü azaltmak|Metne göre destekleme yaklaşımında amaç, öğrencilerin performans yönünden sınıftaki akranlarına yetişebilmelerinin desteklenmesidir.
7|53|Okul temelli planlama|Okul temelli planlama kapsamında yapılacak çalışmalar kim tarafından kararlaştırılır?|Zümre öğretmenler kurulu|Okul müdürü|İl millî eğitim müdürlüğü|Okul aile birliği|Okul temelli planlama, zümre öğretmenler kurulu tarafından kararlaştırılan çalışmalara ayrılan süredir.
7|53|Okul temelli planlama|Okul temelli planlama ile öğretmenlere ne sağlanması amaçlanmıştır?|Öğretim programını uyarlama imkânı tanınarak esneklik|Ek ders ücreti|Merkezî sınavlara hazırlık süresi|Ders kitabı seçme yetkisi|Bu kapsamda öğretmenlere programı uyarlama imkânı tanınarak esneklik sağlanması amaçlanmıştır.
7|53|OTP ve 1739|Okul temelli planlama çalışmalarında aşağıdakilerden hangisinin dikkate alınması gerektiği ortak metinde özellikle belirtilmiştir?|1739 sayılı Kanun’daki genel amaçlar ve temel ilkeler|657 sayılı Kanun’daki disiplin hükümleri|5018 sayılı Kanun’daki bütçe ilkeleri|4688 sayılı Kanun’daki toplu sözleşme hükümleri|Metne göre OTP çalışmalarında 1739 sayılı Kanun’daki genel amaçlar ve temel ilkeler dikkate alınmalıdır.
7|53|OTP süresi|Okul temelli planlama için belirlenen süre nerede yer alır?|Öğretim programlarının süre tablolarında|Okul yönetmeliğinde|Öğretmenin günlük planında|Valilik genelgesinde|Süre tüm öğretim programlarının ünite/tema/öğrenme alanları için ayrılan süre tablolarında belirtilir ve yıllık planlarda ifade edilir.
7|54|Program dışı etkinlikler|Ortak metne göre program dışı etkinlikler nasıl görülmektedir?|Bütüncül eğitimin destekleyicisi|Zorunlu ders etkinliği|Not verilen etkinlik|Yalnızca ortaokula özgü etkinlik|Program dışı etkinlikler bütüncül eğitimin destekleyicisi olarak görülür.
7|55|Hayat boyu öğrenme|Hayat boyu öğrenme ortak metinde genel olarak nasıl tanımlanmaktadır?|Kişinin bilgiyi içsel bir motivasyonla arayışı|Yetişkinlere yönelik kurs sistemi|Mesleki eğitimin bir türü|Uzaktan eğitim platformu|Hayat boyu öğrenme genel olarak kişinin bilgiyi içsel bir motivasyonla arayışı olarak tanımlanır.
7|56|Öğretmen yansıtmaları|Öğretmen yansıtmalarının temel amacı nedir?|Öğretmen ve öğretimin gelişimini desteklemek|Öğretmenleri disiplin yönünden denetlemek|Performans puanı vermek|Ders saatlerini belirlemek|Yansıtmanın temel amacı öğretmen ve öğretimin gelişimini desteklemektir.
7|56|Yansıtma kaynakları|Aşağıdakilerden hangisi öğretmen yansıtmaları için veri kaynağı olarak sayılmamıştır?|Merkezî sınav sıralamaları|Zümre öğretmenler kurulu raporları|Anekdot kayıtları|Mikro öğretim değerlendirmeleri|Metinde sayılan kaynaklar arasında görüşme ve öz değerlendirme formları, anekdot kayıtları, günlükler, kurul raporları, gelişim dosyaları ve mikro öğretim değerlendirmeleri vardır.
7|56|Süreç detaylı|Tutarlılığın ve uygulama birliğinin kritik olduğu dersler için hangi öğretim programı yapısı kullanılır?|Süreç detaylı öğretim programı yapısı|Esnek tasarıma dayalı yapı|Çerçeve program yapısı|Modüler program yapısı|Metne göre tutarlılığın ve uygulama birliğinin kritik olduğu dersler için süreç detaylı yapı kullanılır.
7|56|Esnek tasarım|Öğretmenlere öğrenme yaşantılarını kurgulama ve ölçme uygulamalarını planlama konusunda geniş hareket alanı tanıyan program yapısı hangisidir?|Esnek tasarıma dayalı öğretim programı yapısı|Süreç detaylı öğretim programı yapısı|Merkezî program yapısı|Spiral program yapısı|Esnek tasarıma dayalı yapı temel unsurları belirler ve öğretmene geniş hareket alanı tanır.
`;
