// Betiklerin gösterdiği bütün kelimeler, Türkçe. Metni burada değiştirin, sitede de değişir. Soldaki adlara dokunmayın.
// Kelimesi kelimesine çeviri değil: her espri, Türkçede aynı etkiyi yapan karşılığıyla yazıldı.
const TXT={
 skip:'Girişi geç ↗',
 copied:'Adres kopyalandı ✓',
 book:{
  title:'Size uygun <strong>bir saat bulalım</strong>',close:'Kapat',
  what:'Nasıl yardımcı olayım?',day:'Hangi gün?',part:'Günün hangi vakti?',any:'Fark etmez',
  things:{lesson:'Kendim için İngilizce',child:'Çocuğum için İngilizce',work:'İş için İngilizce',talk:'Özgüvenli konuşma',site:'Web sitesi'},
  parts:{morning:'Sabah',afternoon:'Öğleden sonra',evening:'Akşam'},
  preview:'Mesajınız hazır',
  send:'WhatsApp’tan gönder',small:'WhatsApp açılır, mesajınız hazır olarak karşınıza gelir. Gönder’e basın, size cevap yazayım, saati birlikte belirleyelim.',mail:'E-posta ile gönder',
  subject:'Randevu talebi',
  hello:{lesson:'Merhaba Ahmed Hocam! İlk İngilizce dersim için yazıyorum.',child:'Merhaba Ahmed Hocam! Çocuğumun ilk İngilizce dersi için yazıyorum.',work:'Merhaba Ahmed Hocam! İş İngilizcesi dersleri için yazıyorum.',talk:'Merhaba Ahmed Hocam! Özgüvenli konuşma dersleri için yazıyorum.',site:'Merhaba Ahmed Bey! Bir web sitesi yaptırmak istiyorum.'},
  when:{both:'{day}, {part} bana uyar.',day:'{day} bana uyar.',part:'Gün fark etmez, {part} bana uyar.',any:'Her gün bana uyar.',none:'Ne zaman müsaitsiniz?'},
  partsIn:{morning:'sabah',afternoon:'öğleden sonra',evening:'akşam'},
  site:'Adım {name}, mesleğim {job}. “{look}” tarzını beğendim.'
 },
 kit:{
  tabs:{talk:'İngilizce',speak:'Konuşma',site:'Siteniz'},
  book:'Ders istiyorum',next:'Sıradaki',then:{talk:'Sırada: İngilizce',speak:'Sırada: konuşma',site:'Sırada: siteniz'},again:'Bir tur daha',
  which:'Siz hangisini söylerdiniz?',first:'Hadi, kimse bakmıyor. Bir tek ben.',
  talk:[
   {s:'Toplantı bitmek bilmiyor. Yanınızdakine fısıldıyorsunuz:',o:['I’m boring.','I’m bored.'],r:1,y:'Aynen. Sıkıcı olan toplantı, <strong>siz sadece mahsur kaldınız.</strong>',n:'Dikkat! <strong>Az önce “Ben sıkıcıyım” dediniz.</strong>'},
   {s:'Arkadaşınız geç kaldı. Ona yazıyorsunuz:',o:['I’m waiting for you.','I’m waiting you.'],r:0,y:'Doğru. O hâlâ yok, <strong>ama İngilizceniz tam zamanında geldi.</strong>',n:'Çok yakın! “Wait” yanında hep “for” ister. <strong>O da yalnız beklemeyi sevmiyor.</strong>'},
   {s:'Kuzeniniz bir doktorla evlendi:',o:['She married with a doctor.','She married a doctor.'],r:1,y:'Doğru. <strong>Nikâha iki kişi yeter.</strong>',n:'Böyle deyince, <strong>nikâhta yanlarında bir de doktor varmış gibi oluyor.</strong>'},
   {s:'Birinin fotoğrafınızı çekmesini istiyorsunuz:',o:['Can you take our photo?','Can you pull our photo?'],r:0,y:'Doğru. <strong>Şimdi gülümseyin.</strong>',n:'“Pull” deyince fotoğrafı <strong>elinizden çekip alır.</strong> Doğrusu “take”.'},
   {s:'Telefon görüşmesini bitirmeniz gerekiyor:',o:['I have to close the phone.','I have to hang up.'],r:1,y:'Güzel. İngilizcede telefon kapatılmaz, <strong>asılır. Duvar telefonu günlerinden kalma.</strong>',n:'Kapı kapanır, dükkân kapanır. <strong>Telefon ise “asılır”: hang up.</strong>'},
   {s:'Biri soruyor: “How are you?”',o:['I’m fine, thank you, and you?','Good, you?'],r:1,y:'İşte bu. <strong>İnsan gibi.</strong>',n:'Doğru, <strong>1987’den kalma bir ders kitabıysanız.</strong>'},
   {s:'Arkadaşınız yeni saç kesimini gösteriyor. Felaket:',o:['It’s very bad.','It’s… interesting.'],r:1,y:'Tam isabet. <strong>“Interesting” onlarda kibarca “kaç” demek.</strong>',n:'Dürüstsünüz. <strong>Bir arkadaşınız eksildi.</strong>'}
  ],
  score:['Sıfır. Açıkçası <strong>bu da bir yetenek.</strong> Değerlendirelim.','Üçte bir. Güzel. <strong>Nereden başlayacağımızı artık biliyoruz.</strong>','Üçte iki. Üçüncüsü de <strong>benim ekmek param.</strong>','Üçte üç. <strong>İngilizcenizin kötü olduğunu kim söyledi?</strong>'],
  small:'Sözünüzü zayıflatan kelimelere dokunun.',nervous:['Çoğumuz bir şeyi böyle isteriz.','Şimdi fiyatınızı söyleyin.','Sonuncusu. Bu sizinle ilgili.'],
  keep:['O kalsın. Bütün yükü o taşıyor.','Ona dokunmayın. O sizsiniz.'],
  speak:[
   {t:[['Şey,',1],['kusura bakmayın,',1],['yani',1],['belki',1],['toplantıyı ertelemeliyiz,',0],['size de uyarsa?',1]],done:'Aynı kişi. Aynı söz. <strong>Ama şimdi dinliyorlar.</strong>'},
   {t:[['Yani,',1],['fiyatım 500,',0],['ama bir şeyler yaparız,',1],['pardon.',1]],done:'Ve sonra susun. <strong>Zor olan kısım bu.</strong>'},
   {t:[['Emin değilim ama',1],['sanırım',1],['bunu yapabilirim,',0],['herhâlde.',1]],done:'Şimdi yüksek sesle söyleyin. <strong>Bekliyorum.</strong>'}
  ],
  type:'Adınızı yazın, siteye dönüşmesini izleyin.',sentence:'Adım {name}, mesleğim {job}.',name:'adınız',blank:'Adınız Burada',
  another:'Başka bir tarz',mine:'Ben de istiyorum',stays:'Adınız, siz gönderene kadar bu sayfada kalır.',
  start:'Önce adınızı yazın. <strong>Şaşırmış gibi yapacağım.</strong>',suits:'Maşallah. <strong>Çok yakıştı.</strong>',
  frame:'{name} için örnek site',nav:['İşler','Hakkımda','İletişim'],today:'Bugün buradayım',
  looks:[['Gece Yarısı','Geç gelir, <strong>ama herkes onu bekler.</strong>'],['Afiş','Bunun <strong>mikrofona ihtiyacı yok.</strong>'],['Kâğıt','Bu, <strong>mis gibi kahve</strong> kokuyor.'],['Ağırbaşlı','Bu, kullanım koşullarını okur. <strong>Sonuna kadar.</strong>'],['Sinyal','Bu, mesajınıza <strong>siz göndermeden cevap verir.</strong>']],
  jobs:[['doktorluk','Doktor','Önce dinlerim, sonra iyileştiririm.','Randevu alın'],['avukatlık','Avukat','Kimse sakin değilken sakin.','Bana yazın'],['danışmanlık','Danışman','Herkesin kaçındığı soruyu ben sorarım.','Konuşalım'],['mimarlık','Mimar','Ferahlık, ışık, fazlası yok.','Projeleri görün'],['fotoğrafçılık','Fotoğrafçı','Orada olmalıydınız. Ben oradaydım.','Fotoğrafları görün'],['şeflik','Şef','Aç gelin, gerisini bize bırakın.','Masa ayırtın'],['öğretmenlik','Öğretmen','On yıl sonra bile hatırlayacağınız ders.','Derse katılın'],['başka bir şey','Merhaba','Bu adı unutmayacaksınız.','Merhaba deyin']],
  all:'Bir ders, biraz özgüven ve bir site. <strong>İki dakikada.</strong> Tam bir saatte neler yaparız, düşünün.'
 },
 home:{
  touch:'Cama dokunun',hold:'Bırakmayın…',missed:'Az kalmıştı. Biraz daha basılı tutun.',
  sites:'Öne çıkan siteler',live:'Siteye gidin ↗',liveLabel:'{name}, siteyi ziyaret edin (yeni sekmede açılır)',seeLabel:'{name}, {status}, ayrıntıları görün',
  details:'Ayrıntılar',detailsLabel:'{name} hakkında ayrıntılar',tap:', ziyaret için dokunun',click:', ziyaret için tıklayın',
  swipe:'Kaydırın',drag:'Sürükleyin',tapVisit:'Ziyaret için dokunun',clickVisit:'Ziyaret için tıklayın',inside:'İçeridesiniz.',turn:'Sıra sizde.',
  shot:'{name} ana sayfası',visit:'Siteye gidin ↗',clickCard:' · Ziyaret için tıklayın',
  projects:[
   ['Yayında','Türkiye’de okumak mı, yoksa <strong>uçak kullanmayı</strong> öğrenmek mi? Öğrenciler burada seçeneklerine bakıyor, mesleki kursları inceliyor, pilot eğitimine giden yolu buluyor. Hepsini dönen bir dünya ve havaalanındaki gibi bir uçuş panosuyla birleştirdim.'],
   ['Yenileme konsepti','Koltuğunuzdan kalkmadan <strong>bir tamirhaneye girdiniz mi hiç</strong>? Sayfayı kaydırdıkça sokaktan kapıya, oradan liftteki arabaya yürüyorsunuz. Brooklyn’deki bir aile işletmesi için hazırladığım yeni site fikri. Resmî siteleri değil, film de yapay zekâ ürünü.'],
   ['Kafe konsepti','Bir site size <strong>kahvenin kokusunu</strong> duyurabilir mi? Midtown’daki bir espresso bar için tek sayfalık konsept: menü, hikâye ve yol tarifi, hepsi sıcak kahve tonlarında. Ürün görselleri temsilî.'],
   ['Yapım aşamasında','<strong>İç huzur</strong> mu, döner tekme mi? Su kenarında yoga ya da dojoda dövüş sanatları, siz seçin. Ekranı ikiye böldüm, tempoyu seçiminiz belirliyor: sakin bir yürüyüş ya da meşalelerle aydınlanan bir salona iniş. Hocayla ilgili bölümler henüz eklenmedi.']
  ]
 },
 about:{
  play:'▶ Arkanıza yaslanın, gerisi bende',pause:'Ⅱ Durdur',
  profiles:[
   ['Web tasarımcısı','Sitenize giren, <strong>çıkmadan önce ne yapsın</strong>? Arasın mı, randevu mu alsın, satın mı alsın? Sayfayı <strong>bunun</strong> üzerine kuruyorum. Logoyu büyütme işini sonra konuşuruz.'],
   ['Yazılım ekibi yöneticisi','Ekibiniz <strong>bir karara mı takıldı</strong>, yoksa o kararın dokuzuncu toplantısında mı? Istanbul Consulting Group’ta (ICG) yazılım ekibini yönetiyor ve yazılım mühendisliği okuyorum. <strong>Seçenekleri tartmanıza</strong> ve <strong>sıradaki adımı planlamanıza</strong> yardımcı olabilirim.'],
   ['İngilizce öğretmeni','Hangi <strong>konuşmayı erteleyip duruyorsunuz</strong>? Onu getirin. İngilizce size kelimeleri verir, ben de <strong>onları kullanmayı</strong> öğretirim. Neredeyse on yıldır, beş yaşındaki çocuklardan iş insanlarına kadar herkese.'],
   ['Fotoğrafçı','<strong>Profil fotoğrafınız</strong> sizin hakkınızda ne söylüyor? İnsanlar onu çoğu zaman <strong>tek kelime okumadan</strong> görür. Düğün fotoğrafından kırpılmışsa, konuşmamız lazım.']
  ],
  skills:[
   ['Web tasarımı','Sayfa yapısı','Görsel tasarım','Etkileşim tasarımı','Geliştirme'],
   ['Teknoloji','Yazılım mühendisliği','Ekip yönetimi','Yapay zekâ iş akışları','Yapay zekâ eğitimi'],
   ['Koçluk','İngilizce konuşma','İş İngilizcesi','Özgüvenli konuşma','Satış görüşmeleri'],
   ['Fotoğraf','Portre','Işık','Kompozisyon','Görsel anlatım']
  ]
 },
 play:{
  hold:'Sıkı tutunun.',
  fall:['Gözünüzü kırpmayın.','Kırptınız.','Kıpırdamayın.','Şimdi çenenizi gevşetin.','Gevşettiniz, <strong>değil mi?</strong>','Halkayı izleyin.','Daha küçük.','Daha küçük.','Uyanın.','<strong>Rengi</strong> söyleyin.<br>Kelimeyi değil.','Kırmızı','Mavi','Sarı','Yeşil','Kelimeyi okudunuz.<br><strong>Herkes okur.</strong>','Peki yazı ne zaman<br><strong>turuncu oldu?</strong>','Daha derine.','Önünüzde ne mi var?<br><strong>Alt tarafı bir cam.</strong>','Elinizi cama koyun.','Gözünüzü ayıramadınız.<br><strong>Onlar da ayıramayacak.</strong>'],
  dont:'<strong>Beni dürtmeyin.</strong>',
  pokes:['Yazılım mühendisliği okuyorum, düştüğüm hâle bakın.','Sizi duymazdan gelmiyorum. Çekmiyor.','Sınır koydum. Üstüne tıkladınız.','Bir daha dürterseniz sizi aile WhatsApp grubuna eklerim.','Beş kez dürttünüz, bir mesaj bile atmadınız. <a href="#play">Bari oyunumu oynayın →</a>'],
  feed:'Kara deliği besleyin: ',six:'Altısını da yuttu. <a href="#play">Şimdi bir tane yapmayı deneyin →</a>',
  junk:[['Çerez uyarısı','Herkes “Kabul et”e bastı. <strong>Neyi kabul ettiğini bilen yok.</strong>'],['Açılır pencere','E-postanızı istedi, <strong>daha selam bile vermeden.</strong>'],['Kendi çalan müzik','Gece üçte <strong>bütün evi uyandırdı.</strong>'],['Örnek metin','Üç yıl yayında kaldı. <strong>Fark eden olmadı.</strong>'],['El sıkışma fotoğrafı','O iki adam <strong>hiç tanışmadı.</strong>'],['Comic Sans','En son <strong>bir mezar taşında</strong> görüldü.'],['Yavaş yükleme','Açılana kadar müşteri <strong>dede oldu.</strong>'],['Sohbet botu','“Sizi anlayamadım.” <strong>Şimdi anladı.</strong>'],['12 yazı tipi','<strong>Fidye notları</strong> bile daha düzenli.'],['Daha büyük logo','Müşteri ağladı. <strong>Delik ağlamadı.</strong>'],['“Robot değilim”','İnsan mısınız diye sordu. <strong>Deliğin umurunda değil.</strong>'],['Hata 404','Sayfa bulunamadı. <strong>Artık hiç bulunamaz.</strong>']],
  names:['Alt bilgi','İletişim formu','Yorumlar','Galeri','Fiyatlar','Hakkımızda','Büyük vaat','Menü','Daha büyük logo','Bülten','Çerez uyarısı','Karanlık mod','Daha da büyük logo','Canlı sohbet','Açılır pencere (pardon)','Konfeti','Kimsenin okumadığı SSS','Gizli sayfa','Apartman boyu logo','Sürpriz yumurta'],
  lines:{2:'İki bölüm. <strong>Başkası olsa faturayı kesmişti.</strong>',4:'Müşteri: “<strong>Logoyu biraz büyütelim</strong>.” Sayfada logodan başka bir şey yok.',7:'Müşteri: “Bunu yeğenim de yapar.” <strong>Peki nerede bu yeğen?</strong>',10:'On. <strong>Tamam, yanılmışım.</strong> Ekran görüntüsü almayın.',14:'son_son_gerçekten_son_v2. <strong>Son olmadığını ikimiz de biliyoruz.</strong>',19:'Patronunuz sizi toplantıda sanıyor. <strong>Benimki de beni.</strong>',25:'<strong>Bütün spor salonu üyeliklerimden</strong> daha uzun dayandınız.',35:'Evinize gidin. <strong>Kilidi değiştirmişler.</strong>'},
  cheers:['Cetvelle çizilmiş gibi.','Sinir bozacak kadar iyi.','Matematik hocanız bunu görmeliydi.','Tasarımcı ağlıyor. O tasarımcı benim.','Konuşacak kimseniz yok mu?'],
  best:['Rekorunuz: {n}. Yazık.','Rekorunuz: {n}. Acemi şansı.'],drop:'Bölümü bırakın',over:'Tekrar oynayın',aim:'<strong>Bırakmak</strong> için dokunun. Düz tutun.',
  sections:'{n} bölüm',one:'1 bölüm',record:'Yeni rekor! ',
  ends:['Pazartesi başladığım diyet kadar dayandı.','“Bende çalışıyordu.” Yazılımın en ünlü yalanı.','10’a ramak kalmıştı. Sizi hep iyi hatırlayacağız.','10’u yaptınız. Yanılmışım. Aramızda kalsın.','Tam çalışacaktı. Başımız sağ olsun.','İnanılmaz. Kimse size inanmayacak. Zaten soran da olmadı.'],
  real:'Peki gerçek sitenizi kim yapacak? <strong>Siz değil, onu gördük.</strong>',boss:'Ben <strong>müdürüm</strong>. Bir şeyleri, bozulana kadar parmakla gösteririm.',
  replies:['Evet.','Size henüz göz kırpmadı. Ben olsam hayra yorardım.','O adamdan bir daha haber alamadım, o yüzden soramıyorum.','İki kez soran ilk kişi sizsiniz.','Sesinizi alçaltın.'],askAgain:'Tekrar sorun'
 }
}
