// EKYS: medya sitesindeki ATİ101 ünite 7 kopyasıdır (ünite no 5 yapıldı). 'p' ATİ101 PDF sayfasıdır; EKYS'de kaynak düğmesi MEB programını açar.
// Ünite 7 · Samsun’dan Sivas’a: Havza, Amasya, Erzurum ve Sivas. Kaynak: inkilap-tarihi/pdf/ati101_unite7.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'Samsun’dan Sivas’a: Genelgeler ve Kongreler',
  short: 'Samsun-Sivas',
  color: '#A0522D',
  e: '🚢',
  cards: [
    {
      "id": "ek-birlik",
      "source": "https://img.eba.gov.tr/288/2ba/c51/7f4/aaf/2f4/23c/bd6/9c3/477/081/cb1/6c8/cae/004/2882bac517f4aaf2f423cbd69c3477081cb16c8cae004.pdf?name=GENELGE+VE+KONGRELER+TABLO+HAL%C4%B0NDE.pdf#page=4",
      "e": "🔎",
      "t": "Yerel direnişten ortak örgüte",
      "p": 4,
      "s": [
        "İşgaller karşısında farklı bölgelerde millî cemiyetler kuruldu.",
        "Cemiyet, ortak amaçla kurulan dernektir.",
        "Sivas Kongresi bu cemiyetleri birleştirdi.",
        "Ortak ad Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti oldu."
      ],
      "q": "Birleşmenin örgütlenmeye etkisi neydi?",
      "a": "Bölgesel direnişler ortak bir çatı kazandı.",
      "h": "Önce yerel dernekler, sonra ortak örgüt.",
      "x": [
        "✅ Sivas’ta millî cemiyetler **birleşti**.",
        "❌ Sivas’ta millî cemiyetler **dağıtıldı**."
      ],
      "practice": "Bir tarihçi yerel direnişin ülke çapında örgütlenmesine kanıt arıyor. Hangi gelişme doğrudan kanıt olur?"
    },
    { id: '7-nutuk', e: '📖', t: 'Nutuk’un ilk cümlesi', p: 2,
      s: ['Mustafa Kemal Samsun’a çıktığı günü **doğum günü** olarak kabul etti.',
          'Bu gün aynı zamanda **Nutuk**’un ilk cümlesidir.',
          'İlk cümle şudur: **1919 senesi Mayısının 19’uncu günü Samsun’a çıktım.**',
          'Nutuk sonra ülkenin durumunu anlatır. Ağır bir **mütareke** imzalanmıştı. Ülkeyi savaşa sokanlar **kaçmıştı**.',
          'Padişah sadece tahtını düşünüyordu. Damat Ferit hükümeti **güçsüzdü**. Ordunun silahları alınıyor, ülke **işgal** ediliyordu.'],
      q: 'Nutuk hangi cümleyle başlar?', a: '“1919 senesi Mayısının 19’uncu günü Samsun’a çıktım.”',
      h: '19 Mayıs = Nutuk’un ilk satırı = Atatürk’ün kabul ettiği doğum günü.' },
    { id: '7-samsun', e: '⚓', t: 'Samsun’un durumu', p: 3,
      s: ['Samsun resmen işgal edilmemişti. Ama şehirdeki **İngiliz askerleri** halkı rahatsız ediyordu.',
          'Güvenlik çok kötüydü. Şehrin güvenliği **hükümet binasının 25 metre ötesinde** bitiyordu.',
          '**Pontus çeteleri** köylerde katliam yapıyordu. Türkler çok **korkmuş ve endişeliydi**.',
          'Samsun Mutasarrıfı **Ethem Bey** hiçbir şeye imza atmıyordu. Mustafa Kemal onun yerine **Refet Bey**’i vekil yaptı.',
          'Bazı subaylar dağa çıktı. Buna **Teğmen Hamdi Olayı** denir.'],
      q: 'Mustafa Kemal Samsun’da mutasarrıf vekilliğine kimi getirdi?', a: 'Refet Bey',
      h: 'Samsun: güvenlik 25 metre, Pontus çeteleri, Ethem Bey imza atmıyor, Refet Bey vekil.' },
    { id: '7-telgraf', e: '📡', t: 'Samsun’dan ilk telgraflar', p: 4,
      s: ['**20 Mayıs**’ta sadarete telgraf çekti: Millet ve ordu **İzmir’in işgalini** kabul etmeyecek.',
          '21 Mayıs’ta **Kazım Karabekir**’e telgraf çekti. Onunla **buluşmak** istediğini yazdı.',
          '**22 Mayıs**’ta Genelkurmay’a rapor gönderdi. Bize önem vermiyorlar, bir **oldubitti** ile karşılaşabiliriz dedi.',
          '**23 Mayıs**’ta **Ali Fuat Paşa**’ya telgraf çekti. Birlikte çalışmak istedi ve İzmir hakkında bilgi istedi.'],
      x: ['20 Mayıs: **Sadaret**. İzmir’in işgalini tanımayız.',
          '21 Mayıs: **Kazım Karabekir**. Buluşalım.',
          '22 Mayıs: **Genelkurmay**. Oldubitti tehlikesi var.',
          '23 Mayıs: **Ali Fuat**. Birlikte çalışalım.'],
      q: 'Mustafa Kemal 21 Mayıs’ta kime telgraf çekip buluşmak istedi?', a: 'Kazım Karabekir Paşa',
      h: 'Günler sırayla: Sadaret, Karabekir, Genelkurmay, Ali Fuat.' },
    { id: '7-havza', e: '🏨', t: 'Havza’ya geçiş', p: 5,
      s: ['**Samsun-Merzifon** yolunu İngilizler kontrol ediyordu. Denizde de düşman gemileri dolaşıyordu.',
          'Mustafa Kemal bu yüzden karargâhını **Havza**’ya taşıdı.',
          '**25 Mayıs**’ta Havza’ya geldi ve **Mesudiye Oteli**’ne yerleşti.',
          'Halkla **Müdafaa-i Hukuk** cemiyeti aracılığıyla ilişki kurdu.'],
      q: 'Mustafa Kemal Havza’da nereye yerleşti?', a: 'Mesudiye Oteli',
      h: 'Samsun’da Mantika Palas, Havza’da Mesudiye Oteli.' },
    { id: '7-havzagenelge', e: '📢', t: 'Havza Genelgesi (28 Mayıs 1919)', p: 5,
      s: ['**Havza Genelgesi** **28 Mayıs 1919**’da yayımlandı. Valilere ve komutanlara gönderildi.',
          'Genelgede şöyle dendi: İzmir’in, sonra Manisa ve Aydın’ın işgali milleti derinden üzdü.',
          'Her yerde **mitingler** yapılmalı ve hükümete **telgraflar** çekilmeli.',
          'Ama mitinglerde **terbiye ve ağırbaşlılık** korunmalı.'],
      x: ['✅ Mitingde **sakin ve ağırbaşlı** protesto. Havza’nın istediği budur.',
          '❌ Mitingde **taşkınlık ve saldırı**. Havza bunu istemez.'],
      q: 'Havza Genelgesi’nde halktan ne istendi?', a: 'Her yerde mitingler yapılması ve telgraflar çekilmesi, ama adap ve vakarın korunması',
      h: 'Havza = miting + telgraf + sakinlik.' },
    { id: '7-havzamiting', e: '🕌', t: 'Havza mitingi ve geri çağrılma', p: 5,
      s: ['**30 Mayıs** Cuma günü İzmir şehitleri için **mevlit** okutuldu. Mevlit, Yörgüç Paşazade Mustafa Bey Camii’nde okundu.',
          'Namazdan sonra halk Mesudiye Oteli’nin önünde toplandı. **Zübeyirzade Fuat Bey** heyecanlı bir konuşma yaptı.',
          'İngiliz temsilcisi bunu rapor etti. Ona göre mitingi Mustafa Kemal **adamlarına düzenletmişti**.',
          'Bu olaydan sonra Mustafa Kemal’in **İstanbul’a geri çağrılması** süreci başladı.'],
      q: 'Mustafa Kemal’in İstanbul’a geri çağrılma süreci hangi olayla başladı?', a: 'Havza’daki mevlit ve mitingin İngilizlerce rapor edilmesiyle',
      h: 'Havza mitingi, İngiliz raporu, “Paşayı geri çağırın!”' },
    { id: '7-gericagri', e: '🚫', t: 'Malta’ya gitmem!', p: 6,
      s: ['İngilizler ısrar etti. Harbiye Nazırı **Şevket Turgut Paşa** **8 Haziran**’da Mustafa Kemal’i İstanbul’a çağırdı.',
          'Mustafa Kemal padişaha bir telgraf çekti.',
          'Telgrafta **Malta’ya sürülmeye** ya da bir kenara atılmaya niyeti olmadığını yazdı.',
          'İstanbul’a dönmedi. Havza’dan **Amasya**’ya gitti.'],
      q: 'Mustafa Kemal’i 8 Haziran’da İstanbul’a çağıran Harbiye Nazırı kimdir?', a: 'Şevket Turgut Paşa',
      h: 'Çağrı geldi, Paşa “Malta’ya gitmem” dedi, Amasya’ya yürüdü.' },
    { id: '7-paris', e: '🕊️', t: 'Paris’e davet', p: 7,
      s: ['Paris Konferansı açılalı **4 aydan fazla** olmuştu. Osmanlı hâlâ çağrılmamıştı.',
          'Saltanat Şûrası, hakların Paris’te savunulmasına karar vermişti. Veliaht Abdülmecit de bunun için çalıştı.',
          'Sonunda Osmanlı çağrıldı. Ama **görüşmek için değil**, sadece **dinlenmek** için.',
          '**6 Haziran**’da Damat Ferit başkanlığındaki heyet Paris’e gitti.',
          '**17 Haziran**’da Damat Ferit **Onlar Konseyi**’nde konuştu.',
          'Damat Ferit giderken yerine **Şeyhülislam Mustafa Sabri Efendi**’yi vekil bıraktı.'],
      q: 'Osmanlı heyeti Paris’e hangi sıfatla davet edildi?', a: 'Müzakereci olarak değil, dinlenmek üzere',
      h: 'Paris’te Osmanlı konuşmacı değil, dinlenen. 6 Haziran yola çıkış, 17 Haziran konuşma.' },
    { id: '7-amasya', e: '🏛️', t: 'Amasya günleri (12-23 Haziran 1919)', p: 8,
      s: ['Mustafa Kemal’i Amasya’da **müftünün** başkanlığındaki bir heyet karşıladı.',
          'Mustafa Kemal belediye balkonundan halka seslendi.',
          '15 Haziran’da **9. Ordu** Müfettişliği’nin adı **3. Ordu** Müfettişliği oldu.',
          'Amasya günlerinin en önemli olayı **Amasya Genelgesi**’dir.'],
      q: '15 Haziran 1919’da 9. Ordu Müfettişliği’nin adı ne oldu?', a: '3. Ordu Müfettişliği',
      h: 'Amasya’da 9. Ordu, 3. Ordu oldu. Karşılayan: müftü.' },
    { id: '7-amasyagenelge', e: '📜', t: 'Amasya Genelgesi (21/22 Haziran 1919)', p: 8,
      s: ['Amasya Genelgesi’ni dört kişi imzaladı: **Mustafa Kemal**, Ali Fuat Paşa, Refet Bey ve Rauf Bey.',
          'Bu genelge Milli Mücadele’nin **ilan edildiği** belgedir. Durum anlatılır ve karar **millete** bırakılır.',
          'Genelgeye göre vatanın bütünlüğü ve milletin bağımsızlığı **tehlikededir**.',
          'İstanbul Hükümeti görevini **yapamamaktadır**.',
          'En önemli cümle: **Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.**'],
      x: ['Amasya Genelgesi’ni imzalayanlar: **Mustafa Kemal**, Ali Fuat, Refet, Rauf.'],
      q: 'Amasya Genelgesi’nin en önemli cümlesi hangisidir?', a: 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.',
      h: 'Amasya = Milli Mücadele’nin ilan edildiği gece. Kurtuluş padişahta değil, millette.' },
    { id: '7-amasyakarar', e: '🗳️', t: 'Amasya’nın çağrısı: Sivas’a!', p: 9,
      s: ['Genelgeye göre hiçbir baskı altında olmayan bir **milli heyet** gerekiyordu.',
          'Bu yüzden Anadolu’nun en güvenli yeri olan **Sivas**’ta bir **milli kongre** toplanacaktı.',
          'Her **sancaktan** halkın güvendiği **üç kişi** gönderilecekti.'],
      x: ['Kongre yeri: **Sivas**, çünkü en güvenli yerdi.',
          'Delege sayısı: Her sancaktan **3** kişi.'],
      q: 'Amasya Genelgesi’ne göre milli kongre nerede toplanacaktı?', a: 'Sivas’ta',
      h: 'Amasya “Sivas’a 3’er delege gönderin” dedi.' },
    { id: '7-istifa', e: '🎖️', t: 'Erzurum’da istifa (8/9 Temmuz 1919)', p: 10,
      s: ['Mustafa Kemal **3 Temmuz**’da **Erzurum**’a geldi.',
          'İstanbul sürekli geri dönmesini istiyordu.',
          '**8/9 Temmuz** gecesi İstanbul onu **müfettişlik görevinden** aldı.',
          'Mustafa Kemal aynı gece hem görevinden hem de **askerlikten istifa** etti.',
          'Önce Harbiye Nezareti’ne, sonra saraya bunu bildirdi.'],
      q: 'Mustafa Kemal hangi gece askerlikten istifa etti?', a: '8/9 Temmuz 1919',
      h: 'Görevden alındığı gece üniformayı çıkardı: 8/9 Temmuz, Erzurum.' },
    { id: '7-erzurum1', e: '🏔️', t: 'Erzurum Kongresi (23 Temmuz-7 Ağustos 1919)', p: 10,
      s: ['**Erzurum Kongresi** 23 Temmuz-7 Ağustos 1919 arasında toplandı.',
          'Vatanı kurtarmak için **Kuva-yı Milliye** etkili olmalı, **milli irade** hâkim olmalıydı.',
          'Kongreye göre her işgalin amacı bir **Rum ve Ermeni** devleti kurmaktı. Bu yüzden hep birlikte **savunma** kararı alındı.',
          'Hristiyanlara dengeyi bozacak **yeni ayrıcalıklar** verilmeyecekti.',
          'Hükümet bölgeyi bırakmak zorunda kalırsa, halk kendini korumak için **önlem** alacaktı.'],
      q: 'Erzurum Kongresi’ne göre işgal ve müdahaleler hangi amaca yönelik sayılır?', a: 'Rumluk ve Ermenilik kurma amacına',
      h: 'Erzurum: işgal = Rum ve Ermeni devleti planı, birlikte savun.' },
    { id: '7-erzurum2', e: '🏔️', t: 'Erzurum Kararları (devam)', p: 11,
      s: ['Gayrimüslimlerin kanunla kazandığı **haklara** saygı gösterilecekti.',
          'Mondros sınırları içindeki topraklar **bölünemezdi**.',
          'Toprağımızda gözü olmayan bir devletin **bilim, teknik ve ekonomi** yardımı kabul edilebilirdi.',
          'Merkezi hükümet **milli iradeye** bağlı olmalıydı. Hemen bir **milli meclis** toplanmalıydı.'],
      x: ['✅ Bağımsızlığa dokunmayan **bilim ve teknik yardım**. Kabul edildi.',
          '❌ İşgal emelli bir devletin **mandası**. Reddedildi.'],
      q: 'Erzurum Kongresi hangi tür dış yardımı kabul etti?', a: 'İşgal emeli beslemeyen bir devletin ilmi, teknolojik ve ekonomik yardımını',
      h: 'Yardım evet, manda hayır. Hükümet milli iradeye, karar meclise.' },
    { id: '7-erzurum3', e: '👥', t: 'Erzurum: cemiyet ve Temsil Heyeti', p: 12,
      s: ['Doğudaki cemiyetler birleşti. Yeni adı **Doğu Anadolu Müdafaa-i Hukuk Cemiyeti** oldu.',
          'Cemiyette **particilik yoktu**. Bütün Müslümanlar doğal üye sayıldı.',
          'Kongre bir yönetim kurulu seçti: **Temsil Heyeti**, yani Heyet-i Temsiliye.',
          'Köylerden il merkezlerine kadar teşkilat güçlendirildi.'],
      q: 'Heyet-i Temsiliye ilk kez hangi kongrede seçildi?', a: 'Erzurum Kongresi',
      h: 'Temsil Heyeti Erzurum’da doğdu, Sivas’ta büyüdü.' },
    { id: '7-sivas1', e: '🏛️', t: 'Sivas Kongresi (4-11 Eylül 1919)', p: 12,
      s: ['Elazığ Valisi **Ali Galip** Mustafa Kemal’i engellemek istedi. Ama Mustafa Kemal **2 Eylül 1919**’da Sivas’a vardı.',
          '**Sivas Kongresi** 4-11 Eylül 1919 arasında toplandı.',
          'İlk konu **Erzurum Kongresi**’nin kararlarıydı. Bu kararlar küçük değişikliklerle **kabul edildi**.',
          'Delegeler **yemin** etti: Kongre süresince politika yapmayacaklar ve **İttihat ve Terakki**’yi yeniden kurmayacaklardı.'],
      x: ['Erzurum’un kararları **bölgeseldi**, yani sadece Doğu içindi. Sivas’ta **ulusal** oldu, yani bütün ülke için.'],
      q: 'Sivas Kongresi’nin ilk gündem maddesi neydi?', a: 'Erzurum Kongresi Beyannamesi',
      h: 'Sivas = Erzurum’un onaylanmış ve büyütülmüş hali. Ali Galip engel olmak istedi.' },
    { id: '7-sivas2', e: '🤝', t: 'Sivas Kararları', p: 13,
      s: ['Bütün milli cemiyetler **tek bir çatıda** birleşti. Adı **Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti** oldu.',
          'Temsil Heyeti başka bölgelerden de üye aldı. Artık **bütün vatanı** temsil ediyordu.',
          '**Manda ve himaye** bir daha konuşulmamak üzere **reddedildi**.',
          '**Ali Fuat Paşa** Umum Kuva-yı Milliye Komutanı oldu. Yani bütün Kuva-yı Milliye’nin komutanı.',
          '**İrade-i Milliye** adında bir gazete çıkarılacaktı.'],
      q: 'Sivas Kongresi’nde bütün milli cemiyetler hangi ad altında birleştirildi?', a: 'Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti',
      h: 'Sivas: cemiyetler tek çatı, manda tamamen ret, İrade-i Milliye gazetesi.' },
  ],
  timeline: [
    [1919.38, '19 Mayıs 1919', 'Mustafa Kemal Samsun’a çıktı'],
    [1919.39, '25 Mayıs 1919', 'Havza’ya geçti'],
    [1919.4, '28 Mayıs 1919', 'Havza Genelgesi'],
    [1919.41, '30 Mayıs 1919', 'Havza’da mevlit ve miting'],
    [1919.43, '8 Haziran 1919', 'İstanbul’a geri çağrıldı'],
    [1919.45, '12 Haziran 1919', 'Amasya’ya geldi'],
    [1919.47, '21/22 Haziran 1919', 'Amasya Genelgesi'],
    [1919.5, '3 Temmuz 1919', 'Erzurum’a geldi'],
    [1919.52, '8/9 Temmuz 1919', 'Görevinden ve askerlikten istifa etti'],
    [1919.56, '23 Temmuz 1919', 'Erzurum Kongresi başladı'],
    [1919.6, '7 Ağustos 1919', 'Erzurum Kongresi bitti'],
    [1919.67, '4 Eylül 1919', 'Sivas Kongresi başladı'],
    [1919.69, '11 Eylül 1919', 'Sivas Kongresi bitti, Heyet-i Temsiliye genişledi'],
  ],
  pairs: [
    ['Havza', 'Mesudiye Oteli'], ['Havza Genelgesi', 'Miting ve protesto'], ['Amasya Genelgesi', 'Sivas’ta kongre çağrısı'],
    ['Şevket Turgut Paşa', 'Geri çağıran Harbiye Nazırı'], ['Refet Bey', 'Samsun mutasarrıf vekili'],
    ['Erzurum Kongresi', 'Heyet-i Temsiliye seçildi'], ['Sivas Kongresi', 'Manda ve himaye reddedildi'],
    ['Ali Fuat Paşa', 'Umum Kuva-yı Milliye Komutanı'], ['Ali Galip', 'Elazığ Valisi'], ['İrade-i Milliye', 'Sivas’ta çıkan gazete'],
  ],
};

export const rows = `
5|2|Nutuk|Mustafa Kemal Samsun’a çıkış gününü neyle ilişkilendirmiştir?|Doğum günü olarak kabul etmiştir|Cumhuriyetin ilanı olarak|Evlilik yıldönümü olarak|Meclisin açılışı olarak|Samsun’a çıkışı doğum günü saydı.
5|2|Nutuk|Nutuk hangi cümleyle başlar?|1919 senesi Mayısının 19’uncu günü Samsun’a çıktım.|Ne mutlu Türk’üm diyene.|Hâkimiyet bilakaydüşart milletindir.|Ordular ilk hedefiniz Akdeniz’dir.|Nutuk’un ilk cümlesi Samsun’a çıkışı anlatır.
5|2|Nutuk|Nutuk’un başlangıcında anlatılan durumlar arasında hangisi yoktur?|İzmir’in kurtarıldığı|Ağır bir mütareke imzalandığı|Ülkeyi savaşa sokanların firar ettiği|Ordunun silahlarının alındığı|Başlangıçta ülkenin kötü durumu anlatılır.
5|2|Nutuk|Nutuk’a göre Damat Ferit kabinesi nasıldır?|Aciz ve haysiyetsiz|Güçlü ve milliyetçi|Tarafsız|Cumhuriyetçi|Kabine aciz, şahsiyetini korumanın peşindeydi.
5|3|Samsun|“Şehrin güvenliği hükümet binasının 25 metre ötesinde bitiyordu.” sözü hangi şehir için söylenmiştir?|Samsun|Havza|Amasya|Erzurum|Samsun’un güvenlik durumu böyle anlatılır.
5|3|Samsun|Samsun ve çevresinde halka aman vermeyen çeteler hangileridir?|Pontus çeteleri|Ermeni çeteleri|İtalyan birlikleri|Kuva-yı Milliye|Pontus çeteleri köylerde katliam yapıyordu.
5|3|Samsun|Samsun’da resmi işgal olmasa da halkı rahatsız eden neydi?|İngilizlerin varlığı|Fransızların varlığı|Yunan ordusu|Rus donanması|İngilizlerin varlığı rahatsızlık yaratıyordu.
5|3|Samsun|İstanbul’a gitmek için izin bekleyip hiçbir şeye imza atmayan Samsun mutasarrıfı kimdir?|Ethem Bey|Refet Bey|Hamdi Bey|Ali Galip|Mutasarrıf Ethem Bey imza atmıyordu.
5|3|Samsun|Mustafa Kemal Samsun’da mutasarrıf vekilliğine kimi getirdi?|Refet Bey|Ethem Bey|Rauf Bey|Ali Fuat Paşa|Refet Bey mutasarrıf vekili oldu.
5|3|Samsun|Samsun’da bazı subayların silahlarıyla dağa çıkmasına örnek olay hangisidir?|Teğmen Hamdi Olayı|Kubilay Olayı|31 Mart Olayı|Hamidiye Olayı|Askeriyede emir-komuta zayıflamıştı.
5|4|Telgraf|Mustafa Kemal 20 Mayıs’ta sadarete çektiği telgrafta ne bildirdi?|Milletin ve ordunun İzmir’in işgalini tanımayacağını|İstanbul’a döneceğini|Askerlikten istifa ettiğini|Sivas’ta kongre toplanacağını|20 Mayıs telgrafı İzmir’in işgalinin tanınmayacağını söyler.
5|4|Telgraf|Mustafa Kemal 21 Mayıs’ta kime telgraf çekerek buluşmak istedi?|Kazım Karabekir Paşa|Ali Fuat Paşa|Rauf Bey|Cevat Paşa|21 Mayıs’ta Kazım Karabekir’e telgraf çekti.
5|4|Telgraf|“Varlığımıza önem vermiyorlar… Oldubittiler karşısında kalınması pek muhtemeldir.” sözü nereye gönderilen raporda geçer?|Genelkurmaya (22 Mayıs)|Sadarete (20 Mayıs)|Padişaha (8 Haziran)|Kazım Karabekir’e (21 Mayıs)|22 Mayıs’ta genelkurmaya gönderilen rapordur.
5|4|Telgraf|Mustafa Kemal 23 Mayıs’ta Ali Fuat Paşa’dan hangi konuda bilgi istedi?|İzmir|Erzurum|Paris|Trakya|Ali Fuat Paşa’dan İzmir hakkında bilgi istedi.
5|5|Havza|Mustafa Kemal’in Samsun’dan ayrılıp Havza’yı karargâh seçmesinin sebebi nedir?|Samsun-Merzifon yolunu İngilizlerin kontrol etmesi ve denizde düşman gemilerinin dolaşması|Havza’nın kongre merkezi olması|Samsun’un işgal edilmesi|Havza’da ordu bulunması|Samsun’da rahat çalışma imkânı yoktu.
5|5|Havza|Mustafa Kemal Havza’ya hangi tarihte geldi?|25 Mayıs 1919|19 Mayıs 1919|12 Haziran 1919|3 Temmuz 1919|25 Mayıs’ta Havza’ya geldi.
5|5|Havza|Mustafa Kemal Havza’da halkla teması hangi yolla kurdu?|Müdafaa-i Hukuk aracılığıyla|Belediye aracılığıyla|İngiliz temsilcisi aracılığıyla|Ordu aracılığıyla|Halkla temas Müdafaa-i Hukuk ile oldu.
5|5|Havza|Havza Genelgesi hangi tarihte yayınlandı?|28 Mayıs 1919|21/22 Haziran 1919|25 Mayıs 1919|8 Haziran 1919|Havza Genelgesi 28 Mayıs 1919 tarihlidir.
5|5|Havza|Havza Genelgesi kimlere gönderildi?|Valilere, bağımsız mutasarrıflara ve kolordu komutanlarına|Sadece padişaha|İtilaf devletlerine|Paris Konferansı’na|Genelge mülki ve askeri yöneticilere gönderildi.
5|5|Havza|Havza Genelgesi’ne göre milletin gönlünü yaralayan işgaller hangileridir?|İzmir, Manisa ve Aydın|İstanbul, Edirne ve Bursa|Antalya, Konya ve Fethiye|Urfa, Maraş ve Antep|İzmir ve ardından Manisa ile Aydın işgal edildi.
5|5|Havza|Havza Genelgesi’nde mitinglerde neyin korunması istendi?|Adap ve vakarın|Silahların|Gizliliğin|Padişah sevgisinin|Mitinglerde adap ve vakar korunmalıydı.
5|5|Havza|İzmir şehitleri için Havza’da mevlit nerede okutuldu?|Yörgüç Paşazade Mustafa Bey Camii|Sultanahmet Camii|Bayezid Camii|Mesudiye Oteli|30 Mayıs’ta bu camide mevlit okutuldu.
5|6|Havza|Havza mitinginde heyecanlı konuşmayı yapan kimdir?|Zübeyirzade Fuat Bey|Mustafa Kemal|Refet Bey|Rauf Bey|Zübeyirzade Fuat Bey konuşma yaptı.
5|6|Havza|İngiliz raporuna göre Mustafa Kemal’in Havza mevlidi ve mitingindeki rolü nedir?|Katılmamış ama adamları aracılığıyla düzenletmiştir|Konuşmayı bizzat yapmıştır|Mitingi yasaklamıştır|Hiçbir rolü yoktur|Katılmadı ama düzenletti.
5|6|Havza|Mustafa Kemal’in İstanbul’a geri çağrılma süreci hangi olayla başladı?|Havza mevlidi ve mitinginin İngilizlerce rapor edilmesi|Amasya Genelgesi|Erzurum Kongresi|Sivas Kongresi|Havza olayı geri çağrılmanın başlangıcı oldu.
5|6|Geri çağrı|Mustafa Kemal’i 8 Haziran’da İstanbul’a çağıran Harbiye Nazırı kimdir?|Şevket Turgut Paşa|Cevat Paşa|Ahmet İzzet Paşa|Damat Ferit Paşa|Şevket Turgut Paşa İstanbul’a çağırdı.
5|6|Geri çağrı|Mustafa Kemal padişaha çektiği telgrafta neye niyetli olmadığını bildirdi?|Malta’ya sürülmeye ya da bir kenara bırakılmaya|Amasya’ya gitmeye|Kongre toplamaya|Mitingleri sürdürmeye|Malta’ya sürülmek istemediğini bildirdi.
5|6|Geri çağrı|Mustafa Kemal geri çağrıldıktan sonra Havza’dan nereye gitti?|Amasya|İstanbul|Erzurum|Sivas|Havza’dan Amasya’ya hareket etti.
5|7|Paris|Osmanlı Hükümeti Paris Konferansı’na hangi sıfatla davet edildi?|Dinlenmek üzere|Müzakereci olarak|Galip devlet olarak|Gözlemci üye olarak|Müzakereci değil, dinlenmek üzere çağrıldı.
5|7|Paris|Osmanlı heyetinin Paris’e davet edilmesi için çaba gösterdiği tahmin edilen kimdir?|Veliaht Abdülmecit Efendi|Vahdettin|Mustafa Kemal|Kazım Karabekir|Veliaht Abdülmecit’in çaba gösterdiği tahmin edilir.
5|7|Paris|Damat Ferit başkanlığındaki heyet İstanbul’dan Paris’e hangi tarihte hareket etti?|6 Haziran 1919|17 Haziran 1919|15 Temmuz 1919|18 Ocak 1919|Heyet 6 Haziran’da yola çıktı.
5|7|Paris|Damat Ferit 17 Haziran’da hangi konseyin huzuruna çıktı?|Onlar Konseyi|Üçler Konseyi|Dörtler Konseyi|Milletler Cemiyeti Konseyi|17 Haziran’da Onlar Konseyi’ne çıktı.
5|7|Paris|Saltanat Şûrası’nın Paris ile ilgili kararı neydi?|Türk haklarının Paris’te etkin biçimde savunulması|Paris’e hiç gidilmemesi|Amerikan mandasının istenmesi|Konferansın tanınmaması|Şûra Paris’te hakların savunulmasını kararlaştırdı.
5|8|Amasya|Damat Ferit Paris’e giderken sadaret vekâletini kime bıraktı?|Şeyhülislam Mustafa Sabri Efendi|Tevfik Paşa|Ali Kemal|Ali Rıza Paşa|Vekâleti Mustafa Sabri Efendi’ye bıraktı.
5|8|Amasya|Mustafa Kemal’in Amasya günleri hangi tarihler arasındadır?|12-23 Haziran 1919|25 Mayıs-8 Haziran 1919|3 Temmuz-29 Ağustos 1919|4-11 Eylül 1919|Amasya günleri 12-23 Haziran’dır.
5|8|Amasya|Mustafa Kemal’i Amasya’da karşılayan heyetin başında kim vardı?|Müftü|Vali|Kolordu komutanı|Belediye başkanı|Müftünün başkanlığında bir heyet karşıladı.
5|8|Amasya|15 Haziran 1919’da 9. Ordu Kıtaatı Müfettişliği’nin adı ne oldu?|3. Ordu Müfettişliği|15. Kolordu|20. Kolordu|Kuva-yı Milliye Komutanlığı|Adı 3. Ordu Müfettişliği oldu.
5|8|Amasya|Amasya Genelgesi hangi tarihte yayınlandı?|21/22 Haziran 1919|28 Mayıs 1919|8/9 Temmuz 1919|4 Eylül 1919|21/22 Haziran gecesi yayınlandı.
5|8|Amasya|Amasya Genelgesi’ni imzalayanlar arasında hangisi yoktur?|Kazım Karabekir|Ali Fuat Paşa|Refet Bey|Rauf Bey|İmzacılar: Mustafa Kemal, Ali Fuat, Refet, Rauf.
5|8|Amasya|Amasya Genelgesi Milli Mücadele’nin hangi aşamasını oluşturur?|Bildirim aşaması|Silahlı savaş aşaması|Barış aşaması|Meclis aşaması|Amasya Genelgesi bildirim aşamasıdır.
5|9|Amasya|“Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” ifadesi hangi belgededir?|Amasya Genelgesi|Havza Genelgesi|Erzurum Kongresi|Mondros Mütarekesi|Bu ifade Amasya Genelgesi’ndedir.
5|9|Amasya|Amasya Genelgesi’ne göre İstanbul Hükümeti için hangisi söylenmiştir?|Üzerine aldığı sorumluluğun gereğini yerine getirememektedir|Milletin tek temsilcisidir|Paris’te başarılı olmuştur|Ordu kurmuştur|İstanbul Hükümeti görevini yapamıyordu.
5|9|Amasya|Amasya Genelgesi’ne göre milli kongre nerede toplanacaktı?|Sivas|Erzurum|Ankara|Amasya|Anadolu’nun en güvenli yeri Sivas seçildi.
5|9|Amasya|Amasya Genelgesi’ne göre her sancaktan kaç delege gönderilecekti?|3|1|5|10|Her sancaktan güvenilir üç delege istendi.
5|9|Amasya|Amasya Genelgesi’nde Sivas’ın seçilme gerekçesi nedir?|Anadolu’nun en güvenli yeri olması|Başkent olması|Denize yakın olması|İngilizlerin orada bulunması|Sivas Anadolu’nun en güvenli yeriydi.
5|9|Amasya|Amasya Genelgesi’ne göre nasıl bir milli heyet gerekmektedir?|Her türlü etki ve denetimden uzak|Padişaha bağlı|İngiliz denetiminde|Yalnızca askerlerden oluşan|Etki ve denetimden uzak milli bir heyet gerekiyordu.
5|10|Erzurum|Mustafa Kemal Erzurum’a hangi tarihte geldi?|3 Temmuz 1919|19 Mayıs 1919|23 Temmuz 1919|2 Eylül 1919|3 Temmuz’da Erzurum’a geldi.
5|10|Erzurum|Mustafa Kemal’in müfettişlik görevine hangi gece son verildi?|8/9 Temmuz 1919|21/22 Haziran 1919|7/8 Ağustos 1919|10/11 Eylül 1919|8/9 Temmuz gecesi görevine son verildi.
5|10|Erzurum|Mustafa Kemal 8/9 Temmuz gecesi neyi bildirdi?|Hem görevinden hem askerlik mesleğinden istifa ettiğini|İstanbul’a döneceğini|Malta’ya gideceğini|Kongreyi iptal ettiğini|Görevinden ve askerlikten istifa etti.
5|10|Erzurum|Erzurum Kongresi hangi tarihler arasında toplandı?|23 Temmuz-7 Ağustos 1919|4-11 Eylül 1919|3 Temmuz-29 Ağustos 1919|12-23 Haziran 1919|Erzurum Kongresi 23 Temmuz-7 Ağustos 1919’dur.
5|10|Erzurum|Erzurum Kongresi’ne göre vatanın bütünlüğü için ne esastır?|Kuva-yı Milliye’yi etkili, milli iradeyi hâkim kılmak|İngiliz himayesine girmek|Padişaha mutlak itaat|Ordunun terhis edilmesi|Kuva-yı Milliye ve milli irade esastır.
5|10|Erzurum|Erzurum Kongresi’ne göre her türlü işgal ve müdahale neye yönelik sayılır?|Rumluk ve Ermenilik teşkiline|Barışın korunmasına|Osmanlı’nın kalkınmasına|Hilafetin güçlenmesine|İşgaller Rum ve Ermeni devleti amacına yönelik sayıldı.
5|10|Erzurum|Erzurum Kongresi’ne göre Hristiyan halka ne verilmeyecektir?|Siyasi hâkimiyet ve sosyal dengeyi bozacak yeni imtiyazlar|Can ve mal güvencesi|Kanunla kazanılmış haklar|Din özgürlüğü|Yeni imtiyaz verilmeyecek, eski haklar korunacaktı.
5|11|Erzurum|Erzurum Kongresi’ne göre gayrimüslimlerin hangi haklarına riayet edilecektir?|Kanunlarla kazanılmış haklarına|Yeni siyasi imtiyazlarına|Ayrı devlet kurma haklarına|Vergi muafiyetine|Kanunla kazanılmış haklar korunacaktı.
5|11|Erzurum|Erzurum Kongresi hangi dış yardımı kabul eder?|İşgal emeli beslemeyen bir devletin ilmi, teknolojik ve ekonomik yardımını|Her devletin askeri yardımını|Yalnızca İngiliz yardımını|Manda yönetimini|Bağımsızlığa dokunmayan yardım kabul edilir.
5|11|Erzurum|Erzurum Kongresi’ne göre merkezi hükümet neye bağlı olmalıdır?|Milli iradeye|Padişahın iradesine|İtilaf devletlerine|Paris Konferansı’na|Hükümet milli iradeye bağlı olmalı, milli meclis toplanmalıdır.
5|11|Erzurum|Erzurum Kongresi’nin hükümet konusundaki isteği hangisidir?|Milli meclisin toplanması ve kararların bu meclise sunulması|Mebuslar Meclisi’nin kapatılması|Hükümetin İngilizlere devri|Sadrazamın Paris’e gitmesi|Milli meclisin toplanması şart koşuldu.
5|12|Erzurum|Erzurum Kongresi’nde cemiyetler hangi ad altında genişletildi?|Doğu Anadolu Müdafaa-i Hukuk Cemiyeti|Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti|Trakya-Paşaeli Cemiyeti|Milli Kongre|Erzurum’da ad Doğu Anadolu Müdafaa-i Hukuk oldu.
5|12|Erzurum|Erzurum Kongresi’ne göre Doğu Anadolu Müdafaa-i Hukuk Cemiyeti’nin doğal üyeleri kimlerdir?|Bütün Müslümanlar|Sadece askerler|Sadece delegeler|Sadece Erzurumlular|Particilik yoktur, bütün Müslümanlar doğal üyedir.
5|12|Erzurum|Heyet-i Temsiliye ilk kez hangi kongrede seçildi?|Erzurum Kongresi|Sivas Kongresi|Edirne Kongresi|Balıkesir Kongresi|Temsil Heyeti Erzurum Kongresi’nde seçildi.
5|12|Sivas|Mustafa Kemal’in Sivas’a gelişini engellemeye çalışan vali kimdir?|Elazığ Valisi Ali Galip|Sivas Valisi Reşit Paşa|Kambur İzzet Bey|Ethem Bey|Ali Galip’in tertiplerine rağmen Sivas’a ulaştı.
5|12|Sivas|Mustafa Kemal Sivas’a hangi tarihte ulaştı?|2 Eylül 1919|4 Eylül 1919|11 Eylül 1919|7 Ağustos 1919|2 Eylül 1919’da Sivas’a ulaştı.
5|12|Sivas|Sivas Kongresi’nin ilk gündem maddesi neydi?|Erzurum Kongresi Beyannamesi|Amerikan mandası|Ordunun kurulması|Meclisin açılışı|Erzurum Beyannamesi değişikliklerle adeta onaylandı.
5|13|Sivas|Sivas Kongresi’nde delegelerin yemininde hangisi yoktur?|Cumhuriyeti ilan etmek|Kongre süresince politikayla uğraşmamak|İttihat ve Terakki’yi diriltmeye çalışmamak|Hilafete ve saltanata hizmet etmek|Cumhuriyet o dönemde gündemde değildi.
5|13|Sivas|Sivas Kongresi’nde Umum Kuva-yı Milliye Komutanlığına kim atandı?|Ali Fuat Paşa|Kazım Karabekir|Refet Bey|Rauf Bey|10 Eylül 1919’da Ali Fuat Paşa atandı.
5|13|Sivas|Sivas Kongresi’nde çıkarılmasına karar verilen gazete hangisidir?|İrade-i Milliye|Hâkimiyet-i Milliye|Anadolu|Vakit|İrade-i Milliye gazetesi çıkarılacaktı.
5|13|Sivas|Sivas Kongresi’nde Heyet-i Temsiliye ile ilgili ne yapıldı?|Diğer bölgelerden üyelerle bütün vatanı temsil eder hale getirildi|Kaldırıldı|İstanbul’a bağlandı|İlk kez kuruldu|Erzurum’daki heyet güçlendirildi.
5|13|Sivas|Sivas Kongresi’nde bütün milli cemiyetler hangi ad altında birleştirildi?|Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti|Doğu Anadolu Müdafaa-i Hukuk Cemiyeti|Milli Kongre|Kuva-yı Milliye|Tek çatı: Anadolu ve Rumeli Müdafaa-i Hukuk.
5|13|Sivas|Sivas Kongresi’nde manda ve himaye konusunda hangi karar alındı?|Yeniden gündeme alınmamak üzere reddedildi|Amerikan mandası kabul edildi|İngiliz himayesi kabul edildi|Konu Paris’e bırakıldı|Manda ve himaye kesin olarak reddedildi.
5|13|Sivas|Erzurum ve Sivas Kongrelerinin ortak kararı hangisidir?|Bağımsızlığa dokunmayan dış yardımın kabul edilebileceği|Ordunun terhisi|Padişahın görevden alınması|Mondros’un kabulü|İki kongre de müdahaleci olmayan dış yardıma açıktı.
5|4|Yerel direnişten ortak örgüte|Bir tarihçi yerel direnişin ülke çapında örgütlenmesine kanıt arıyor. Hangi gelişme doğrudan kanıt olur?|Millî cemiyetlerin tek ad altında toplanması|Mondros Ateşkesi’nin imzalanması|İzmir’in işgali|Osmanlı ordusunun terhisi|İşgal direnişin nedenidir. Sivas’ta ortak bir örgüt kurulması ise örgütlenmenin sonucudur.
`;
