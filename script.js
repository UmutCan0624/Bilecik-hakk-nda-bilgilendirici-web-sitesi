// ==========================================
// 1. VERİ SETLERİ (Buradan kolayca ekleme/düzenleme yapabilirsin)
// ==========================================

const otobusHatlari = [
    {
        kod: "H1",
        baslik: "Otogar - YHT - Çarşı - Üniversite",
        guzergah: "Bilecik Otogarı, Yüksek Hızlı Tren (YHT) Garı, TOKİ, Karayolları, Belediye, Çarşı, Tepebaşı, Kongre Merkezi, Küçük Sanayi, Organize Sanayi, Hastane, Şeyh Edebali Üniversitesi.",
        not: "Şehir dışından tren veya otobüsle gelen öğrencilerin kampüse geçerken en sık kullandığı ana hatlardan biridir.",
        ekBilgi: ""
    },
    {
        kod: "H2",
        baslik: "Başköy / İstasyon - Çarşı - KYK - Üniversite",
        guzergah: "Başköy, Küplü, İstasyon Mahallesi, TOKİ, Çarşı, Tepebaşı, Kongre Merkezi, KYK Yurtlar Durağı, Şeyh Edebali Üniversitesi.",
        not: "Üniversite ve merkez hattı boyunca gün boyu yoğun olarak çalışır.",
        ekBilgi: ""
    },
    {
        kod: "H3",
        baslik: "Beşiktaş Mah. - Karayolları - Hürriyet - Üniversite",
        guzergah: "Beşiktaş Mahalle Konağı, Stadyum, Diş Hastanesi, Karayolları, Belediye, Çarşı, Tepebaşı, Hürriyet Mahallesi, Kapalı Pazar, Polis Evi, Ertuğrulgazi KYK, Hastane, Üniversite.",
        not: "Hürriyet Mahallesi ve Kapalı Pazar bölgesinden kampüse doğrudan ulaşım sağlar.",
        ekBilgi: "Önemli: Ertuğrulgazi Erkek Öğrenci Yurdu'na giden tek otobüs hattıdır."
    },
    {
        kod: "H4",
        baslik: "Diş Hastanesi - Bahçelievler - Pelitözü - Üniversite",
        guzergah: "Diş Hastanesi, Çarşı, Tepebaşı, Bahçelievler, Şeyh Edebali Erkek Öğrenci Yurdu, Atakent, Göçmen Konutları, SGK, Kapalı Yüzme Havuzu, Pelitözü (Gölpark yönü), Hastane, Üniversite.",
        not: "Pelitözü Gölpark ve Bahçelievler tarafına gitmek için tercih edilir.",
        ekBilgi: "Önemli: Şeyh Edebali Erkek Öğrenci Yurduna giden tek otobüs hattıdır"
    },
    {
        kod: "H5",
        baslik: "Kayı Boyu Mh.(Aşağıköy) - Kapalı Pazar",
        guzergah: "Kayı Boyu Mh., Kapalı Spor Salonu(TOKİ), Sosyal Konutlar,Güneş Toki Orta Durak, Güneş Toki Anayol, Toki Anayol, Şehir Mezarlığı, Karayolları, Bilecik Belediyesi, Milli Egemenlik Parkı, Kızılay(Merkez), Heykel(LCW), Şehitler Parkı, Tepebaşı,Özel İdare Kavşağı, Kapaşo Pazar ",
        not: "",
        ekBilgi: ""

    },
    {
        kod: "H6",
        baslik: "Cumhuriyet - Polis Okulu",
        guzergah: "Cumhuriyet, Şadırvan, Ziraat Bankası, Park Taksi, Yıldız Ekmek, Dedeoğlu Cami, Sevgi Evleri, Beşiktaş Mahalle Muhtarlığı, Gül Sk., Gülnihal Sk.,15 Temmuz Şehitler Anadolu Lisesi, Fen Lisesi, Polis Okulu ",
        not: "",
        ekBilgi: ""

    },

    {
        kod: "H7",
        baslik: "Şehitler Parkı - Tepebaşı - Üniversite",
        guzergah: "Şehitler Parkı, Tepebaşı, Kongre Merkezi, Gençlik Merkezi, Küçük Sanayi, Polis Evi, Organize Sanayi, Hastane, Üniversite.",
        not: "Özellikle akademik dönemlerde aktif olarak hizmet verir.",
        ekBilgi: ""
    },
    {
        kod: "H9",
        baslik: "Gülümbe - Üniversite - Çarşı - Güneş TOKİ",
        guzergah: "Gülümbe Köyü, Üniversite, Hastane, Organize Sanayi, Kongre Merkezi, Tepebaşı, Eski Otogar, Karayolları, Güneş TOKİ.",
        not: "Gülümbe kampüs çevresi ile merkez arasındaki bağlantıyı sağlar.",
        ekBilgi: ""
    }
];

const kykYurtlari = [
    {
        ad: "Ertuğrulgazi KYK Erkek Öğrenci Yurdu",
        tur: "erkek",
        turEtiket: "Erkek Yurdu",
        odaKapasitesi: "6 kişilik odalar",
        banyoTuvalet: "Oda içerisinde (özel banyo ve WC)",
        odaDuzeni: "Standart tek yaşam alanı (çalışma masası, baza, dolap ve mini buzdolabı)",
        adres: "Hürriyet, Hilmi Mercimekoğlu Cd. 81-63, 11000 Kuyubaşı/Bilecik Merkez/Bilecik",
        ulasim: "H3 (Yurda giden tek otobüs hattı)",
        haritaArama: "Ertuğrulgazi KYK Erkek Öğrenci Yurdu Bilecik"
    },
    {
        ad: "Şeyh Edebali Erkek Öğrenci Yurdu (Eski Kız Yurdu)",
        tur: "erkek",
        turEtiket: "Erkek Yurdu",
        odaKapasitesi: "6 kişilik odalar ",
        banyoTuvalet: "Oda / daire içerisinde",
        odaDuzeni: "2 ayrı odadan oluşmakta(Çalışma odası ve yatakların odası ayrı",
        adres: "Bahçelievler Mahallesi Şeyh Edebali Bulvarı No:1 Bilecik",
        ulasim: "H4 (Yurda giden tek otobüs hattı)",
        haritaArama: "Bilecik KYK Öğrenci Yurdu Bahçelievler Bilecik"
    },
    
        
    
    {
        ad: "Halime Hatun KYK Kız Öğrenci Yurdu",
        tur: "kiz",
        turEtiket: "Kız Yurdu",
        odaKapasitesi: "6 kişilik odalar",
        banyoTuvalet: "Oda içerisinde",
        odaDuzeni: "Geniş tek oda düzeni; kişiye özel çalışma masası ve dolap",
        adres: "Bahçelievler, İstiklal Cd. 52 A, 11000 Bilecik Merkez/Bilecik",
        ulasim: "Kampüse yürüme mesafesi",
        haritaArama: "Halime Hatun KYK Kız Öğrenci Yurdu Bilecik"
    }
];

const kulturelMekanlar = [
    {
        ad: "Şeyh Edebali Türbesi",
        konum: "Bilecik Merkez (Eski Bilecik)",
        ozet: "Osmanlı Devleti'nin manevi kurucusu Şeyh Edebali'nin kabrinin bulunduğu külliye. Hemen yanında Orhangazi Camii ve Osmanlı Padişahları Tarih Şeridi yer alır."
    },
    {
        ad: "Osmanlı Padişahları Tarih Şeridi",
        konum: "Şeyh Edebali Türbesi Yanı",
        ozet: "36 Osmanlı padişahının biyografilerini, dönemlerindeki önemli olayları ve görselleri kronolojik olarak inceleyebileceğiniz açık hava müzesi."
    },
    {
        ad: "Orhangazi Camii",
        konum: "Şeyh Edebali Külliyesi",
        ozet: "14. yüzyılda Orhan Gazi tarafından yaptırılan, ilk dönem Osmanlı mimarisinin en sade ve özgün örneklerinden biridir. Ana yapıdan ayrı duran minaresiyle dikkat çeker."
    },
    {
        ad: "Bilecik Saat Kulesi",
        konum: "Merkez (Şehir Merkezi)",
        ozet: "1907 yılında II. Abdülhamid döneminde Ertuğrul Sancağı Mutasarrıfı Musa Kazım Bey tarafından yaptırılmıştır. Dört katlı mimarisiyle şehrin simgelerindendir."
    },
    {
        ad: "Ertuğrul Gazi Türbesi",
        konum: "Söğüt İlçesi (Merkeze ~30 km)",
        ozet: "Osman Gazi'nin babası Ertuğrul Gazi'nin Söğüt'te bulunan türbesi. Her yıl Eylül ayında burada Ertuğrul Gazi'yi Anma ve Yörük Şenlikleri düzenlenir."
    },
    {
        ad: "Pelitözü Gölpark",
        konum: "Pelitözü (Üniversiteye Yakın)",
        ozet: "Tarihi gezilerin ardından dinlenmek, göl kenarında yürüyüş yapmak veya çay içmek için öğrencilerin ve şehir halkının en çok tercih ettiği doğal alan."
    }
];
const universiteBilgileri = {
    fakulteler: [
        "Diş Hekimliği Fakültesi",
        "Fen Fakültesi",
        "Güzel Sanatlar ve Tasarım Fakültesi",
        "İktisadi ve İdari Bilimler Fakültesi",
        "İlahiyat Fakültesi",
        "İnsan ve Toplum Bilimleri Fakültesi",
        "Mühendislik Fakültesi",
        "Sağlık Bilimleri Fakültesi",
        "Tıp Fakültesi",
        "Uygulamalı Bilimler Fakültesi",
        "Ziraat ve Doğa Bilimleri Fakültesi"
    ],
    imkanlar: [
        {
            kategori: "Bankacılık & Ulaşım",
            baslik: "Kampüs İçi ATM'ler",
            maddeler: [
                { etiket: "Özel Banka", deger: "İş Bankası ATM'si" },
                { etiket: "Kamu Bankaları", deger: "Devlet Bankaları Ortak ATM'si (TAM)" },
                { etiket: "Otobüs Kartı", deger: "Bilkart (Otobüs Kartı) Dolum Cihazı" }
            ]
        },
        {
            kategori: "Akademik İhtiyaçlar",
            baslik: "Kırtasiye",
            maddeler: [
                { etiket: "Konum", deger: "Tıp Fakültesi içerisinde yer almaktadır." },
                { etiket: "Bilgi", deger: "Kampüs içinde fotokopi, çıktı ve temel kırtasiye ihtiyaçları için hizmet veren 1 adet kırtasiye bulunur." }
            ]
        },
        {
            kategori: "Spor & Aktivite",
            baslik: "Spor Tesisleri",
            maddeler: [
                { etiket: "Spor Salonu", deger: "Kampüs içerisinde spor salonu bulunmaktadır; öğrenciler cüzi ücretlerle kayıt olarak spor yapabilir." },
                { etiket: "Açık / Kapalı Sahalar", deger: "Öğrencilerin kullanımına açık basketbol, voleybol ve kapalı futbol sahaları mevcuttur." }
            ]
        },
        {
            kategori: "Sağlık Hizmetleri",
            baslik: "Sağlık Ocağı",
            maddeler: [
                { etiket: "Hizmet", deger: "Kampüs içerisinde öğrencilerin ve personelin faydalanabileceği Sağlık Ocağı bulunmaktadır." }
            ]
        }
    ]
};

// ==========================================
// 2. SEKME (LİNK) GEÇİŞLERİ
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".tab-section");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const targetId = link.getAttribute("data-target");

        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");

        sections.forEach(section => {
            section.classList.remove("active");
            if (section.id === targetId) {
                section.classList.add("active");
            }
        });

        sidebar.classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

// ==========================================
// 3. İÇERİKLERİ EKRANA BASMA (RENDER)
// ==========================================

// Otobüs Hatlarını Listele
const busListEl = document.getElementById("busList");
const busSearchEl = document.getElementById("busSearch");

function renderBuses(filterText = "") {
    const query = filterText.toLocaleLowerCase("tr-TR").trim();

    const filtered = otobusHatlari.filter(hat =>
        hat.kod.toLocaleLowerCase("tr-TR").includes(query) ||
        hat.baslik.toLocaleLowerCase("tr-TR").includes(query) ||
        hat.guzergah.toLocaleLowerCase("tr-TR").includes(query) ||
        hat.ekBilgi.toLocaleLowerCase("tr-TR").includes(query)
    );

    if (filtered.length === 0) {
        busListEl.innerHTML = `<p>Aramanızla eşleşen otobüs hattı bulunamadı.</p>`;
        return;
    }

    busListEl.innerHTML = filtered.map(hat => `
        <article class="card">
            <span class="bus-code">${hat.kod}</span>
            <h3>${hat.baslik}</h3>
            <p><strong>Güzergah:</strong> ${hat.guzergah}</p>
            <p><em>${hat.not}</em></p>
            ${hat.ekBilgi ? `<div class="bus-alert">${hat.ekBilgi}</div>` : ""}
        </article>
    `).join("");
}

busSearchEl.addEventListener("input", (e) => {
    renderBuses(e.target.value);
});

// KYK Yurtlarını Listele
const kykListEl = document.getElementById("kykList");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderKyk(selectedType = "hepsi") {
    const filtered = selectedType === "hepsi"
        ? kykYurtlari
        : kykYurtlari.filter(yurt => yurt.tur === selectedType);

    kykListEl.innerHTML = filtered.map(yurt => {
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(yurt.haritaArama)}`;
        return `
            <article class="card">
                <span class="tag">${yurt.turEtiket}</span>
                <h3>${yurt.ad}</h3>
                <ul class="detail-list">
                    <li><strong>Oda Kapasitesi:</strong> ${yurt.odaKapasitesi}</li>
                    <li><strong>Banyo / Tuvalet:</strong> ${yurt.banyoTuvalet}</li>
                    <li><strong>Oda İçi Düzen:</strong> ${yurt.odaDuzeni}</li>
                    <li><strong>Adres:</strong> ${yurt.adres}</li>
                    <li><strong>Ulaşım:</strong> ${yurt.ulasim}</li>
                </ul>
                <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="map-link">
                    Google Haritalar'da Gör
                </a>
            </article>
        `;
    }).join("");
}

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderKyk(btn.getAttribute("data-type"));
    });
});

// Kültürel Mekanları Listele
const cultureListEl = document.getElementById("cultureList");

function renderCulture() {
    cultureListEl.innerHTML = kulturelMekanlar.map(mekan => `
        <article class="card">
            <span class="tag">${mekan.konum}</span>
            <h3>${mekan.ad}</h3>
            <p>${mekan.ozet}</p>
        </article>
    `).join("");
}
// Üniversite Bilgilerini Listele
const uniContentEl = document.getElementById("uniContent");

function renderUniversite() {
    const fakulteKarti = `
        <article class="card highlight-card">
            <span class="tag">Akademik Birimler</span>
            <h3>Ana Kampüsteki Fakülteler</h3>
            <ul class="detail-list">
                ${universiteBilgileri.fakulteler.map(fakulte => `<li>• ${fakulte}</li>`).join("")}
            </ul>
        </article>
    `;

    const imkanKartlari = universiteBilgileri.imkanlar.map(imkan => `
        <article class="card">
            <span class="tag">${imkan.kategori}</span>
            <h3>${imkan.baslik}</h3>
            <ul class="detail-list">
                ${imkan.maddeler.map(m => `<li><strong>${m.etiket}:</strong> ${m.deger}</li>`).join("")}
            </ul>
        </article>
    `).join("");

    uniContentEl.innerHTML = fakulteKarti + imkanKartlari;
}

renderUniversite();
// Sayfa ilk açıldığında verileri yükle
renderBuses();
renderKyk();
renderCulture();