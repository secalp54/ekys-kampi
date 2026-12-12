// Ünite 15 · Toplumsal alanda inkılaplar, ekonomi ve sağlık.
// Kapsam: öğretim programı kazanım 3.5, 3.6 ve 3.7 (program PDF s. 24–25).

export const unit = {
  n: 15,
  title: 'Toplum, ekonomi ve sağlık',
  short: 'Şapka, soyadı, İzmir İktisat',
  color: '#B8860B',
  e: '🎩',
  cards: [
    { id: 'i15-sapka', e: '🎩', t: 'Kılık ve kıyafet', p: 24,
      s: ['**25 Kasım 1925**’te **Şapka Kanunu** kabul edildi.',
          'Mustafa Kemal şapkayı ilk kez Kastamonu’da tanıttı.',
          '1934’te din adamlarının dinî kıyafeti yalnızca ibadet yerinde giymesi kuralı geldi.',
          'Amaç kıyafette çağdaş bir görünüm sağlamaktı.'],
      q: 'Şapka Kanunu hangi tarihte kabul edildi?', a: '25 Kasım 1925',
      h: 'Kastamonu’da tanıtım, Kasım 1925’te kanun.' },
    { id: 'i15-tekke', e: '🚪', t: 'Tekke ve zaviyeler', p: 24,
      s: ['**30 Kasım 1925**’te tekke, zaviye ve türbeler kapatıldı.',
          'Tekke ve zaviye tarikatların toplandığı yerlerdi.',
          'Tarikatlar ve bunlara bağlı **unvanlar** da kaldırıldı.',
          'Bu adım **laiklik** ilkesiyle ilgilidir.'],
      q: 'Tekke ve zaviyelerin kapatılması hangi ilkeyle ilgilidir?', a: 'Laiklik',
      h: 'Kasım 1925 iki kez: 25 şapka, 30 tekke.' },
    { id: 'i15-takvim', e: '🗓️', t: 'Takvim, saat ve ölçüler', p: 24,
      s: ['**1925** sonunda **uluslararası takvim** ve saat kabul edildi. 1926’da yürürlüğe girdi.',
          '1931’de metre, kilogram ve litre gibi **uluslararası ölçüler** kabul edildi.',
          '1935’te hafta tatili cumadan **pazara** alındı.',
          'Amaç Batı ile ticaret ve iletişimde karışıklığı önlemekti.'],
      q: 'Metre, kilogram ve litre gibi ölçüler hangi yıl kabul edildi?', a: '1931',
      h: 'Takvim 1925-26, ölçü 1931, pazar tatili 1935.' },
    { id: 'i15-soyadi', e: '🏷️', t: 'Soyadı Kanunu', p: 24,
      s: ['**21 Haziran 1934**’te **Soyadı Kanunu** kabul edildi.',
          'Herkes bir soyadı aldı. Aile ve kimlik karışıklığı sona erdi.',
          'Mustafa Kemal’e **Atatürk** soyadı TBMM tarafından verildi.',
          'Aynı yıl ağa, paşa, bey gibi **lakap ve unvanlar** kaldırıldı.'],
      q: 'Atatürk soyadı kim tarafından verildi?', a: 'TBMM tarafından',
      h: '1934: soyadı, Atatürk, unvanlar kalktı, kadına milletvekilliği.' },
    { id: 'i15-izmir', e: '💼', t: 'İzmir İktisat Kongresi', p: 24,
      s: ['**İzmir İktisat Kongresi** 17 Şubat 1923’te toplandı.',
          'Lozan görüşmelerine ara verildiği bir dönemdi.',
          'Çiftçi, tüccar, sanayici ve işçi temsilcileri katıldı.',
          'Kongrede **Misak-ı İktisadi**, yani ekonomik ant, kabul edildi.',
          'Millî ekonomi, yerli malı ve **tasarruf** vurgulandı.'],
      q: 'İzmir İktisat Kongresi’nde kabul edilen belgenin adı nedir?', a: 'Misak-ı İktisadi',
      h: 'Misak-ı Millî siyasi ant, Misak-ı İktisadi ekonomik ant.' },
    { id: 'i15-tarim', e: '🌾', t: 'Tarım, sanayi ve denizcilik', p: 25,
      s: ['**1925**’te köylüyü ezen **aşar vergisi** kaldırıldı.',
          '**1926**’da Kabotaj Kanunu çıktı. Türk karasularında taşımacılık Türk gemilerine verildi.',
          '1927’de **Teşvik-i Sanayi Kanunu** ile özel sanayi desteklendi.',
          '1924’te İş Bankası, 1930’da Merkez Bankası kuruldu.'],
      q: 'Türk karasularında taşımacılığı Türk gemilerine veren kanun hangisidir?', a: 'Kabotaj Kanunu (1926)',
      h: '1 Temmuz Denizcilik ve Kabotaj Bayramı.' },
    { id: 'i15-bunalim', e: '📉', t: '1929 Bunalımı ve planlı dönem', p: 25,
      s: ['**1929 Dünya Ekonomik Bunalımı** Türkiye’yi de etkiledi.',
          'Özel girişim yetersiz kaldı. Devlet ekonomide öne çıktı.',
          '**Birinci Beş Yıllık Sanayi Planı** 1934’te uygulanmaya başladı.',
          'Sümerbank ve Etibank kuruldu. Bu dönem **devletçilik** ilkesinin uygulamasıdır.'],
      q: '1929 Bunalımı’ndan sonra ekonomide hangi ilke ağırlık kazandı?', a: 'Devletçilik',
      h: 'Bunalım, devletçilik, beş yıllık plan.' },
    { id: 'i15-saglik', e: '🩺', t: 'Sağlık çalışmaları', p: 25,
      s: ['Sağlık Bakanlığı, o zamanki adıyla **Sıhhiye Vekâleti**, 1920’de TBMM ile birlikte kuruldu.',
          'Sıtma, verem ve trahom gibi salgın hastalıklarla mücadele edildi.',
          '1930’da **Umumi Hıfzıssıhha Kanunu**, yani Genel Sağlık Kanunu çıktı.',
          'Uzun süre sağlık bakanlığı yapan **Dr. Refik Saydam** bu çalışmalarda öne çıktı.'],
      q: 'Halk sağlığını düzenleyen Umumi Hıfzıssıhha Kanunu hangi yıl çıktı?', a: '1930',
      h: 'Hıfzıssıhha = sağlığı koruma.' },
  ],
};

export const rows = `
15|24|Şapka|Şapka Kanunu hangi tarihte kabul edilmiştir?|25 Kasım 1925|30 Kasım 1925|1 Kasım 1928|21 Haziran 1934|Şapka Kanunu 25 Kasım 1925’te kabul edildi.
15|24|Tekke|Tekke, zaviye ve türbelerin kapatılması en çok hangi ilkeyle ilgilidir?|Laiklik|Devletçilik|Halkçılık|Cumhuriyetçilik|Din ile devlet işlerinin ve toplumsal hayatın ayrılmasına hizmet ettiği için laiklikle ilgilidir.
15|24|Ölçüler|Metre, kilogram ve litre gibi uluslararası ölçü birimleri hangi yıl kabul edilmiştir?|1931|1925|1926|1934|Uluslararası ölçüler 1931’de kabul edildi.
15|24|Hafta tatili|Hafta tatili hangi yıl cumadan pazara alınmıştır?|1935|1926|1931|1925|Hafta tatili 1935’te pazar günü oldu.
15|24|Soyadı|Soyadı Kanunu hangi yıl kabul edilmiştir?|1934|1926|1928|1931|Soyadı Kanunu 21 Haziran 1934’te kabul edildi.
15|24|Unvanlar|Ağa, paşa, bey gibi lakap ve unvanların kaldırılması en çok hangi amaca hizmet eder?|Toplumda eşitliğin sağlanması|Ekonominin canlandırılması|Hukuk birliğinin sağlanması|Dış politikada barış|Unvanların kaldırılması ayrıcalıkları ortadan kaldırarak eşitliği sağladı.
15|24|İzmir İktisat|İzmir İktisat Kongresi’nde kabul edilen ilkeler hangi adla anılır?|Misak-ı İktisadi|Misak-ı Millî|Teşvik-i Sanayi|Tekâlif-i Milliye|Kongrede Misak-ı İktisadi kabul edildi.
15|24|İzmir İktisat tarihi|İzmir İktisat Kongresi ne zaman toplanmıştır?|Lozan görüşmelerine ara verildiği dönemde, 1923’te|Cumhuriyetin ilanından sonra, 1924’te|Sakarya Savaşı’ndan önce, 1921’de|1929 Bunalımı’ndan sonra, 1930’da|Kongre 17 Şubat 1923’te, Lozan görüşmelerine ara verildiği sırada toplandı.
15|25|Aşar|Köylünün üzerindeki ağır yükü kaldırmak için 1925’te kaldırılan vergi hangisidir?|Aşar|Cizye|Tekâlif-i Milliye|Varlık Vergisi|Aşar vergisi 1925’te kaldırıldı.
15|25|Kabotaj|Türk karasularında yük ve yolcu taşıma hakkını Türk gemilerine veren kanun hangisidir?|Kabotaj Kanunu|Teşvik-i Sanayi Kanunu|Tevhid-i Tedrisat Kanunu|Takrir-i Sükûn Kanunu|1926’da çıkan Kabotaj Kanunu bu hakkı Türk gemilerine verdi.
15|25|Teşvik-i Sanayi|1927’de özel sanayiyi desteklemek için çıkarılan kanun hangisidir?|Teşvik-i Sanayi Kanunu|Kabotaj Kanunu|Umumi Hıfzıssıhha Kanunu|Soyadı Kanunu|Teşvik-i Sanayi Kanunu özel girişimi destekledi.
15|25|Merkez Bankası|Türkiye Cumhuriyet Merkez Bankası hangi yıl kurulmuştur?|1930|1924|1927|1933|Merkez Bankası 1930’da kuruldu. İş Bankası ise 1924’te kurulmuştu.
15|25|Beş Yıllık Plan|Birinci Beş Yıllık Sanayi Planı’nın uygulanmasına hangi gelişmenin etkisi vardır?|1929 Dünya Ekonomik Bunalımı|Lozan Antlaşması|Saltanatın kaldırılması|Montrö Sözleşmesi|Bunalımdan sonra devletçilik ağırlık kazandı ve planlı sanayileşmeye geçildi.
15|25|Sağlık|Atatürk döneminde halk sağlığını düzenleyen temel kanun hangisidir?|Umumi Hıfzıssıhha Kanunu|Teşvik-i Sanayi Kanunu|Kabotaj Kanunu|Tevhid-i Tedrisat Kanunu|1930’da çıkan Umumi Hıfzıssıhha Kanunu halk sağlığını düzenledi.
`;
