// Ünite 12 · Atatürk ilkeleri ve Atatürkçü düşünce sistemi.
// Kapsam: öğretim programı kazanım 3.1 ve 3.8 (program PDF s. 24–25).

export const unit = {
  n: 12,
  title: 'Atatürk ilkeleri',
  short: 'Altı ok ve temel esaslar',
  color: '#C0392B',
  e: '🏹',
  cards: [
    { id: 'i12-alti', e: '🏹', t: 'Altı ilke', p: 24,
      s: ['Atatürk’ün **altı temel ilkesi** vardır.',
          'Cumhuriyetçilik, milliyetçilik, **halkçılık**.',
          'Laiklik, devletçilik, **inkılapçılık**.',
          'Bu altı ilkeye halk arasında **altı ok** denir.'],
      q: 'Atatürk’ün altı temel ilkesi nelerdir?', a: 'Cumhuriyetçilik, milliyetçilik, halkçılık, laiklik, devletçilik, inkılapçılık',
      h: 'C-M-H-L-D-İ: Cumhuriyet, Millet, Halk, Laik, Devlet, İnkılap.' },
    { id: 'i12-anayasa', e: '📜', t: 'İlkeler nereye yazıldı?', p: 24,
      s: ['Altı ilke önce Cumhuriyet Halk Fırkası’nın **1931** kurultayında programa girdi.',
          'Parti amblemindeki altı ok bu ilkeleri gösterir.',
          '**1937**’de ilkeler Anayasaya girdi.',
          'Böylece altı ilke devletin temel nitelikleri oldu.'],
      q: 'Atatürk ilkeleri hangi yıl Anayasaya girdi?', a: '1937',
      h: '1931 parti programı, 1937 Anayasa.' },
    { id: 'i12-cumhuriyet', e: '🗳️', t: 'Cumhuriyetçilik', p: 24,
      s: ['**Cumhuriyetçilik**, egemenliğin kayıtsız şartsız millete ait olmasıdır.',
          'Millet kendini seçtiği temsilcilerle yönetir.',
          'Bu ilkenin dayanağı **millî egemenliktir**.',
          'Cumhuriyetin ilanı bu ilkenin en açık uygulamasıdır.'],
      q: 'Egemenliğin kayıtsız şartsız millete ait olmasını esas alan ilke hangisidir?', a: 'Cumhuriyetçilik',
      h: 'Cumhuriyet = egemenlik milletin.' },
    { id: 'i12-milliyet', e: '🇹🇷', t: 'Milliyetçilik', p: 24,
      s: ['Atatürk milliyetçiliği **birleştirici** bir milliyetçiliktir.',
          'Irka değil, ortak dile, kültüre, tarihe ve **ülkü birliğine** dayanır.',
          'Başka milletlerin haklarına saygılıdır.',
          'Türk Tarih Kurumu ve Türk Dil Kurumu bu ilkeyle ilgilidir.'],
      q: 'Atatürk milliyetçiliği neye dayanır?', a: 'Dil, kültür, tarih ve ülkü birliğine; ırka değil',
      h: 'Ortak dil, ortak tarih, ortak ülkü.' },
    { id: 'i12-halkci', e: '👥', t: 'Halkçılık', p: 24,
      s: ['**Halkçılık**, devletin halkın yararı için çalışmasıdır.',
          'Hiçbir kişiye, aileye ya da sınıfa **ayrıcalık** tanınmaz.',
          'Herkes kanun önünde eşittir.',
          'Aşarın kaldırılması ve **unvanların** kaldırılması bu ilkeyle ilgilidir.'],
      q: 'Hiçbir kişiye, aileye ya da sınıfa ayrıcalık tanınmamasını öngören ilke hangisidir?', a: 'Halkçılık',
      h: 'Halkçılık = ayrıcalık yok, eşitlik var.',
      x: ['✅ Ağa, paşa gibi **unvanların kaldırılması** halkçılıktır.',
          '✅ Köylüyü ezen **aşar vergisinin kaldırılması** da halkçılıktır.'] },
    { id: 'i12-laik', e: '⚖️', t: 'Laiklik', p: 24,
      s: ['**Laiklik**, din ve devlet işlerinin birbirinden ayrılmasıdır.',
          'Devlet bütün inançlara eşit uzaklıkta durur.',
          'Din ve vicdan özgürlüğü güvence altındadır.',
          'Halifeliğin kaldırılması ve **Tevhid-i Tedrisat** bu ilkeyle ilgilidir.'],
      q: 'Din ve devlet işlerinin ayrılmasını öngören ilke hangisidir?', a: 'Laiklik',
      h: 'Laiklik = devlet işi ayrı, din işi ayrı.' },
    { id: 'i12-devletci', e: '🏭', t: 'Devletçilik', p: 24,
      s: ['**Devletçilik** ekonomiyle ilgili ilkedir.',
          'Özel girişimin yetersiz kaldığı alanlarda devlet yatırım yapar.',
          '**1929 Dünya Ekonomik Bunalımı**ndan sonra ağırlık kazandı.',
          'Sümerbank, Etibank ve **Beş Yıllık Sanayi Planı** bu ilkenin örnekleridir.'],
      q: 'Özel girişimin yetersiz kaldığı alanlarda devletin yatırım yapmasını öngören ilke hangisidir?', a: 'Devletçilik',
      h: 'Devletçilik = 1929 bunalımı sonrası devlet fabrikası.' },
    { id: 'i12-inkilapci', e: '🔄', t: 'İnkılapçılık', p: 24,
      s: ['**İnkılapçılık**, yapılan inkılapları korumak ve geliştirmektir.',
          'Toplumu çağdaş uygarlık düzeyine çıkarmayı amaçlar.',
          'Diğer ilkelerin hepsini korur. Bu yüzden **dinamik** bir ilkedir.',
          'Bazı kaynaklarda **devrimcilik** diye de geçer.'],
      q: 'Yapılan inkılapları korumayı ve geliştirmeyi amaçlayan ilke hangisidir?', a: 'İnkılapçılık',
      h: 'İnkılapçılık = inkılapların bekçisi.' },
    { id: 'i12-esas', e: '🧭', t: 'Atatürkçü düşüncenin temel esasları', p: 25,
      s: ['Öğretim programı bu esasları sayar.',
          'Millî tarih bilinci, vatan ve millet sevgisi, **millî dil**.',
          'Bağımsızlık ve özgürlük, egemenliğin millete ait olması.',
          'Millî kültürün geliştirilmesi, **çağdaş uygarlık** düzeyinin üzerine çıkmak.',
          'Millî birlik ve beraberlik, ülke bütünlüğü.'],
      q: '"Türk milletini çağdaş uygarlık düzeyinin üzerine çıkarma" neyin temel esaslarından biridir?', a: 'Atatürkçü düşünce sisteminin',
      h: 'Tarih, vatan, dil, bağımsızlık, egemenlik, kültür, çağdaşlık, birlik, bütünlük.' },
  ],
};

export const rows = `
12|24|Altı ilke|Aşağıdakilerden hangisi Atatürk’ün altı temel ilkesinden biri değildir?|Millî egemenlik|Halkçılık|Devletçilik|İnkılapçılık|Altı ilke: cumhuriyetçilik, milliyetçilik, halkçılık, laiklik, devletçilik, inkılapçılık. Millî egemenlik Atatürkçü düşüncenin temel esaslarındandır ama altı ilkeden biri değildir.
12|24|Anayasa|Atatürk ilkeleri hangi yıl Anayasaya girmiştir?|1937|1924|1928|1931|Altı ilke 1937’de Anayasaya girdi.
12|24|Parti programı|Altı ilke ilk kez hangi yıl Cumhuriyet Halk Fırkası programına girmiştir?|1931|1923|1927|1937|1931 kurultayında altı ilke parti programına girdi.
12|24|Cumhuriyetçilik|Egemenliğin kayıtsız şartsız millete ait olmasını esas alan ilke hangisidir?|Cumhuriyetçilik|Halkçılık|Laiklik|İnkılapçılık|Cumhuriyetçilik millî egemenliğe dayanır.
12|24|Halkçılık|Ağa, paşa, bey gibi lakap ve unvanların kaldırılması en çok hangi ilkeyle ilgilidir?|Halkçılık|Devletçilik|Laiklik|Milliyetçilik|Ayrıcalıkları kaldırıp eşitliği sağladığı için halkçılıkla ilgilidir.
12|24|Halkçılık|Aşar vergisinin kaldırılması en çok hangi ilkeyle ilgilidir?|Halkçılık|Laiklik|Cumhuriyetçilik|İnkılapçılık|Halkın, özellikle köylünün yararı gözetildiği için halkçılıkla ilgilidir.
12|24|Laiklik|Halifeliğin kaldırılması ve Tevhid-i Tedrisat Kanunu en çok hangi ilkeyle ilgilidir?|Laiklik|Devletçilik|Halkçılık|Milliyetçilik|Din ve devlet işlerinin ayrılmasına hizmet ettiği için laiklikle ilgilidir.
12|24|Devletçilik|1929 Dünya Ekonomik Bunalımı’ndan sonra ağırlık kazanan ilke hangisidir?|Devletçilik|Laiklik|Cumhuriyetçilik|Milliyetçilik|Bunalımdan sonra devlet ekonomide daha etkin rol üstlendi.
12|24|Devletçilik|Birinci Beş Yıllık Sanayi Planı en çok hangi ilkenin uygulamasıdır?|Devletçilik|Halkçılık|İnkılapçılık|Laiklik|Devletin planlı biçimde sanayiye yatırım yapması devletçiliktir.
12|24|Milliyetçilik|Türk Tarih Kurumu ve Türk Dil Kurumu’nun kurulması en çok hangi ilkeyle ilgilidir?|Milliyetçilik|Devletçilik|Halkçılık|Cumhuriyetçilik|Millî tarih ve millî dil bilincini güçlendirdikleri için milliyetçilikle ilgilidir.
12|24|İnkılapçılık|Diğer ilkeleri ve yapılan inkılapları koruyan, dinamik ilke hangisidir?|İnkılapçılık|Cumhuriyetçilik|Devletçilik|Laiklik|İnkılapçılık inkılapları korumayı ve geliştirmeyi amaçlar.
12|25|Temel esaslar|Aşağıdakilerden hangisi öğretim programında Atatürkçü düşünce sisteminin temel esasları arasında sayılmaz?|Sınıf çatışması|Millî tarih bilinci|Millî birlik ve beraberlik|Bağımsızlık ve özgürlük|Atatürkçü düşünce sınıf çatışmasını değil, millî birlik ve beraberliği esas alır.
`;
