/**
 * APEX ARCHIVE — Efsanevi Motorsporları Veritabanı
 * 20 Efsanevi Araç (16 Kullanıcı Talebi + 4 Bonus İkon) + Kitap Bölümleri + Sürüm Geçmişi
 */

const VEHICLES = [
  {
    id: 'bmw-e46-m3-gtr',
    name: 'BMW E46 M3 GTR',
    shortName: 'E46 M3 GTR',
    badge: 'E46',
    year: 2001,
    years: '2001 – 2005',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: 'ALMS / Nürburgring 24h',
    country: 'Almanya',
    image: 'assets/images/bmw-e46-m3-gtr.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/BMW_M3_GTR_ALMS_%281%29.jpg/1280px-BMW_M3_GTR_ALMS_%281%29.jpg',
    carousel: true,
    stage: true,
    stageLabel: '01 · E46 M3 GTR',
    driver: 'Jörg Müller',
    driverRole: 'ALMS & Nürburgring Pilotu',
    engine: '4.0L Doğal Emişli P60B40 V8',
    power: '444 HP @ 7.500 d/d',
    torque: '480 Nm',
    weight: '1.100 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Sıralı Şanzıman',
    topSpeed: '295 km/s',
    summary: 'ALMS GT sınıfına hükmetmek için düz-6 yerine 4.0 litrelik safkan yarış V8 motoruyla doğan ve Nürburgring 24 Saat zaferleriyle ölümsüzleşen ikon.',
    history: '2001 yılında BMW Motorsport, Porsche 911 GT3-R karşısında üstünlük kurmak amacıyla E46 M3 şasisine P60B40 kodlu 4.0 litrelik V8 yarış motorunu yerleştirdi. Homologasyon kurallarını karşılamak için yalnızca 10 adet Strassenversion üretilmesi planlandı. 2001 Amerikan Le Mans Serisi\'nde (ALMS) 10 yarışın 7\'sini kazanarak rakiplerini geride bıraktı. 2004 ve 2005 yıllarında Nürburgring 24 Saat yarışlarında elde ettiği duble zaferler ve düz dişli şanzımanının tiz sesi, onu modern otomobil kültürünün en tanınır yarış otomobili haline getirdi.',
    achievements: [
      '2001 ALMS GT Sınıfı Sürücüler ve Üreticiler Şampiyonluğu',
      '2004 Nürburgring 24 Saat Genel Klasman 1. ve 2.lik',
      '2005 Nürburgring 24 Saat Genel Klasman 1. ve 2.lik'
    ]
  },
  {
    id: 'dodge-viper-gts-r',
    name: 'Dodge Viper GTS-R',
    shortName: 'Viper GTS-R',
    badge: 'V10',
    year: 1996,
    years: '1996 – 2003',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: 'Le Mans 24h / FIA GT',
    country: 'ABD',
    image: 'assets/images/dodge-viper-gts-r.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Chrysler_Viper_GTS-R.jpg/1280px-Chrysler_Viper_GTS-R.jpg',
    carousel: true,
    stage: false,
    engine: '8.0L Atmosferik OHV V10',
    power: '610 HP @ 5.600 d/d',
    torque: '745 Nm',
    weight: '1.150 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Sıralı Xtrac',
    topSpeed: '322 km/s',
    summary: '8.0 litrelik devasa V10 motoru ve Fransız Oreca ekibinin ustalığıyla Le Mans 24 Saat\'te üç yıl üst üste sınıf zaferi kazanan Amerikan canavarı.',
    history: 'Chrysler ve Reynard Motorsport iş birliğiyle geliştirilen Viper GTS-R, 1996\'da piste çıktığında klasik Amerikan kas gücünü Avrupa dayanıklılık yarışlarına taşıdı. Oreca takımının kırmızı-beyaz renkleriyle yarışan GTS-R, özellikle 1998, 1999 ve 2000 yıllarında Le Mans 24 Saat GT2/GTS sınıfında üst üste üç şampiyonluk kazandı. 2000 yılında Daytona 24 Saat\'te genel klasman zaferine ulaşan tek GT sınıfı otomobillerden biri olarak tarihe geçti.',
    achievements: [
      '1998, 1999, 2000 Le Mans 24 Saat Sınıf Şampiyonluğu (3 kez üst üste)',
      '2000 Daytona 24 Saat Genel Klasman Zaferi',
      '1997, 1998, 1999, 2001, 2002 FIA GT Şampiyonluğu'
    ]
  },
  {
    id: 'mercedes-clk-gtr',
    name: 'Mercedes-Benz CLK GTR',
    shortName: 'CLK GTR',
    badge: 'CLK',
    year: 1997,
    years: '1997 – 1998',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: 'FIA GT Championship',
    country: 'Almanya',
    image: 'assets/images/mercedes-clk-gtr.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Mercedes-Benz_CLK_GTR_FIA_GT.jpg/1280px-Mercedes-Benz_CLK_GTR_FIA_GT.jpg',
    carousel: true,
    stage: true,
    stageLabel: '04 · CLK GTR',
    driver: 'Bernd Schneider',
    driverRole: '1997 FIA GT Şampiyonu',
    engine: '6.0L Doğal Emişli M120 V12',
    power: '612 HP @ 7.000 d/d',
    torque: '700 Nm',
    weight: '1.000 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Sıralı Xtrac',
    topSpeed: '335 km/s',
    summary: 'Yalnızca 128 günde tasarlanıp üretilen, sokak otomobili görüntüsü altında safkan bir karbon monokok V12 prototipi barındıran FIA GT1 efsanesi.',
    history: 'Mercedes-AMG, 1997 FIA GT Şampiyonası\'nda McLaren F1 GTR\'a rakip olmak için kelimenin tam anlamıyla bir mühendislik mucizesine imza attı. CLK GTR\'ın tasarımı ve ilk prototipi sadece 128 gün sürdü. Dışarıdan CLK coupe\'yi andıran farları ve ön ızgarası dışında tamamı karbon fiber monokok ve 6.0 litrelik V12 motordan oluşan bu makine, ilk sezonunda 11 yarışın 6\'sını kazandı. 1998 sezonunda ise çıktığı 10 yarışın tamamını kazanarak kırılması güç bir rekora imza attı.',
    achievements: [
      '1997 FIA GT Sürücüler ve Takımlar Şampiyonluğu',
      '1998 FIA GT Sezonunda 10\'da 10 Kusursuz Galibiyet',
      'Yalnızca 25 adet homologasyon yol versiyonu üretildi'
    ]
  },
  {
    id: 'audi-quattro-s1-e2',
    name: 'Audi Sport Quattro S1 E2',
    shortName: 'Quattro S1 E2',
    badge: 'S1',
    year: 1985,
    years: '1985 – 1986',
    category: 'groupb',
    categoryLabel: 'Grup B',
    series: 'WRC Grup B / Pikes Peak',
    country: 'Almanya',
    image: 'assets/images/audi-quattro-s1-e2.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Audi_Sport_quattro_S1_E2_%281985%29.jpg/1280px-Audi_Sport_quattro_S1_E2_%281985%29.jpg',
    carousel: true,
    stage: true,
    stageLabel: '03 · QUATTRO S1',
    driver: 'Walter Röhrl',
    driverRole: 'Grup B & Pikes Peak Efsanesi',
    engine: '2.1L Turbo Sıralı-5 (20V)',
    power: '590 HP @ 8.000 d/d',
    torque: '590 Nm',
    weight: '1.090 kg',
    drivetrain: 'Dört Çeker (Quattro AWD)',
    transmission: '6 İleri Manuel / PDK Prototip',
    topSpeed: '220 km/s (Kısa Ralli Oranı)',
    summary: 'Kısa dingil mesafesi, devasa aerodinamik kanatları ve alev kusan 5 silindirli turbo sesiyle Grup B çağının en vahşi simgesi.',
    history: 'Ralli dünyasında dört çeker devrimini başlatan Audi, Grup B\'deki rekabet kızıştıkça 1985 yılında Sport Quattro S1 E2 evrimini tanıttı. Devasa ön rüzgarlık, arka kutu kanat ve bagaja taşınan radyatör sistemiyle benzersiz bir siluete kavuştu. Anti-lag sistemi sayesinde gazdan ayak çekildiğinde bile turbo basıncını koruyan beş silindirli motor, çakıl üzerinde 0\'dan 100 km/s hıza 3,1 saniyede ulaşıyordu. Walter Röhrl yönetiminde 1987 Pikes Peak rekorunu kırarak ralli mitolojisine kazındı.',
    achievements: [
      '1985 Sanremo Rallisi Zaferi (Walter Röhrl)',
      '1987 Pikes Peak Uluslararası Tırmanma Rekoru (10:47.85)',
      'Grup B döneminin en yüksek aerodinamik yere basma gücü'
    ]
  },
  {
    id: 'toyota-celica-gt-four',
    name: 'Toyota Celica GT-Four ST205',
    shortName: 'Celica ST205',
    badge: '205',
    year: 1994,
    years: '1994 – 1997',
    category: 'wrc',
    categoryLabel: 'WRC Ralli',
    series: 'World Rally Championship',
    country: 'Japonya',
    image: 'assets/images/toyota-celica-gt-four.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Toyota_Celica_GT-Four_ST205_rally.jpg/1280px-Toyota_Celica_GT-Four_ST205_rally.jpg',
    carousel: true,
    stage: false,
    engine: '2.0L Turbo 3S-GTE Sıralı-4',
    power: '300+ HP (Kısıtlayıcı İle)',
    torque: '480 Nm',
    weight: '1.230 kg',
    drivetrain: 'Dört Çeker (AWD)',
    transmission: '6 İleri Xtrac Sıralı',
    topSpeed: '215 km/s',
    summary: 'Gelişmiş Super Strut süspansiyonu, efsanevi 3S-GTE motoru ve WRC tarihinin en zekice mühendislik tartışmalarıyla hatırlanan Japon yıldızı.',
    history: 'Başarılı ST165 ve ST185 jenerasyonlarının ardından gelen Celica GT-Four ST205, Toyota Team Europe tarafından şimdiye kadar üretilmiş en sofistike Celica olarak geliştirildi. Su enjeksiyonlu ara soğutucu ve alüminyum Super Strut süspansiyon teknolojisiyle asfalt ve toprak etaplarda üstün tutuş sağladı. 1995 yılında Korsika Rallisi zaferiyle kalitesini kanıtlayan ST205, aynı sezon FIA tarafından keşfedilen yaratıcı turbo kısıtlayıcı düzeneği nedeniyle motorsporları tarihinin en çok konuşulan olaylarından birine sahne oldu.',
    achievements: [
      '1995 Fransa / Korsika Rallisi Zaferi (Didier Auriol)',
      '1996 Avrupa Ralli Şampiyonluğu (Armin Schwarz)',
      '2.500 adet özel homologasyon yol modeli üretildi'
    ]
  },
  {
    id: 'mercedes-190e-evo2',
    name: 'Mercedes-Benz 190E Evo II',
    shortName: '190E Evo II',
    badge: 'EVO',
    year: 1990,
    years: '1990 – 1993',
    category: 'dtm',
    categoryLabel: 'DTM & Touring',
    series: 'DTM (Deutsche Tourenwagen)',
    country: 'Almanya',
    image: 'assets/images/mercedes-190e-evo2.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mercedes-Benz_190_E_2.5-16_Evolution_II_DTM.jpg/1280px-Mercedes-Benz_190_E_2.5-16_Evolution_II_DTM.jpg',
    carousel: true,
    stage: true,
    stageLabel: '05 · 190E EVO II',
    driver: 'Klaus Ludwig',
    driverRole: '1992 DTM Şampiyonu',
    engine: '2.5L Atmosferik Cosworth I4',
    power: '373 HP @ 9.500 d/d',
    torque: '300 Nm',
    weight: '980 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Getrag Manuel',
    topSpeed: '295 km/s',
    summary: 'BMW M3 E30 ile girdiği efsanevi DTM kapı-kapıya savaşları ve rüzgar tünelinde şekillenen ikonik arka kanadıyla touring tarihinin zirvesi.',
    history: '1990 yılında Cenevre Otomobil Fuarı\'nda tanıtılan 190E 2.5-16 Evolution II, rüzgar tüneli testlerinden çıkan devasa arka spoyleri ve şişkin çamurluklarıyla döneminin en cesur tasarımlarından biriydi. Sadece 502 adet üretilen homologasyon modelinin tamamı daha tanıtım haftasında satıldı. Pist versiyonunda Cosworth imzalı 2.5 litrelik atmosferik motor 9.500 d/d çeviriyordu. 1992 DTM sezonunda Klaus Ludwig ile şampiyonluğu alarak BMW M3 E30 karşısında efsanevi bir zafer elde etti.',
    achievements: [
      '1992 DTM Sürücüler ve Üreticiler Şampiyonluğu',
      '1992 sezonunda 24 yarışın 16\'sında galibiyet',
      'Sadece 502 numaralı homologasyon yol aracı üretildi'
    ]
  },
  {
    id: 'ford-sierra-rs500',
    name: 'Ford Sierra RS500 Cosworth',
    shortName: 'Sierra RS500',
    badge: 'RS5',
    year: 1987,
    years: '1987 – 1990',
    category: 'dtm',
    categoryLabel: 'DTM & Touring',
    series: 'Group A Touring / BTCC / DTM',
    country: 'Birleşik Krallık',
    image: 'assets/images/ford-sierra-rs500.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Ford_Sierra_RS500_Cosworth_1988_Bathurst.jpg/1280px-Ford_Sierra_RS500_Cosworth_1988_Bathurst.jpg',
    carousel: true,
    stage: false,
    engine: '2.0L Turbo Cosworth YBD I4',
    power: '550 HP @ 7.200 d/d',
    torque: '580 Nm',
    weight: '1.080 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '5 İleri Getrag Yarış',
    topSpeed: '295 km/s',
    summary: '550 beygirlik turbo basıncıyla BTCC, DTM ve Bathurst\'ta Grup A kurallarını tek başına domine eden "balina kuyruklu" touring devi.',
    history: 'Standart Sierra RS Cosworth\'ün ardından Tickford tarafından yalnızca 500 adet geliştirilen RS500, daha kalın silindir bloğu, büyütülmüş Garrett T4 turboşarj ve çift enjektör sistemiyle yarış pistlerinde durdurulamaz bir güce dönüştü. 1987 ve 1990 yılları arasında Avrupa, Japonya ve Avustralya touring şampiyonalarını adeta süpürdü. 1988\'de DTM, 1988-1989 Bathurst 1000 ve 1990 BTCC şampiyonlukları onun tartışmasız hakimiyetinin kanıtıdır.',
    achievements: [
      '1988 DTM Şampiyonluğu (Klaus Ludwig)',
      '1988 ve 1989 Bathurst 1000 Genel Zaferleri',
      '1990 BTCC Genel Klasman Şampiyonluğu (Robb Gravett)'
    ]
  },
  {
    id: 'mazda-787b',
    name: 'Mazda 787B',
    shortName: 'Mazda 787B',
    badge: '787',
    year: 1991,
    years: '1991',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: '24 Heures du Mans / Group C',
    country: 'Japonya',
    image: 'assets/images/mazda-787b.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Mazda_787B_at_Le_Mans_2011.jpg/1280px-Mazda_787B_at_Le_Mans_2011.jpg',
    carousel: true,
    stage: true,
    stageLabel: '02 · MAZDA 787B',
    driver: 'Johnny Herbert',
    driverRole: '1991 Le Mans Şampiyonu',
    engine: '2.6L 4 Rotorlu R26B Wankel',
    power: '700 HP @ 9.000 d/d',
    torque: '608 Nm',
    weight: '830 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '5 İleri Porsche/Mazda Manuel',
    topSpeed: '345 km/s',
    summary: 'Çığlık atan 4 rotorlu Wankel motoruyla Le Mans 24 Saat\'i kazanan ilk Japon ve ilk/tek rotary otomobil.',
    history: '1991 yılı Haziran ayında Le Mans 24 Saat yarışında 55 numaralı turuncu-yeşil Renown renkli Mazda 787B, pistonsuz motor teknolojisiyle motorsporları tarihinin en unutulmaz destanlarından birini yazdı. R26B kodlu dört rotorlu atmosferik Wankel motoru yarış boyunca dayanıklılık sınırı 700 beygirde ayarlanmış olmasına rağmen, 24 saatlik maraton sonunda söküldüğünde neredeyse sıfır aşınmayla yeni bir yarışa hazır durumdaydı. Bir sonraki yıl kural değişikliğiyle yasaklanan bu ses şöleni, Le Mans tarihinin en saf efsanelerinden biridir.',
    achievements: [
      '1991 Le Mans 24 Saat Genel Klasman 1.lik (Volker Weidler, Johnny Herbert, Bertrand Gachot)',
      'Le Mans kazanan ilk Japon üretici',
      'Pist yarış tarihinin en ikonik motor seslerinden biri (R26B 4-rotor)'
    ]
  },
  {
    id: 'ford-rs200',
    name: 'Ford RS200',
    shortName: 'Ford RS200',
    badge: '200',
    year: 1986,
    years: '1986',
    category: 'groupb',
    categoryLabel: 'Grup B',
    series: 'WRC Grup B / Rallycross',
    country: 'Birleşik Krallık',
    image: 'assets/images/ford-rs200.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Ford_RS200_%281986%29.jpg/1280px-Ford_RS200_%281986%29.jpg',
    carousel: false,
    stage: false,
    engine: '1.8L Turbo Cosworth BDT I4',
    power: '450–600 HP (Evo)',
    torque: '490 Nm',
    weight: '1.050 kg',
    drivetrain: 'Dört Çeker (Ayarlanabilir AWD)',
    transmission: '5 İleri Ön-Konumlu Manuel',
    topSpeed: '240 km/s',
    summary: 'Sadece ralli için sıfırdan tasarlanan ortadan motorlu kompozit şasi ve efsanevi 0–100 hızlanma rekorlarıyla Grup B\'nin fütüristik silahı.',
    history: 'Hiçbir yol otomobilinden türetilmeden bütünüyle Grup B kurallarına özel olarak geliştirilen Ford RS200, Ghia tasarımı fiberglas/kevlar gövdesi ve mükemmel ağırlık dağılımı sağlayan ön-konumlu şanzıman mimarisiyle mühendislik harikasıydı. 1986 İsveç Rallisi\'nde podyuma çıkarak potansiyelini gösterdi. Evolution versiyonu 1980\'lerin sonunda Rallycross şampiyonalarında hüküm sürdü ve yıllarca dünyanın en hızlı ivmelenen otomobillerinden biri olarak Guinness Rekorlar Kitabı\'nda yer aldı.',
    achievements: [
      '1986 İsveç Rallisi 3.lük (Kalle Grundel)',
      '1986–1992 Avrupa Rallycross Şampiyonalarında sayısız zafer',
      'Evolution modeliyle 0–100 km/s: 2,8 saniye'
    ]
  },
  {
    id: 'lancia-037',
    name: 'Lancia 037 Rally',
    shortName: 'Lancia 037',
    badge: '037',
    year: 1982,
    years: '1982 – 1986',
    category: 'groupb',
    categoryLabel: 'Grup B',
    series: 'WRC Grup B',
    country: 'İtalya',
    image: 'assets/images/lancia-037.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Lancia_Rally_037.jpg/1280px-Lancia_Rally_037.jpg',
    carousel: false,
    stage: false,
    engine: '2.0L Süperşarjlı Lampredi I4',
    power: '325 HP @ 8.000 d/d',
    torque: '300 Nm',
    weight: '960 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '5 İleri ZF Manuel',
    topSpeed: '220 km/s',
    summary: 'Dört çeker Audi Quattro ordusuna karşı yalnızca arkadan itişle WRC Üreticiler Şampiyonluğu kazanan son efsane.',
    history: 'Abarth, Pininfarina ve Dallara\'nın ortak başyapıtı olan Lancia 037, turbo gecikmesi yaşamamak için Volumex süperşarjlı ortadan motorlu bir düzende tasarlandı. Tüp şasi ve tüy hafifliğindeki kevlar gövdesiyle asfalt etaplarda benzersiz bir çevikliğe sahipti. 1983 yılında Cesare Fiorio\'nun zekice takım stratejileri, Walter Röhrl ve Markku Alén\'in olağanüstü sürüşleriyle Audi Quattro\'yu mağlup ederek Dünya Ralli Şampiyonası\'nı kazanan son arkadan itişli otomobil oldu.',
    achievements: [
      '1983 WRC Üreticiler Dünya Şampiyonluğu',
      '1983 Monte Carlo, Akropolis ve Sanremo Rallisi Zaferleri',
      'Kazanılan son arkadan itişli WRC Markalar Şampiyonluğu'
    ]
  },
  {
    id: 'mitsubishi-evo-vi',
    name: 'Mitsubishi Lancer Evo VI',
    shortName: 'Lancer Evo VI',
    badge: 'EVI',
    year: 1999,
    years: '1999 – 2001',
    category: 'wrc',
    categoryLabel: 'WRC Ralli',
    series: 'WRC Grup A',
    country: 'Japonya',
    image: 'assets/images/mitsubishi-evo-vi.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mitsubishi_Lancer_Evo_VI_WRC.jpg/1280px-Mitsubishi_Lancer_Evo_VI_WRC.jpg',
    carousel: false,
    stage: false,
    engine: '2.0L Turbo 4G63T Sıralı-4',
    power: '300+ HP (WRC)',
    torque: '510 Nm',
    weight: '1.230 kg',
    drivetrain: 'Dört Çeker (AWD)',
    transmission: '6 İleri Xtrac Sıralı',
    topSpeed: '220 km/s',
    summary: 'Tommi Mäkinen ile art arda kazanılan dört WRC pilotlar şampiyonluğunun doruk noktası, dayanıklı 4G63T motorlu ralli makinesi.',
    history: '1999 sezonunda tanıtılan Lancer Evolution VI, soğutma performansını artırmak amacıyla yeniden şekillendirilen agresif ön tamponu, çift katlı arka kanadı ve alüminyum salıncaklarıyla öne çıktı. Efsanevi Fin pilot Tommi Mäkinen, Evo VI direksiyonunda 1999 Dünya Ralli Şampiyonluğu\'nu kazanarak üst üste dört şampiyonluğa imza atan ilk pilot oldu. Özel "Tommi Mäkinen Edition" yol versiyonu ise kırmızı boyası ve beyaz Enkei jantlarıyla koleksiyoncuların gözbebeğidir.',
    achievements: [
      '1999 WRC Pilotlar Dünya Şampiyonluğu (Tommi Mäkinen)',
      '1999 Monte Carlo, İsveç, Yeni Zelanda ve Sanremo Zaferleri',
      'İkonik Tommi Mäkinen Edition (TME) özel serisi'
    ]
  },
  {
    id: 'subaru-22b-sti',
    name: 'Subaru Impreza 22B STi',
    shortName: 'Impreza 22B',
    badge: '22B',
    year: 1998,
    years: '1998',
    category: 'wrc',
    categoryLabel: 'WRC Ralli',
    series: 'WRC Homologasyon Özel Seri',
    country: 'Japonya',
    image: 'assets/images/subaru-22b-sti.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Subaru_Impreza_22B_STi.jpg/1280px-Subaru_Impreza_22B_STi.jpg',
    carousel: false,
    stage: true,
    stageLabel: '06 · IMPREZA 22B',
    driver: 'Colin McRae',
    driverRole: '1995 WRC Şampiyonu',
    engine: '2.2L Turbo EJ22G Boxer-4',
    power: '280 HP (Nominal) / ~300+ HP',
    torque: '363 Nm',
    weight: '1.270 kg',
    drivetrain: 'Simetrik Dört Çeker (DCCD)',
    transmission: '5 İleri Kısa Oran Manuel',
    topSpeed: '250 km/s',
    summary: 'Subaru\'nun 40. yılını ve üst üste 3 WRC markalar şampiyonluğunu kutlamak için ürettiği sadece 424 adetlik mavi-altın kutsal kase.',
    history: '1998 yılında Subaru, WRC\'de üst üste kazandığı üç üreticiler şampiyonluğunun şerefine WRC coupe gövdesini birebir sokağa taşıdı. Peter Stevens tarafından şekillendirilen 80 mm daha geniş çamurlukları, ayarlanabilir arka kanadı, ikonik World Rally Blue rengi ve altın BBS jantlarıyla bir kült objesine dönüştü. Japonya için ayrılan 400 adetlik üretimin tamamı satışa çıktığı ilk 48 saatte tükendi.',
    achievements: [
      '1995–1997 Üst Üste 3 WRC Üreticiler Şampiyonluğu Anısına Üretim',
      'Dünya genelinde sadece 424 adet üretildi',
      'Sürücü Kontrollü Merkez Diferansiyel (DCCD) teknolojisi'
    ]
  },
  {
    id: 'toyota-ae86',
    name: 'Toyota AE86 Sprinter Trueno',
    shortName: 'Toyota AE86',
    badge: '86',
    year: 1983,
    years: '1983 – 1987',
    category: 'jdm',
    categoryLabel: 'JDM İkonları',
    series: 'JTCC / Group A / Touge',
    country: 'Japonya',
    image: 'assets/images/toyota-ae86.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Toyota_Sprinter_Trueno_AE86_GT-Apex.jpg/1280px-Toyota_Sprinter_Trueno_AE86_GT-Apex.jpg',
    carousel: false,
    stage: false,
    engine: '1.6L Atmosferik 4A-GEU DOHC I4',
    power: '130 HP (Yol) / 220 HP (Grup A)',
    torque: '149 Nm',
    weight: '940 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '5 İleri T50 Manuel',
    topSpeed: '195 km/s',
    summary: 'Tüy hafifliği, mükemmel dengesi, devir seven 4A-GE motoru ve Drift Kralı Keiichi Tsuchiya ile ölümsüzleşen JDM ruhu.',
    history: 'Otomobil dünyasında önden çekişe geçişin hızlandığı 1983 yılında Toyota\'nın arkadan itişli hafif coupe geleneğini sürdüren AE86 (Hachi-Roku), kağıt üzerindeki mütevazı beygir gücünü olağanüstü şasi dengesiyle aştı. Japonya Touring Car Şampiyonası (JTCC) ve ralli etaplarındaki başarılarının yanı sıra Drift Kralı Keiichi Tsuchiya\'nın ellerinde drift kültürünün doğuş simgesi haline geldi. Günümüzde de safkan sürüş zevkinin değişmez referansıdır.',
    achievements: [
      '1985 Japonya Touring Car Şampiyonası Sınıf Zaferleri',
      'Modern drift sporunun ve Japon dağ geçidi (Touge) kültürünün ikonu',
      'Yamaha destekli ikonik 16 supaplı 4A-GE motoru'
    ]
  },
  {
    id: 'bmw-m3-e30',
    name: 'BMW M3 E30',
    shortName: 'BMW M3 E30',
    badge: 'E30',
    year: 1987,
    years: '1987 – 1992',
    category: 'dtm',
    categoryLabel: 'DTM & Touring',
    series: 'DTM / WTCC / Rally',
    country: 'Almanya',
    image: 'assets/images/bmw-m3-e30.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/BMW_M3_E30_DTM.jpg/1280px-BMW_M3_E30_DTM.jpg',
    carousel: false,
    stage: false,
    engine: '2.3L–2.5L Atmosferik S14 I4',
    power: '300–380 HP (DTM Evo)',
    torque: '295 Nm',
    weight: '960 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '5/6 İleri Getrag Dog-Leg',
    topSpeed: '285 km/s',
    summary: 'Tüm zamanların en çok yarış kazanan touring otomobili — DTM, ETCC, WTCC ve WRC asfalt etaplarında kırılması güç bir miras.',
    history: 'BMW\'nin yalnızca Grup A homologasyonu için 5.000 adet üretmeyi planladığı E30 M3, gördüğü olağanüstü ilgiyle yaklaşık 18.000 adetlik bir fenomene dönüştü. F1 mühendisliğinden esinlenen S14 dört silindirli motoru, kutu tipi şişkin çamurlukları ve neredeyse 50:50 ağırlık dağılımıyla her pistte zaferden zafere koştu. İlk çıktığı 1987 yılında WTCC, ETCC ve DTM şampiyonluklarını aynı sezonda toplayarak eşi görülmemiş bir üçlü zafer kazandı.',
    achievements: [
      '1987 WTCC, ETCC ve DTM Şampiyonlukları (Tek sezonda üç taç)',
      '1.500\'den fazla resmi yarış zaferi ile tarihin en başarılı touring otomobili',
      '1987 Tour de Corse WRC Asfalt Rallisi Zaferi (Bernard Béguin)'
    ]
  },
  {
    id: 'toyota-gt-one',
    name: 'Toyota GT-One (TS020)',
    shortName: 'Toyota GT-One',
    badge: 'TS2',
    year: 1998,
    years: '1998 – 1999',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: '24 Heures du Mans / GT1',
    country: 'Japonya',
    image: 'assets/images/toyota-gt-one.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Toyota_GT-One_TS020_Goodwood.jpg/1280px-Toyota_GT-One_TS020_Goodwood.jpg',
    carousel: false,
    stage: false,
    engine: '3.6L Twin-Turbo R36V V8',
    power: '600+ HP @ 6.000 d/d',
    torque: '650 Nm',
    weight: '900 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Sıralı',
    topSpeed: '380 km/s (Mulsanne)',
    summary: 'GT1 kurallarının sınırlarını bükerek Le Mans\'a gelen, bagaj yerine yakıt deposu taşıyan göz alıcı Japon aerodinamik şaheseri.',
    history: 'André de Cortanze tarafından tasarlanan Toyota GT-One (TS020), Formula 1 seviyesinde karbon monokok teknolojisini GT1 sınıfına taşıdı. Kurallarda istenen "bir adet bavul sığabilecek bagaj" şartını boş yakıt deposu olarak yorumlayan Toyota mühendisleri, tarihin en zekice homologasyon yorumlarından birine imza attı. 1999 Le Mans 24 Saat\'te bitime yalnızca bir saat kala yaşanan lastik patlaması yüzünden zaferi kaçırsa da 2.lik elde etti ve tüm zamanların en güzel dayanıklılık yarış otomobillerinden biri olarak anılır.',
    achievements: [
      '1999 Le Mans 24 Saat Genel Klasman 2.lik ve Pole Pozisyonu',
      'Mulsanne Düzlüğü\'nde 380 km/s üstü hızlar',
      'Sadece 2 adet yasal yol homologasyon şasisi üretildi'
    ]
  },
  {
    id: 'ford-escort-cosworth',
    name: 'Ford Escort RS Cosworth',
    shortName: 'Escort Cosworth',
    badge: 'COS',
    year: 1992,
    years: '1992 – 1996',
    category: 'wrc',
    categoryLabel: 'WRC Ralli',
    series: 'WRC Grup A',
    country: 'Birleşik Krallık',
    image: 'assets/images/ford-escort-cosworth.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Ford_Escort_RS_Cosworth_WRC.jpg/1280px-Ford_Escort_RS_Cosworth_WRC.jpg',
    carousel: false,
    stage: false,
    engine: '2.0L Turbo Cosworth YBT I4',
    power: '300+ HP (WRC) / 227 HP (Yol)',
    torque: '480 Nm',
    weight: '1.230 kg',
    drivetrain: 'Dört Çeker (AWD)',
    transmission: '7 İleri / 5 İleri Sıralı',
    topSpeed: '235 km/s',
    summary: 'Sierra Cosworth mekanik altyapısını kompakt gövdede buluşturan ve devasa çift katlı balina kuyruğuyla 90\'lara damga vuran ralli klasiği.',
    history: '1992 yılında geliştirilen Escort RS Cosworth, dışarıdan kompakt bir hatchback gibi görünse de aslında kısaltılmış Sierra RS Cosworth dört çeker şasisi üzerine kurulmuştu. Frank Stephenson imzalı ünlü çift katlı arka kanadı hem gerçek aerodinamik yere basma gücü üretiyor hem de aracı anında tanınır kılıyordu. 1993–1996 yılları arasında Monte Carlo, Portekiz ve Sanremo dahil 10 WRC yarış galibiyeti elde etti.',
    achievements: [
      '1994 Monte Carlo Rallisi Zaferi (François Delecour)',
      '1993–1996 yılları arasında 10 WRC zaferi',
      'İkonik Garrett T35 turbo ve çift katlı balina kuyruk kanat'
    ]
  },
  {
    id: 'lancia-delta-integrale',
    name: 'Lancia Delta HF Integrale',
    shortName: 'Delta Integrale',
    badge: 'HF',
    year: 1991,
    years: '1987 – 1993',
    category: 'wrc',
    categoryLabel: 'WRC Ralli',
    series: 'WRC Grup A (Bonus İkon)',
    country: 'İtalya',
    image: 'assets/images/lancia-delta-integrale.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lancia_Delta_HF_Integrale_Evoluzione.jpg/1280px-Lancia_Delta_HF_Integrale_Evoluzione.jpg',
    carousel: false,
    stage: false,
    engine: '2.0L Turbo 16V Lampredi I4',
    power: '300+ HP (Grup A)',
    torque: '430 Nm',
    weight: '1.120 kg',
    drivetrain: 'Dört Çeker (AWD)',
    transmission: '6 İleri Ralli Şanzımanı',
    topSpeed: '220 km/s',
    summary: 'Üst üste 6 WRC Üreticiler Şampiyonluğu ile kırılması imkansıza yakın bir rekora sahip İtalyan ralli kraliçesi.',
    history: 'Grup B\'nin yasaklanmasıyla başlayan Grup A döneminin mutlak hakimi olan Lancia Delta HF Integrale, 1987\'den 1992\'ye kadar kesintisiz altı yıl Dünya Ralli Şampiyonluğu\'nu kimseye bırakmadı. 46 WRC galibiyetiyle ralli tarihinin en başarılı otomobili unvanını halen taşımaktadır.',
    achievements: [
      '1987–1992 Üst Üste 6 WRC Üreticiler Şampiyonluğu',
      'Toplam 46 WRC Yarış Galibiyeti (Tarihi Rekor)'
    ]
  },
  {
    id: 'nissan-r32-gtr',
    name: 'Nissan Skyline GT-R R32',
    shortName: 'Skyline R32',
    badge: 'R32',
    year: 1990,
    years: '1989 – 1994',
    category: 'jdm',
    categoryLabel: 'JDM İkonları',
    series: 'JTCC / Bathurst 1000 (Bonus)',
    country: 'Japonya',
    image: 'assets/images/nissan-r32-gtr.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Nissan_Skyline_GT-R_R32_Group_A.jpg/1280px-Nissan_Skyline_GT-R_R32_Group_A.jpg',
    carousel: false,
    stage: false,
    engine: '2.6L Twin-Turbo RB26DETT I6',
    power: '550–600 HP (Group A)',
    torque: '580 Nm',
    weight: '1.260 kg',
    drivetrain: 'ATTESA E-TS Dört Çeker',
    transmission: '5 İleri Getrag/Holinger',
    topSpeed: '305 km/s',
    summary: 'Avustralya basınından "Godzilla" lakabını alan, Japonya Grup A şampiyonasında 29 yarışın 29\'unu kazanan yenilmez teknoloji harikası.',
    history: 'R32 GT-R, ikiz turbolu RB26DETT sıralı-6 motoru ve elektronik kontrollü ATTESA E-TS dört çeker sistemiyle Japonya\'da çıktığı 29 Grup A yarışının tamamını kazanarak rakipsizliğini ilan etti. Avustralya\'daki Bathurst 1000 yarışlarında Sierra RS500 ve V8 Holden ordusunu geride bırakınca "Godzilla" lakabını kazandı.',
    achievements: [
      'Japonya JTCC\'de 29\'da 29 Galibiyet (1990–1993)',
      '1991 ve 1992 Bathurst 1000 Genel Klasman Zaferi'
    ]
  },
  {
    id: 'porsche-911-gt1',
    name: 'Porsche 911 GT1-98',
    shortName: '911 GT1-98',
    badge: 'GT1',
    year: 1998,
    years: '1996 – 1998',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: '24 Heures du Mans (Bonus)',
    country: 'Almanya',
    image: 'assets/images/porsche-911-gt1.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Porsche_911_GT1-98_Le_Mans.jpg/1280px-Porsche_911_GT1-98_Le_Mans.jpg',
    carousel: false,
    stage: false,
    engine: '3.2L Twin-Turbo Boxer-6',
    power: '550–600 HP',
    torque: '630 Nm',
    weight: '950 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Sıralı',
    topSpeed: '330 km/s',
    summary: 'Porsche\'ye 50. kuruluş yıldönümünde Le Mans 24 Saat\'te tarihi 1. ve 2.liği getiren ortadan motorlu karbon fiber GT1 şaheseri.',
    history: 'Mercedes CLK GTR ve Toyota GT-One karşısında tam karbon monokok gövdeye geçen Porsche 911 GT1-98, 1998 Le Mans 24 Saat\'te kusursuz dayanıklılığıyla Laurent Aïello, Allan McNish ve Stéphane Ortelli\'ye genel klasman zaferini kazandırdı.',
    achievements: [
      '1998 Le Mans 24 Saat Genel Klasman 1. ve 2.lik',
      'Porsche\'nin ilk karbon fiber monokok dayanıklılık otomobili'
    ]
  },
  {
    id: 'mclaren-f1-gtr',
    name: 'McLaren F1 GTR',
    shortName: 'F1 GTR',
    badge: 'F1G',
    year: 1995,
    years: '1995 – 1997',
    category: 'gt1',
    categoryLabel: 'GT1 & Le Mans',
    series: '24 Heures du Mans / BPR (Bonus)',
    country: 'Birleşik Krallık',
    image: 'assets/images/mclaren-f1-gtr.jpg',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/McLaren_F1_GTR_1995_Le_Mans.jpg/1280px-McLaren_F1_GTR_1995_Le_Mans.jpg',
    carousel: false,
    stage: false,
    engine: '6.1L Atmosferik BMW S70/2 V12',
    power: '600 HP (Kısıtlayıcı İle)',
    torque: '651 Nm',
    weight: '1.012 kg',
    drivetrain: 'Arkadan İtiş (RWD)',
    transmission: '6 İleri Manuel',
    topSpeed: '370+ km/s',
    summary: 'Yarışmak için tasarlanmamış bir yol süper otomobilinden doğup ilk denemesinde 1995 Le Mans 24 Saat\'i kazanan modern efsane.',
    history: 'Gordon Murray\'nin safkan yol otomobili olarak tasarladığı McLaren F1, müşteri takımlarının yoğun ısrarı üzerine yarış versiyonu GTR\'a dönüştürüldü. 1995 Le Mans 24 Saat\'te ilk beşte tam dört adet McLaren F1 GTR yer alarak tarihe eşi benzeri görülmemiş bir ilk zafer yazdı.',
    achievements: [
      '1995 Le Mans 24 Saat Genel Klasman 1., 3., 4. ve 5.lik',
      '1995 ve 1996 BPR Global GT Şampiyonluğu'
    ]
  }
];

const BOOK_CHAPTERS = [
  {
    chapter: 'BÖLÜM 01 · 1982 – 1986',
    title: 'Grup B: Kuralsızlığın Altın Çağı',
    text: 'Ralli dünyasının en cesur ve en vahşi dönemi. Üreticilerin yalnızca 200 adetlik homologasyon izniyle 600 beygire ulaşan alev kusan canavarlar yarattığı, toprak etaplarda fizik kurallarının zorlandığı unutulmaz beş yıl.',
    image: 'assets/images/audi-quattro-s1-e2.jpg',
    caption: 'Şekil 1.1 — Audi Sport Quattro S1 E2, 1985',
    pageNum: 'Sayfa 01 / 08',
    vehicleId: 'audi-quattro-s1-e2'
  },
  {
    chapter: 'BÖLÜM 02 · 1983',
    title: 'İtalyan Zarafeti ve Arkadan İtişin Son Zaferi',
    text: 'Dört çeker ordusunun doğuşuna karşı süperşarjlı hafif şasiyle direnen Lancia 037, Cesare Fiorio\'nun zekice stratejileriyle 1983\'te tarihe geçen son arkadan itişli WRC Markalar Şampiyonluğu\'nu kazandı.',
    image: 'assets/images/lancia-037.jpg',
    caption: 'Şekil 2.1 — Lancia 037 Rally, 1983',
    pageNum: 'Sayfa 02 / 08',
    vehicleId: 'lancia-037'
  },
  {
    chapter: 'BÖLÜM 03 · 1987 – 1993',
    title: 'DTM: Kapı Kapıya Touring Savaşları',
    text: 'BMW M3 E30 ile Mercedes-Benz 190E Evo II arasındaki acımasız kerb savaşları, rüzgar tünelinde doğan dev kanatlar ve 9.500 d/d çığlık atan atmosferik motorlarla touring tarihinin altın dönemi.',
    image: 'assets/images/mercedes-190e-evo2.jpg',
    caption: 'Şekil 3.1 — Mercedes-Benz 190E 2.5-16 Evo II',
    pageNum: 'Sayfa 03 / 08',
    vehicleId: 'mercedes-190e-evo2'
  },
  {
    chapter: 'BÖLÜM 04 · 1991',
    title: 'Le Mans\'ta Dört Rotorlu Çığlık',
    text: 'Pistonsuz R26B Wankel motorunun 24 saat boyunca kesintisiz yankılandığı 1991 Le Mans gecesi. Turuncu-yeşil Mazda 787B, Japonya\'nın ilk genel klasman zaferini tarihe altın harflerle yazdı.',
    image: 'assets/images/mazda-787b.jpg',
    caption: 'Şekil 4.1 — Mazda 787B (#55), 1991',
    pageNum: 'Sayfa 04 / 08',
    vehicleId: 'mazda-787b'
  },
  {
    chapter: 'BÖLÜM 05 · 1992 – 1999',
    title: 'Japon Ralli ve Grup A Hükümranlığı',
    text: 'Subaru Impreza 22B STi, Mitsubishi Lancer Evo VI ve Toyota Celica GT-Four ST205\'in Avrupa dağ geçitlerinde yarattığı efsanevi mavi, kırmızı ve beyaz düellolar.',
    image: 'assets/images/subaru-22b-sti.jpg',
    caption: 'Şekil 5.1 — Subaru Impreza 22B STi, 1998',
    pageNum: 'Sayfa 05 / 08',
    vehicleId: 'subaru-22b-sti'
  },
  {
    chapter: 'BÖLÜM 06 · 1997 – 1999',
    title: 'GT1 Çılgınlığı: Sokağa İnen Prototipler',
    text: 'Mercedes-Benz CLK GTR, Toyota GT-One TS020 ve Porsche 911 GT1\'in homologasyon kurallarını sonuna kadar zorlayarak gerçek Le Mans prototiplerini caddeye çıkardığı akılalmaz dönem.',
    image: 'assets/images/mercedes-clk-gtr.jpg',
    caption: 'Şekil 6.1 — Mercedes-Benz CLK GTR, 1997',
    pageNum: 'Sayfa 06 / 08',
    vehicleId: 'mercedes-clk-gtr'
  },
  {
    chapter: 'BÖLÜM 07 · 1996 – 2003',
    title: 'Amerikan Kas Gücü Avrupa Pistlerinde',
    text: 'Dodge Viper GTS-R, 8.0 litrelik devasa V10 motorunu Fransız Oreca ekibinin dayanıklılık disipliniyle birleştirerek üç yıl üst üste Le Mans sınıf zaferini elde etti.',
    image: 'assets/images/dodge-viper-gts-r.jpg',
    caption: 'Şekil 7.1 — Dodge Viper GTS-R, 1999',
    pageNum: 'Sayfa 07 / 08',
    vehicleId: 'dodge-viper-gts-r'
  },
  {
    chapter: 'BÖLÜM 08 · 2001 – 2005',
    title: 'E46 M3 GTR ve Modern Kültür İkonu',
    text: 'P60B40 V8 yarış motorunun düz dişli şanzıman sesiyle birleştiği ALMS ve Nürburgring 24 Saat zaferleri. Hem pistte hem de otomobil kültüründe ölümsüzleşen son büyük homologasyon efsanesi.',
    image: 'assets/images/bmw-e46-m3-gtr.jpg',
    caption: 'Şekil 8.1 — BMW E46 M3 GTR, 2001',
    pageNum: 'Sayfa 08 / 08',
    vehicleId: 'bmw-e46-m3-gtr'
  }
];

const CHANGELOG_VERSIONS = [
  {
    version: 'v0.1.0',
    date: '2026-12-26',
    title: 'Proje İskeleti ve Dosya Mimarisi',
    highlights: [
      'Ayrıştırılmış klasör yapısı oluşturuldu: `index.html`, `html/`, `css/`, `js/`, `assets/`.',
      'Bootstrap 5 ızgara sistemi ve Google Fonts (Barlow Condensed, Playfair Display, Inter) entegre edildi.',
      'Özel SVG marka logosu (`assets/logo.svg`) ve koyu karbon tasarım tokenları tanımlandı.'
    ]
  },
  {
    version: 'v0.2.0',
    date: '2026-12-26',
    title: '1. Satır: Menü (4+Logo+4) ve 8 Görselli Progress Bar Karosel',
    highlights: [
      'Ortada logo, sağda ve solda 4\'er adet navigasyon butonu bulunan responsive sabit üst menü kodlandı.',
      'Mobil ekranlar için tam ekran kayar menü çekmecesi eklendi.',
      '8 efsanevi aracı (E46 M3 GTR, Viper GTS-R, CLK GTR, Quattro S1 E2, Celica GT-Four ST205, 190E Evo II, Sierra RS500, Mazda 787B) sunan karosel eklendi.',
      'Ok tuşları yerine 8 adet animasyonlu ve tıklanabilir progress bar navigation sistemi geliştirildi.'
    ]
  },
  {
    version: 'v0.3.0',
    date: '2026-12-26',
    title: '2–4. Satırlar: Garaj Filtre Izgarası, Pist Sahnesi ve Editoryal Vitrin',
    highlights: [
      '2. satırda solda 1 ana buton, sağda 5 kategori butonu ile dinamik filtrelenebilir 20 araçlık kare ikon ızgarası ve View All butonu eklendi.',
      '3. satırda Nürburgring pist arkaplanı, solda yarış pilotu portresi, sağda araç görseli, Explore butonu ve 6 araçlık geçiş butonları oluşturuldu.',
      '4. satırda solda büyük kare (1:1) editoryal görsel, sağda başlık, tarihçe özeti, teknik değerler ve View butonu tasarlandı.'
    ]
  },
  {
    version: 'v0.4.0',
    date: '2026-12-26',
    title: '5. Satır: İnteraktif 3D Sayfa Çevirmeli Tarihçe Kitabı',
    highlights: [
      'CSS 3D `rotateY` perspektif animasyonlu açık cilt kitap bileşeni (`css/book.css`, `js/book.js`) geliştirildi.',
      'Sol sayfada bölüm metni, alt alta Learn More ve View All butonları arasına ince yatay çizgi yerleştirildi.',
      'Sağ sayfada eşleşen arşiv görseli, altyazı ve kitap dışında sağ/sol ok tuşlarıyla 8 bölüm arası geçiş sağlandı.'
    ]
  },
  {
    version: 'v0.5.0',
    date: '2026-12-26',
    title: '6–8. Satırlar: Oynatılabilir Pist Filmi, Paddock Kulübü ve Footer',
    highlights: [
      '6. satırda üst boşluk ve ince yatay çizgi altında 2.5:1 geniş ekran oynatılabilir HTML5 sinema oynatıcısı (`js/video-player.js`) ve telemetri HUD eklendi.',
      'İsteğe bağlı Web Audio motor ambiyans sentezi, oynat/duraklat, zaman çubuğu ve başa sarma kontrolleri geliştirildi.',
      '7. satırda ortalanmış logo, yan yana isim/e-posta alanları ve Join butonu doğrulamalı olarak eklendi.',
      '8. satırda dairesel sosyal medya ikonları, alt menü linkleri, © 2026 telif metni ve Designed by Tuna Demir imzası tamamlandı.'
    ]
  },
  {
    version: 'v1.0.0',
    date: '2026-12-26',
    title: 'Alt Sayfalar, 20 Araçlık Tam Veritabanı ve GitHub Yayını',
    highlights: [
      'Alt sayfalar (`html/araclar.html`, `html/detay.html`, `html/tarihce.html`, `html/surumler.html`) oluşturuldu.',
      '16 kullanıcı talebi + 4 bonus motorsporları ikonu için tam Türkçe teknik özellik ve tarihçe kayıtları tamamlandı.',
      'Tüm ekran boyutları için responsive düzenlemeler (`css/responsive.css`) doğrulandı ve GitHub sürüm etiketleriyle yayınlandı.'
    ]
  }
];

/* Helper: Safe asset path resolver for root vs /html/ subpages */
function resolveAsset(path) {
  const inSubdir = window.location.pathname.replace(/\\/g, '/').includes('/html/');
  return inSubdir ? '../' + path : path;
}

function resolvePage(pagePath) {
  const inSubdir = window.location.pathname.replace(/\\/g, '/').includes('/html/');
  if (inSubdir) {
    return pagePath.replace(/^html\//, '');
  }
  return pagePath;
}

function imgErrorHandler(el, fallbackUrl) {
  if (!el.dataset.triedFallback && fallbackUrl) {
    el.dataset.triedFallback = '1';
    el.src = fallbackUrl;
  } else {
    el.style.objectFit = 'contain';
    el.style.padding = '1.5rem';
    el.src = resolveAsset('assets/logo.svg');
  }
}
