// Ünite 1 · Mustafa Kemal’in yetişmesi ve 20. yüzyıl başında Osmanlı Devleti.
// Kapsam: MEB T.C. İnkılap Tarihi ve Atatürkçülük öğretim programı, kazanım 1.1 ve 1.2 (program PDF s. 21).

export const unit = {
  n: 1,
  title: 'Mustafa Kemal ve 20. yüzyıl başı',
  short: 'Selanik’ten Sofya’ya',
  color: '#B22234',
  e: '🧒',
  cards: [
    { id: 'i1-cocukluk', e: '🏠', t: 'Selanik’te çocukluk', p: 21,
      s: ['Mustafa Kemal **1881**’de Selanik’te doğdu.',
          'Babası Ali Rıza Efendi, annesi **Zübeyde Hanım**dır.',
          'Önce mahalle mektebine, sonra **Şemsi Efendi Okulu**na gitti.',
          'Şemsi Efendi Okulu yeni usulle eğitim veren bir okuldu.'],
      q: 'Mustafa Kemal hangi yıl ve nerede doğdu?', a: '1881, Selanik',
      h: '1881 Selanik. Şemsi Efendi = yeni usul okul.' },
    { id: 'i1-okullar', e: '🎓', t: 'Askerî okullar', p: 21,
      s: ['**Selanik Askerî Rüştiyesi**nde matematik öğretmeni ona "Kemal" adını verdi.',
          'Sonra **Manastır Askerî İdadisi**ne gitti.',
          'Manastır’da tarih ve edebiyata ilgisi arttı. Namık Kemal’i okudu.',
          'İstanbul’da Harbiye’yi bitirdi. **1905**’te Harp Akademisi’nden kurmay yüzbaşı olarak çıktı.'],
      q: 'Mustafa Kemal’e "Kemal" adını hangi okulda kim verdi?', a: 'Selanik Askerî Rüştiyesinde matematik öğretmeni',
      h: 'Okul sırası: Rüştiye, İdadi, Harbiye, Harp Akademisi.',
      x: ['✅ Rüştiye **Selanik**’te, idadi **Manastır**’da.',
          '❌ Mustafa Kemal idadiyi Selanik’te okumadı.'] },
    { id: 'i1-sam', e: '🌍', t: 'Şam ve Sofya', p: 21,
      s: ['İlk görev yeri **Şam**’dı. Burada Vatan ve Hürriyet Cemiyeti’ni kurdu.',
          'Sonra Selanik’te İttihat ve Terakki ile ilişki kurdu.',
          '**1913**’te Sofya’ya askerî ataşe olarak atandı.',
          'Sofya’da Batı’nın sanat ve toplum hayatını yakından gördü.'],
      q: 'Mustafa Kemal Vatan ve Hürriyet Cemiyeti’ni nerede kurdu?', a: 'Şam’da',
      h: 'Şam = ilk görev ve cemiyet. Sofya = ataşelik.' },
    { id: 'i1-mesrutiyet', e: '📜', t: 'II. Meşrutiyet', p: 21,
      s: ['**İttihat ve Terakki Cemiyeti** padişahı anayasaya dönmeye zorladı.',
          'II. Meşrutiyet **23 Temmuz 1908**’de ilan edildi.',
          'Meclis yeniden açıldı. Basın ve siyasi hayat canlandı.',
          '1909’da **31 Mart Vakası** çıktı. Hareket Ordusu isyanı bastırdı.',
          'Bu olaydan sonra II. Abdülhamit tahttan indirildi.'],
      q: 'II. Meşrutiyet hangi tarihte ilan edildi?', a: '23 Temmuz 1908',
      h: '1908 Meşrutiyet, 1909 31 Mart.' },
    { id: 'i1-trablus', e: '🏜️', t: 'Trablusgarp Savaşı', p: 21,
      s: ['**1911**’de İtalya Trablusgarp’a, yani bugünkü Libya’ya saldırdı.',
          'Osmanlı karadan asker gönderemedi. Gönüllü subaylar gitti.',
          'Mustafa Kemal **Tobruk** ve Derne’de savaştı.',
          'Savaş **Uşi Antlaşması**yla bitti. Trablusgarp kaybedildi.',
          'Onikiada geçici olarak İtalya’ya bırakıldı.'],
      q: 'Trablusgarp Savaşı hangi antlaşmayla sona erdi?', a: 'Uşi Antlaşması (1912)',
      h: 'Trablusgarp = İtalya = Uşi. Mustafa Kemal Tobruk’ta.' },
    { id: 'i1-balkan1', e: '⚔️', t: 'I. Balkan Savaşı', p: 21,
      s: ['**1912**’de Balkan devletleri birleşip Osmanlı’ya saldırdı.',
          'Osmanlı ağır yenildi. Edirne de düştü.',
          'Savaş **Londra Antlaşması** ile bitti.',
          'Sınır **Midye-Enez** çizgisine çekildi.'],
      q: 'I. Balkan Savaşı sonunda Osmanlı’nın batı sınırı hangi çizgi oldu?', a: 'Midye-Enez çizgisi',
      h: 'Londra Antlaşması = Midye-Enez.' },
    { id: 'i1-balkan2', e: '🏰', t: 'II. Balkan Savaşı', p: 21,
      s: ['Balkan devletleri topraklar için **kendi aralarında** savaştı.',
          'Osmanlı bu fırsatla **Edirne**’yi geri aldı.',
          'Bulgaristan ile **İstanbul Antlaşması** imzalandı.',
          'Yunanistan ile Atina Antlaşması imzalandı.',
          'Balkanlardan Anadolu’ya büyük bir göç dalgası geldi.'],
      q: 'II. Balkan Savaşı’nda Osmanlı hangi şehri geri aldı?', a: 'Edirne',
      h: 'I. Balkan’da kaybedildi, II. Balkan’da geri alındı: Edirne.' },
  ],
};

export const rows = `
1|21|Doğum|Mustafa Kemal hangi şehirde doğmuştur?|Selanik|Manastır|İstanbul|Sofya|Mustafa Kemal 1881’de Selanik’te doğdu.
1|21|Şemsi Efendi|Mustafa Kemal’in mahalle mektebinden sonra gittiği, yeni usulle eğitim veren okul hangisidir?|Şemsi Efendi Okulu|Selanik Askerî Rüştiyesi|Mülkiye Mektebi|Manastır Askerî İdadisi|Şemsi Efendi Okulu yeni usulle eğitim veren bir ilkokuldu.
1|21|Kemal adı|Mustafa Kemal’e "Kemal" adı hangi okulda verilmiştir?|Selanik Askerî Rüştiyesi|Manastır Askerî İdadisi|Harbiye|Harp Akademisi|Bu adı Selanik Askerî Rüştiyesindeki matematik öğretmeni verdi.
1|21|Manastır|Mustafa Kemal’in Namık Kemal’in eserlerini okuyarak edebiyata ve tarihe ilgi duyduğu okul hangisidir?|Manastır Askerî İdadisi|Selanik Askerî Rüştiyesi|Şemsi Efendi Okulu|Harp Akademisi|Manastır Askerî İdadisi döneminde tarih ve edebiyata ilgisi arttı.
1|21|Kurmay|Mustafa Kemal Harp Akademisinden hangi yıl kurmay yüzbaşı olarak mezun oldu?|1905|1899|1908|1911|Mustafa Kemal 1905’te kurmay yüzbaşı olarak mezun oldu.
1|21|Şam|Mustafa Kemal’in Vatan ve Hürriyet Cemiyeti’ni kurduğu şehir hangisidir?|Şam|Selanik|Sofya|Trablusgarp|İlk görev yeri olan Şam’da bu cemiyeti kurdu.
1|21|Sofya|Mustafa Kemal 1913’te hangi şehre askerî ataşe olarak atanmıştır?|Sofya|Berlin|Atina|Bükreş|1913’te Sofya askerî ataşesi oldu.
1|21|Meşrutiyet|II. Meşrutiyet’in ilan edilmesinde etkili olan cemiyet hangisidir?|İttihat ve Terakki Cemiyeti|Vatan ve Hürriyet Cemiyeti|Teceddüt Fırkası|Hürriyet ve İtilaf Fırkası|İttihat ve Terakki Cemiyeti 1908’de II. Meşrutiyet’in ilanını sağladı.
1|21|31 Mart|31 Mart Vakası’nı bastıran ordu hangisidir?|Hareket Ordusu|Kuva-yı Milliye|Kuva-yı İnzibatiye|Yıldırım Orduları|31 Mart Vakası’nı Selanik’ten gelen Hareket Ordusu bastırdı.
1|21|Uşi|Trablusgarp Savaşı’nı sona erdiren antlaşma hangisidir?|Uşi Antlaşması|Londra Antlaşması|Bükreş Antlaşması|Atina Antlaşması|1912 Uşi Antlaşması ile Trablusgarp İtalya’ya bırakıldı.
1|21|Tobruk|Mustafa Kemal Trablusgarp Savaşı’nda hangi bölgede savaşmıştır?|Tobruk ve Derne|Çanakkale|Edirne|Sofya|Mustafa Kemal Tobruk ve Derne’de görev yaptı.
1|21|Midye-Enez|I. Balkan Savaşı’nı sona erdiren Londra Antlaşması ile Osmanlı’nın batı sınırı hangi çizgi olmuştur?|Midye-Enez|Edirne-Kırklareli|Meriç Nehri|Çatalca-Silivri|Londra Antlaşması ile sınır Midye-Enez çizgisine çekildi.
1|21|Edirne|II. Balkan Savaşı sırasında Osmanlı Devleti hangi şehri geri almıştır?|Edirne|Selanik|Manastır|Üsküp|Balkan devletleri birbirleriyle savaşırken Osmanlı Edirne’yi geri aldı.
1|21|İstanbul Antlaşması|II. Balkan Savaşı’ndan sonra Osmanlı Devleti ile Bulgaristan arasında imzalanan antlaşma hangisidir?|İstanbul Antlaşması|Atina Antlaşması|Uşi Antlaşması|Bükreş Antlaşması|Bulgaristan ile 1913’te İstanbul Antlaşması imzalandı.
`;
