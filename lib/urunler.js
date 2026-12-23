// Hazır gıda ürün listesi (raf fotoğraflarından). [marka, ürün, gramaj]
// Gramaj sadece etikette/raf kartında okunabilenlerde yazılı; diğerlerinde boş.
window.HAZIR_URUNLER=[
// --- Yörükoğlu
['Yörükoğlu','Doğal Süt','1 L'],['Yörükoğlu','Doğal Süt Yarım Yağlı','1 L'],['Yörükoğlu','Kakaolu Süt','180 ml'],['Yörükoğlu','Çilekli Süt','180 ml'],['Yörükoğlu','Süt','180 ml'],
['Yörükoğlu','Süzme Yoğurt','850 g'],['Yörükoğlu','Yarım Yağlı Yoğurt','2 kg'],['Yörükoğlu','Doğal Yoğurt',''],['Yörükoğlu','Süzme Peynir','900 g'],['Yörükoğlu','Süzme Peynir','450 g'],
['Yörükoğlu','Tam Yağlı Taze Beyaz Peynir',''],['Yörükoğlu','Taze Peynir',''],['Yörükoğlu','Labne',''],['Yörükoğlu','Lor Peyniri',''],['Yörükoğlu','Krem Peynir',''],['Yörükoğlu','Cheddy Krem Peynir',''],
['Yörükoğlu','Kaşar Peyniri','600 g'],['Yörükoğlu','Kaşar Peyniri','1 kg'],['Yörükoğlu','Tost Kaşar','1 kg'],['Yörükoğlu','Tereyağı','1 kg'],['Yörükoğlu','Ayran',''],['Yörükoğlu','Mixo','125 g'],['Yörükoğlu','Dil Peyniri',''],['Yörükoğlu','Çeçil Peyniri',''],['Yörükoğlu','Örgü Peyniri',''],
// --- Sütaş
['Sütaş','Süt','1 L'],['Sütaş','Laktozsuz Süt','1 L'],['Sütaş','Çikolatalı Süt',''],['Sütaş','Çilekli Süt',''],['Sütaş','Kefir','1 L'],['Sütaş','Orman Meyveli Kefir','1 L'],['Sütaş','Ayran',''],
['Sütaş','Kaymaklı Yoğurt',''],['Sütaş','Kaymaksız Yoğurt','3 kg'],['Sütaş','Meyveli Yoğurt',''],['Sütaş','Beyaz Peynir Tam Yağlı',''],['Sütaş','Olgunlaştırılmış Tam Yağlı Beyaz Peynir',''],
['Sütaş','Süzme Peynir',''],['Sütaş','Labne',''],['Sütaş','Organik Labne',''],['Sütaş','Krem Peynir',''],['Sütaş','Üçgen Peynir',''],['Sütaş','Kaşar Peyniri','600 g'],['Sütaş','Tereyağı',''],['Sütaş','Çeçil Peyniri',''],['Sütaş','Örgü Peyniri',''],['Sütaş','Minimix',''],['Sütaş','Latte','1 L'],
// --- Pınar
['Pınar','Süt Nesilden Nesile','1 L'],['Pınar','Organik Süt','1 L'],['Pınar','Organik Laktozsuz Süt','1 L'],['Pınar','Denge Laktozsuz Süt',''],['Pınar','Çocuk Devam Sütü',''],['Pınar','Kido Çilekli Süt',''],['Pınar','Kido Muzlu Süt',''],
['Pınar','Labne','400 g'],['Pınar','Beyaz Peynir',''],['Pınar','Kahvaltı Keyfi Beyaz Peynir',''],['Pınar','Süzme Peynir Avantajlı Paket','1 kg'],['Pınar','Protein Süzme Peynir',''],['Pınar','Tereyağı',''],['Pınar','Taze Kaşar',''],
['Pınar','Aç Bitir Hindi Salam','60 g'],['Pınar','Gurme Hindi Füme',''],['Pınar','Gurme Hindi Jambon',''],['Pınar','Uzun Dana Sosis',''],['Pınar','Kokteyl Sosis',''],['Pınar','Hot Dog Dana Sosis',''],['Pınar','Füme Sosis',''],['Pınar','Catering Sosis',''],
['Pınar','Doyum Sucuk',''],['Pınar','Doyum Hindi Salam','500 g'],['Pınar','Mangal Keyfi Sucuk',''],['Pınar','Hindi Fıstıklı Salam','50 g'],['Pınar','Pratik Dilimli Sucuk',''],
// --- İçim
['İçim','Doğal Süt','1 L'],['İçim','Rahat Laktozsuz Süt','1 L'],['İçim','Çocuk Devam Sütü',''],['İçim','İçimino Süt',''],['İçim','Kefir',''],['İçim','Rahat Kefir',''],['İçim','Ayran',''],
['İçim','Kaymaksız Doğal Yoğurt',''],['İçim','Kaymaklı Doğal Yoğurt',''],['İçim','Beyaz Peynir Tam Yağlı',''],['İçim','Süzme Peynir','900 g'],['İçim','Labne',''],['İçim','Taze Peynir',''],['İçim','Krem Peynir',''],['İçim','Kaşar Peyniri',''],['İçim','Tost Peyniri',''],['İçim','Cream',''],
// --- Eker
['Eker','Süzme Yoğurt','500 g'],['Eker','Süzme Yoğurt','900 g'],['Eker','Çırpılmış Yoğurt','850 g'],['Eker','Yoğurt',''],['Eker','Doğal Yoğurt',''],['Eker','Kaymaklı Tava Yoğurt',''],['Eker','Probiyotik Yoğurt','4x100 g'],['Eker','Meyveli Yoğurt',''],
['Eker','Kefir Sade',''],['Eker','Çilekli Kefir',''],['Eker','Orman Meyveli Kefir',''],['Eker','Laktozsuz Kefir',''],['Eker','Ayran',''],['Eker','Kaşar Peyniri','600 g'],['Eker','Labne',''],['Eker','Sütlaç',''],['Eker','Tatlı Çeşitleri',''],
// --- Ekici
['Ekici','Lokum Kıvamında Beyaz Peynir',''],['Ekici','Klasik Beyaz Peynir',''],['Ekici','Süzme Peynir',''],['Ekici','Peynir Çubukları',''],['Ekici','Top Peynirim',''],['Ekici','Lor Peyniri',''],['Ekici','Taze Kaşar',''],['Ekici','Örgü Peyniri',''],
// --- Muratbey
['Muratbey','Misto',''],['Muratbey','Sürmeli Beyaz Peynir',''],['Muratbey','Burgu',''],['Muratbey','Topi',''],['Muratbey','Lor Peyniri',''],['Muratbey','Anadolu Lezzetleri',''],['Muratbey','Dil Peyniri',''],['Muratbey','Örgü Peyniri',''],['Muratbey','Çeçil Peyniri',''],['Muratbey','Tel Peyniri',''],
// --- Tahsildaroğlu
['Tahsildaroğlu','Olgunlaştırılmış Ezine Peyniri',''],['Tahsildaroğlu','İzmir Tulum Peyniri',''],['Tahsildaroğlu','Klasik İnek Peyniri',''],['Tahsildaroğlu','Tam Yağlı Taze Beyaz Peynir','750 g'],['Tahsildaroğlu','Lor Peyniri',''],['Tahsildaroğlu','Dil Peyniri',''],
// --- Diğer peynir / süt
['Altınkılıç','Kefir','1 L'],['Altınkılıç','Tam Yağlı Olgunlaştırılmış İnek Peyniri',''],['Altınkılıç','Tulum Peyniri',''],
['Torku','Tam Yağlı Beyaz Peynir',''],['Torku','Labne',''],['Torku','Tost Peyniri',''],['Torku','Tereyağı',''],['Torku','Anadolu Lezzeti Sucuk',''],['Torku','Dana Sucuk',''],['Torku','Dana Kangal Fermente Sucuk','2x225 g'],
['Cebel','Beyaz Peynir',''],['Ünlü','Kaşar Peyniri','600 g'],
['Président','Kaşar Peyniri',''],['Président','Cheddar Peyniri',''],['Président','Red Cheddar Peyniri',''],['Président','Gouda Peyniri',''],['Président','Saganaki Peyniri',''],['Président','Krem Peynir',''],['Président','Rende Mozzarella Peyniri',''],
['Geleneksel','Dolap Kızartma Peyniri',''],
// --- Margarin / yağ
['Sana','Klasik Margarin',''],['Sana','Lezzet Margarin',''],['Sana','Sütlüm',''],['Becel','Klasik',''],['Becel','Omega 3',''],['Bizim','Margarin',''],['Sabah','Margarin',''],['Terem','Tereyağı',''],
// --- Şarküteri
['Lezita','Piliç Şinitzel','700 g'],['Lezita','Piliç Şinitzel','270 g'],['Lezita','Piliç Nugget','700 g'],['Lezita','Çıtır Kıtır','270 g'],['Lezita','Piliç Kokteyl Sosis','1 kg'],['Lezita','Piliç Kokteyl Sosis',''],['Lezita','Piliç Dilimli Sucuk',''],['Lezita','Piliç Köfte',''],['Lezita','Piliç Kanat',''],
['Namet','Hindi Sosis',''],['Namet','Hindi Jambon',''],['Namet','Piliç Füme',''],['Namet','Hindi Salam',''],['Namet','Fıstıklı Hindi Salam',''],['Namet','Hindi Füme',''],['Namet','Dana Macar Salam',''],['Namet','Dana Sucuk',''],
['Maret','Pratik Dana Kavurma',''],['Maret','Ailelik Dana Kokteyl Sosis',''],['Maret','Yöre Piliç Kokteyl Sosis',''],['Maret','Pratik Hindi Salam',''],['Maret','Pratik Dana Salam',''],['Maret','Dana Sucuk',''],
['Banvit','Lezzet Dolu Kokteyl Sosis',''],['Banvit','Dilimli Lezzet',''],['Banvit','Piliç Salam','180 g'],
['Aytaç','Dana Sucuk','200 g'],['Aytaç','Çerkez Dana Sucuk',''],['Aytaç','Çiftlik Sucuk',''],['Aytaç','Klasik Sucuk',''],
['İkbal','Dana Sucuk',''],['İkbal','Geleneksel Dana Sucuk','160 g'],['İkbal','Dana Pastırma',''],
['Cumhuriyet','Çemeni Sıyrılmış Dana Pastırma',''],['Cumhuriyet','Dana Kavurma',''],
['Şahin','Pastırma','80 g'],['Şahin','Dana Parmak Sucuk',''],
['Yörük','Hindi Sosis','430 g'],['Illaki Kasap','Sucuk',''],
// --- Diğer
['Nesquik','Kakaolu Süt',''],['Kinder','Süt Dilimi',''],['Kinder','Pingui',''],['Kinder','Delice',''],
['Marmarabirlik','Kuru Sele Siyah Zeytin',''],['Marmarabirlik','Sepet Seçkisi Zeytin',''],['Marmarabirlik','Gold Siyah Zeytin',''],['Marmarabirlik','Çizik Yeşil Zeytin',''],['Marmarabirlik','Kokteyl Yeşil Zeytin',''],
['Coca-Cola','Coca-Cola','1 L']
];
// Firma barkod başlangıçları (sizin kayıtlı ürünlerinizden)
window.MARKA_ONEK={'8690931':'Yörükoğlu','8691316':'Eker','8696425':'Lezita','8692886':'Altınkılıç','8681324':'Sütaş','8690527':'Pınar','8680181':'Torku','8697457':'İkbal','8697434':'Şahin','8690681':'Maret'};
