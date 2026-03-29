import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  tr: {
    translation: {
      nav: { part1: "Bölüm 1 (Temeller)", part2: "Bölüm 2 (İleri Konular)", createdBy: "Hazırlayan:" },
      page1: {
        title: "React Temelleri",
        subtitle: "Bölüm 1 / 2 · Başlıklar 01–05",
        topicsLabel: "Konular",
        inPart2: "2. Bölümde",
        part2Topics: ["06 · Event Handling", "07 · Conditional Render", "08 · Lists & Keys", "09 · Forms", "10 · Lifecycle"],
        prev: "← Önceki",
        next: "Sonraki →",
        code: { copy: "Kopyala", copied: "✓ Kopyalandı" },
        diagrams: {
          appTitle: "▸ Bir React Uygulaması Nasıl Görünür?",
          appLabel: "Uygulamanın tamamı",
          appFooter: "Her kutu bağımsız bir component. İç içe geçebilirler, yeniden kullanılabilirler.",
          jsxTitle: "▸ JSX → JavaScript Dönüşümü",
          jsxWrite: "Sen yazarsın (JSX):",
          jsxBabel: "Babel",
          jsxSee: "Tarayıcı görür (JS):",
          jsxCode1: `<h1 className="baslik">\n  Merhaba {isim}\n</h1>`,
          jsxCode2: `React.createElement(\n  "h1",\n  { className: "baslik" },\n  "Merhaba ", isim\n)`,
          jsxFooter: "JSX aslında saf JavaScript'tir. Babel adlı araç JSX'i tarayıcının anlayacağı React.createElement çağrılarına çevirir.",
          propsTitle: "▸ Props — Tek Yönlü Veri Akışı",
          propsParent: "Parent Component",
          propsCode1: "isim = \"Ahmet\"",
          propsCode2: "yas = 22",
          propsCode3: "aktif = true",
          propsArrowText: "props",
          propsArrow: "sadece\nileri gider",
          propsChild: "Child Component",
          propsCode4: "function Kart({ isim, yas })",
          propsCode5: "// isim = 'Ahmet'",
          propsCode6: "// yas = 22",
          propsError: "❌ Props'u değiştiremez!\nSalt okunur (read-only)",
          stateTitle: "▸ State Döngüsü — Canlı Demo",
          stateLabel: "sayı",
          stateBtn1: "setSayi(sayi + 1)",
          stateBtn2: "setSayi(sayi - 1)",
          stateBtn3: "setSayi(0)",
          stateFooter: "Butona tıkla — state değişince React component'i yeniden çizer.",
          stateCycle: "State Döngüsü:",
          stateSteps: ["Kullanıcı butona tıklar", "setSayi() çağrılır", "React state'i günceller", "Component yeniden render olur", "Ekran yeni değeri gösterir"],
          effectTitle: "▸ useEffect — Bağımlılık Dizisine Göre Çalışma Zamanları",
          effectWhen: "NE ZAMAN ÇALIŞIR:",
          effectBoxes: [
            { code: "useEffect(() => { ... })", label: "Bağımlılık dizisi YOK", when: "Her render sonrası çalışır", usage: "⚠️ Neredeyse hiç kullanılmaz", timeline: ["İlk render", "State değişimi", "Props değişimi", "Her şey..."] },
            { code: "useEffect(() => { ... }, [])", label: "Boş dizi [ ]", when: "Sadece component ilk mount olduğunda", usage: "✅ En yaygın — API çağrısı için", timeline: ["Sadece ilk render"] },
            { code: "useEffect(() => { ... }, [userId])", label: "Değerli dizi [userId]", when: "İlk render + userId her değiştiğinde", usage: "✅ Bağımlı veri için", timeline: ["İlk render", "userId: 1→2", "userId: 2→5"] }
          ]
        },
        t1: {
          title: "Component Nedir?",
          s1h: "Temel Fikir: Her Şey Bir Parçadır",
          s1b: "Bir web sayfasını düşündüğünde; üstte bir menü, ortada kartlar, altta bir footer görürsün. Geleneksel web geliştirmede bunların hepsi tek bir büyük HTML dosyasına yazılırdı. React ise bunu tamamen farklı bir bakış açısıyla çözüyor: sayfayı küçük, bağımsız ve yeniden kullanılabilir parçalara böl. İşte bu parçaların her birine 'Component' diyoruz.\n\nComponent'i bir Lego parçası gibi düşünebilirsin. Her Lego parçası kendi başına anlamsız görünse de, onları bir araya getirince karmaşık yapılar inşa edebilirsin. Aynı şekilde React'ta da küçük component'leri birleştirerek büyük ve işlevsel uygulamalar oluşturursun. Örneğin bir 'Buton' componenti yazarsın, onu uygulamanın her yerinde onlarca kez farklı renkler ve metinlerle kullanırsın.",
          s2h: "Component Nasıl Yazılır?",
          s2b: "React'ta modern component yazımı son derece sade: sadece bir JavaScript fonksiyonu. Bu fonksiyon ekranda gösterilecek HTML benzeri bir yapı döndürür (buna JSX diyoruz, ileriki başlıkta detaylı işleyeceğiz). İşte bu kadar. Karmaşık class yapıları, eski yöntemler — bunların hepsini geride bıraktık.\n\nDikkat etmen gereken tek kural: component isimlerinin büyük harfle başlaması. React, büyük harfle başlayan isimleri component, küçük harfle başlayanları ise standart HTML elementi olarak algılar.",
          s2c: `// ✅ Doğru — büyük harfle başlıyor, fonksiyon JSX döndürüyor
function HosgeldinMesaji() {
  return (
    <div>
      <h1>React'a Hoş Geldin!</h1>
      <p>Bu senin ilk component'in.</p>
    </div>
  );
}

// Kullanımı — tıpkı HTML etiketi gibi
function App() {
  return (
    <div>
      <HosgeldinMesaji />
      <HosgeldinMesaji />  {/* Aynı component iki kez! */}
    </div>
  );}`,
          s3h: "Component'leri İç İçe Kullanmak (Composition)",
          s3b: "React'ın en güçlü özelliklerinden biri composition — yani component'leri birbirinin içinde kullanabilmek. Büyük bir component'i küçük parçalara bölebilir, bu parçaları bağımsız geliştirip test edebilir, sonra tekrar bir araya getirebilirsin.\n\nBir e-ticaret sitesi düşün: Sepet sayfasında onlarca ürün kartı var. Bunların hepsini ayrı ayrı yazmak yerine bir 'UrunKarti' componenti yazarsın ve onu her ürün için tekrar kullanırsın. Ürünün fotoğrafı, adı, fiyatı değişse de card'ın genel yapısı aynı kalır. Bu hem kodunu çok daha temiz tutar hem de ileride bir değişiklik yapmak istediğinde sadece tek bir yeri güncellemeniz yeterli olur.",
          s3c: `// Küçük component'ler
function Avatar() {
  return <img src="profil.jpg" style={{ borderRadius: "50%", width: 50 }} />;
}

function IsimEtiketi({ isim, unvan }) {
  return (
    <div>
      <h3>{isim}</h3>
      <p>{unvan}</p>
    </div>
  );
}

// Bunları birleştiren büyük component
function ProfilKarti() {
  return (
    <div style={{ display: "flex", gap: 12, padding: 16, border: "1px solid #ddd" }}>
      <Avatar />
      <IsimEtiketi isim="Ahmet Yılmaz" unvan="Frontend Developer" />
    </div>
  );
}

// Uygulamamızda kullanıyoruz
function App() {
  return (
    <div>
      <ProfilKarti />
      <ProfilKarti />  {/* Her seferinde farklı veri verebiliriz */}
    </div>
  );}`
        },
        t2: {
          title: "JSX Söz Dizimi",
          s1h: "JSX Nedir ve Neden Kullanıyoruz?",
          s1b: "JSX (JavaScript XML), JavaScript kodunun içine HTML benzeri sözdizimi yazmana olanak tanıyan bir uzantıdır. İlk gördüğünde tuhaf gelebilir — 'JavaScript içinde HTML mi?' diye düşünebilirsin. Ama bu yaklaşımın çok güçlü bir sebebi var: UI mantığını ve görünümünü aynı yerde tutmak.\n\nEski yaklaşımda HTML dosyaları ayrı, JavaScript dosyaları ayrıydı. JSX ile ise 'şu butona tıklandığında şu sayı artsın' mantığını ve o butonun nasıl görüneceğini aynı dosyada, yan yana yazabiliyorsun.\n\nÖnemli bir nokta: JSX aslında saf JavaScript'e dönüştürülür. Tarayıcı JSX'i tanımaz. Babel adlı bir araç, yazdığın JSX kodunu React.createElement() çağrılarına çevirir.",
          s2h: "Temel JSX Kuralları",
          s2b: "JSX'in HTML'e çok benzediği doğru, ama aralarında kritik farklar var. İlk kural: Her component tek bir kök element döndürmek zorunda. İki ayrı element yan yana döndüremezsin. Bunun çözümü ya bir div ile sarmak ya da React'ın özel 'Fragment' sözdizimini (<> </>) kullanmak.\n\nİkinci kural: HTML'de bazı kelimeler JavaScript'te rezerve edilmiş kelimelerdir. Bu yüzden JSX'te class yerine className, for yerine htmlFor yazıyoruz.",
          s2c: `// ❌ Yanlış — iki kök element yan yana döndürülemez
function YanlisBilesim() {
  return (
    <h1>Başlık</h1>
    <p>Paragraf</p>   // Hata verir!
  );
}

// ✅ Doğru — div ile sarıyoruz
function DogrudanDiv() {
  return (
    <div>
      <h1>Başlık</h1>
      <p>Paragraf</p>
    </div>
  );
}

// ✅ Doğru — Fragment kullanımı (DOM'a ekstra eleman eklemez)
function FragmentIle() {
  return (
    <>
      <h1>Başlık</h1>
      <p>Paragraf</p>
    </>
  );
}

// ⚠️ HTML'den farklı JSX özellikleri
function Farkliliklar() {
  return (
    <div
      className="kapsayici"       // class DEĞİL → className
      style={{ color: "red" }}    // String DEĞİL → obje (çift süslü)
    >
      <label htmlFor="giris">     // for DEĞİL → htmlFor
        İsim:
      </label>
      <input id="giris" />        // Kendi kendini kapatan etiketler /> ile biter
    </div>
  );
}`,
          s3h: "Süslü Parantez { } ile JavaScript İfadeleri",
          s3b: "JSX içinde süslü parantez açtığında JavaScript dünyasına geçiyorsun. Buraya değişken, hesaplama, fonksiyon çağrısı, koşullu ifade — kısacası herhangi bir JavaScript ifadesi yazabilirsin. Tek kısıtlama: if/else gibi statement'lar buraya giremez, sadece bir değer döndüren expression'lar girer.\n\nBu mekanizma sayesinde dinamik içerik oluşturmak çok kolay hale geliyor. Kullanıcının ismini göstermek, listeyi map ile çizmek, bir koşula göre farklı içerik göstermek — hepsi bu { } süslü parantezlerin içinde hallediliyor.",
          s3c: `function DinamikIcerik() {
  const isim = "Zeynep";
  const puan = 87;
  const aktif = true;
  const renkler = ["Kırmızı", "Yeşil", "Mavi"];

  return (
    <div>
      {/* Değişken */}
      <p>Merhaba, {isim}!</p>

      {/* Hesaplama */}
      <p>Puanın: {puan} — Harf notu: {puan >= 85 ? "AA" : "BA"}</p>

      {/* Koşullu render — && operatörü */}
      {aktif && <span style={{ color: "green" }}>🟢 Çevrimiçi</span>}

      {/* Dizi üzerinde döngü — map */}
      <ul>
        {renkler.map((renk, index) => (
          <li key={index}>{renk}</li>   // key önemli!
        ))}
      </ul>

      {/* Satır içi stil — obje olarak verilir */}
      <p style={{ fontSize: 18, fontWeight: "bold", color: "#4a9eff" }}>
        Renkli metin
      </p>
    </div>
  );
}`
        },
        t3: {
          title: "Props",
          s1h: "Props Nedir ve Neden Gerekli?",
          s1b: "Component'ler yeniden kullanılabilir yapılardır. Peki 'UrunKarti' component'ini oluşturduğunda, her kart farklı ürün ismini nasıl gösterecek? İşte burada props devreye giriyor.\n\nProps (properties kelimesinin kısaltması), parent component'ten child component'e veri aktarmanın yoludur. Tıpkı bir HTML elementine attribute vermek gibi. Component'e istediğin kadar prop verebilirsin: string, sayı, boolean, dizi, obje, hatta başka bir component bile prop olarak geçilebilir.",
          s2h: "Props Nasıl Gönderilir ve Alınır?",
          s2b: "Props göndermek çok sade: component'i kullanırken HTML attribute gibi yazıyorsun. String göndermek için tırnak, diğer her şey için süslü parantez kullanıyorsun.\n\nChild component tarafında ise doğrudan destructuring yaparak { isim, fiyat } şeklinde almak en yaygın ve okunaklı yöntemdir.",
          s2c: `// ─── Child Component ──────────────────────────────
function UrunKarti({ isim, fiyat, stokta, kategori }) {
  // Props'lar burada parametre olarak geliyor (destructuring)
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 16,
      opacity: stokta ? 1 : 0.5   // boolean prop kullanımı
    }}>
      <span style={{ fontSize: 11, background: "#e0e7ff", padding: "2px 8px", borderRadius: 20 }}>
        {kategori}
      </span>
      <h3 style={{ marginTop: 8 }}>{isim}</h3>
      <p style={{ color: "#4a9eff", fontWeight: "bold" }}>{fiyat} ₺</p>
      <p style={{ color: stokta ? "green" : "red" }}>
        {stokta ? "✅ Stokta var" : "❌ Tükendi"}
      </p>
    </div>
  );
}

// ─── Parent Component ──────────────────────────────
function Magaza() {
  const urunler = [
    { id: 1, isim: "Mekanik Klavye", fiyat: 1200, stokta: true, kategori: "Aksesuar" },
    { id: 2, isim: "4K Monitör", fiyat: 8500, stokta: false, kategori: "Ekran" },
    { id: 3, isim: "USB Hub", fiyat: 350, stokta: true, kategori: "Aksesuar" },
  ];

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {urunler.map(urun => (
        // Objeyi spread ederek tüm alanları prop olarak geçiriyoruz
        <UrunKarti key={urun.id} {...urun} />
      ))}
    </div>
  );
}`,
          s3h: "Props Salt Okunurdur — Bu Neden Bu Kadar Önemli?",
          s3b: "Props'un en kritik özelliği şu: child component, aldığı props'ı değiştiremez. Bu kural React'ın 'tek yönlü veri akışı' (one-way data flow) prensibinin temelidir.\n\nNeden böyle bir kural var? Büyük uygulamalarda bir verinin nereden gelip nerede değiştirildiğini takip etmek çok zor olabilir. Props salt okunur olduğunda, herhangi bir verinin nereden aktığını kolaylıkla izleyebilirsin: hep yukarıdan aşağıya. Eğer child component bir şeyi değiştirmek istiyorsa, bunu parent'a 'haber' yollar.",
          s3c: `function YanlisProp({ sayi }) {
  // ❌ YANLIŞ — props'u doğrudan değiştirmeye çalışmak
  // sayi = sayi + 1;  // Bu React hatası verir!

  return <p>{sayi}</p>;
}

// ✅ DOĞRU YAKLAŞIM — Parent state tutar, child sadece okur
function SayacApp() {
  const [sayi, setSayi] = useState(0); // state parent'ta

  return (
    <div>
      <GosterPaneli deger={sayi} />       {/* sadece okur */}
      <button onClick={() => setSayi(s => s + 1)}>Artır</button>
    </div>
  );
}

function GosterPaneli({ deger }) {
  // Prop'u değiştirmiyor, sadece gösteriyor
  return <h2>Değer: {deger}</h2>;
}

// ─── Varsayılan Değerler (Default Props) ──────────────────
function Etiket({ metin = "Varsayılan Etiket", renk = "#4a9eff", buyuk = false }) {
  return (
    <span style={{
      color: renk,
      fontSize: buyuk ? 18 : 13,
      fontWeight: "bold",
      padding: "4px 12px",
      background: renk + "22",
      borderRadius: 20
    }}>
      {metin}
    </span>
  );
}

// Kullanımlar:
// <Etiket />                              → "Varsayılan Etiket", mavi, küçük
// <Etiket metin="Yeni" renk="#34d399" /> → "Yeni", yeşil, küçük
// <Etiket metin="VIP" buyuk={true} />    → "VIP", mavi, büyük`
        },
        t4: {
          title: "State & useState",
          s1h: "State Nedir — Props'tan Farkı Ne?",
          s1b: "Props ve State React'ın iki temel veri mekanizması, ama aralarında çok önemli bir fark var. Props dışarıdan gelir ve değiştirilemez. State ise component'in kendi içinde yaşar ve zaman içinde değişebilir.\n\nState'in sihri şu: React, state değiştiğinde component'i otomatik olarak yeniden çiziyor (re-render). Sen sadece 'bu değer değişti' diyorsun, React gerisini hallediyor. Manuel DOM manipülasyonu yok.",
          s2h: "useState Hook'u Nasıl Çalışır?",
          s2b: "useState React'ın en temel hook'udur. Çağırdığında sana bir dizi döndürür: birinci eleman mevcut değer, ikinci eleman ise bu değeri güncellemek için kullanacağın setter fonksiyonu.\n\nSetter fonksiyonuna yeni değeri doğrudan verebilirsin ya da bir callback fonksiyon verebilirsin. Callback verdiğinde React sana mevcut değeri parametre olarak getirir — bu özellikle eski değere dayanarak güncelleme yaparken önemlidir.",
          s2c: `import { useState } from 'react';

// ─── Basit State Örneği ─────────────────────────────────
function BegeniButonu() {
  const [begeni, setBegeni] = useState(0);      // Sayı state
  const [begenildi, setBegenildi] = useState(false); // Boolean state

  const handleClick = () => {
    if (begenildi) {
      setBegeni(b => b - 1);
      setBegenildi(false);
    } else {
      setBegeni(b => b + 1);
      setBegenildi(true);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{ color: begenildi ? "red" : "gray" }}
    >
      {begenildi ? "❤️" : "🤍"} {begeni} beğeni
    </button>
  );
}

// ─── Obje State ─────────────────────────────────────────
function FormOrnegi() {
  const [form, setForm] = useState({ isim: "", email: "", yas: "" });

  const handleChange = (alan, deger) => {
    // ❌ Yanlış: form.isim = "Ali" — React bunu fark etmez!
    // ✅ Doğru: Spread ile kopyala, sadece değişeni güncelle
    setForm(prev => ({ ...prev, [alan]: deger }));
  };

  return (
    <div>
      <input
        placeholder="İsim"
        value={form.isim}
        onChange={e => handleChange("isim", e.target.value)}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => handleChange("email", e.target.value)}
      />
      <p>Önizleme: {form.isim} — {form.email}</p>
    </div>
  );}`,
          s3h: "State Güncellenirken En Sık Yapılan Hatalar",
          s3b: "En büyük hata: state'i doğrudan değiştirmeye çalışmak. sayi++ yazmak ya da dizi.push() çağırmak React'ın değişikliği fark etmesini engeller. React, referans eşitliğine bakarak değişim tespiti yapar. Yani aynı obje referansını görürse 'değişmedi' der. Bu yüzden her zaman yeni bir obje ya da dizi oluşturman gerekiyor — spread operatörü tam da bunun için var.",
          s3c: `// ─── DİZİ STATE YÖNETİMİ ─────────────────────────────────
function GorevListesi() {
  const [gorevler, setGorevler] = useState(["React öğren", "Proje yap"]);
  const [yeniGorev, setYeniGorev] = useState("");

  // ✅ Eleman ekleme — spread ile yeni dizi
  const ekle = () => {
    if (!yeniGorev.trim()) return;
    setGorevler(prev => [...prev, yeniGorev]);
    setYeniGorev("");
  };

  // ✅ Eleman silme — filter ile yeni dizi
  const sil = (index) => {
    setGorevler(prev => prev.filter((_, i) => i !== index));
  };

  // ❌ YANLIŞ — push mutate eder, React göremez
  // const yanlisEkle = () => { gorevler.push("Yeni"); setGorevler(gorevler); }

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={yeniGorev}
          onChange={e => setYeniGorev(e.target.value)}
          placeholder="Yeni görev..."
          onKeyDown={e => e.key === "Enter" && ekle()}
        />
        <button onClick={ekle}>Ekle</button>
      </div>
      {gorevler.map((gorev, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
          <span>{gorev}</span>
          <button onClick={() => sil(i)} style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}>✕</button>
        </div>
      ))}
    </div>
  );
}`
        },
        t5: {
          title: "useEffect",
          s1h: "useEffect Neden Var? Yan Etkiler Nedir?",
          s1b: "React component'leri saf bir çıktı üretmeli: aynı props ve state verildiğinde her zaman aynı JSX'i döndürmeli. Ancak pratikte bir uygulamanın API'dan veri çekecek, belge başlığını değiştirecek, bir event listener ekleyecek işlemlere ihtiyacı vardır.\n\nİşte bu 'yan etkiler' (side effects) — bileşenin dış dünyayla iletişimidir. Bunları doğrudan component içine yazarsan her render'da tekrar tekrar çalışırlar. useEffect tam olarak bu sorunu çözüyor: 'Bu kodu çalıştır, ama render işlemini tamamladıktan sonra ve sadece belirttiğim koşulda.'",
          s2h: "Bağımlılık Dizisi — useEffect'in Kalbi",
          s2b: "useEffect'in ikinci argümanı olan bağımlılık dizisi (dependency array), hook'un davranışını tamamen belirler. Bu diziyi doğru kurmak çok önemli — yanlış kurulmuş bir bağımlılık dizisi sonsuz döngüye ya da bayat veriye yol açar.\n\nPratik kural şu: useEffect içinde kullandığın her değişkeni (state, prop) bağımlılık dizisine ekle. Boş dizi [] verdiğinde 'bu effect hiçbir şeye bağımlı değil, sadece component ilk yüklendiğinde çalıştır' diyorsun.",
          s2c: `import { useState, useEffect } from 'react';

// ─── En Yaygın Kullanım: İlk Yüklemede API Çağrısı ─────
function KullaniciListesi() {
  const [kullanicilar, setKullanicilar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    // Async/await için hemen çağrılan async fonksiyon
    const veriCek = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setKullanicilar(data);
      } catch (err) {
        setHata("Veri yüklenemedi!");
      } finally {
        setYukleniyor(false);
      }
    };

    veriCek();
  }, []); // [] → sadece component ilk mount olduğunda çalışır

  if (yukleniyor) return <p>Yükleniyor...</p>;
  if (hata) return <p style={{ color: "red" }}>{hata}</p>;

  return (
    <ul>
      {kullanicilar.slice(0, 5).map(k => (
        <li key={k.id}>{k.name} — {k.email}</li>
      ))}
    </ul>
  );
}`,
          s3h: "Cleanup Fonksiyonu — Temizlik İşlemleri",
          s3b: "useEffect'in önemli ama çoğu zaman görmezden gelinen bir özelliği daha var: cleanup fonksiyonu. useEffect içinden bir fonksiyon döndürebilirsin — React bu fonksiyonu component unmount olmadan önce ya da effect tekrar çalışmadan önce çağırır.\n\nBu özellik neden önemli? Bir event listener eklediysen, component kaldırıldığında onu da kaldırman gerekir, aksi takdirde memory leak (bellek sızıntısı) oluşur.",
          s3c: `// ─── Cleanup Örneği 1: Event Listener ─────────────────
function MousePozisyonu() {
  const [poz, setPoz] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const takipEt = (e) => setPoz({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", takipEt); // Ekledik

    // ✅ Cleanup — component kalktığında listener'ı sil
    return () => {
      window.removeEventListener("mousemove", takipEt);
    };
  }, []); // sadece bir kez ekle

  return <p>Mouse: {poz.x}, {poz.y}</p>;
}

// ─── Cleanup Örneği 2: Sayaç / Interval ─────────────────
function GeriSayim({ saniye }) {
  const [kalan, setKalan] = useState(saniye);

  useEffect(() => {
    if (kalan <= 0) return; // Bitince durur

    const interval = setInterval(() => {
      setKalan(k => k - 1);
    }, 1000);

    return () => clearInterval(interval); // ✅ Temizlik!
  }, [kalan]);

  return (
    <div>
      <p style={{ fontSize: 40, fontWeight: "bold" }}>{kalan}</p>
      {kalan === 0 && <p style={{ color: "green" }}>⏱ Süre doldu!</p>}
    </div>
  );
}

// ─── Bağımlılığa Göre Tetikleme ─────────────────────────
function AramaKutusu() {
  const [sorgu, setSorgu] = useState("");
  const [sonuclar, setSonuclar] = useState([]);

  useEffect(() => {
    if (!sorgu) { setSonuclar([]); return; }

    // 300ms bekle, sonra ara (debounce)
    const timer = setTimeout(async () => {
      const res = await fetch(\`/api/ara?q=\\\${sorgu}\`); // SADECE TEK TERS BÖLÜ İŞARETİ VAR
      const data = await res.json();
      setSonuclar(data);
    }, 300);

    return () => clearTimeout(timer); // Önceki timer'ı iptal et
  }, [sorgu]); // sorgu değiştiğinde yeniden çalışır

  return (
    <div>
      <input value={sorgu} onChange={e => setSorgu(e.target.value)} placeholder="Ara..." />
      {sonuclar.map(s => <div key={s.id}>{s.isim}</div>)}
    </div>
  );
}`
        }
      },
      page2: {
        title: "React Temelleri",
        subtitle: "Bölüm 2 / 2 · Başlıklar 06–10",
        topicsLabel: "Konular",
        completedItems: ["01 · Component", "02 · JSX", "03 · Props", "04 · useState", "05 · useEffect"],
        completedText: "Tamamlandı ✓",
        prev: "← Önceki",
        next: "Sonraki →",
        finishBtn: "🎉 Tamamlandı!",
        graduationTitle: "React Temellerini Tamamladın!",
        graduationDesc: "Component, JSX, Props, State, useEffect, Events, Conditional Render,\nLists & Keys, Forms ve Lifecycle — stajına hazırsın. 🚀",
        diagrams: {
          eventTitle: "▸ Event Akışı — Tıkla ve Gözlemle",
          eventTrigger: "Farklı eventleri tetikle:",
          eventLogLabel: "Event log:",
          eventNoLog: "Henüz event yok...",
          eventBtnClick: "Tıkla (onClick)",
          eventBtnClickLog: "🖱️ onClick — Butona tıklandı",
          eventInputFocusLog: "🔵 onFocus — Input odaklandı",
          eventInputBlurLog: "⚪ onBlur — Input odak kaybetti",
          eventInputChangeLog: "✏️ onChange —",
          eventInputPlaceholder: "Yaz / tıkla / çık...",
          eventHoverText: "Hover (üzerine gel)",
          eventHoverEnterLog: "🟢 onMouseEnter — Üzerine girildi",
          eventHoverLeaveLog: "🔴 onMouseLeave — Ayrıldı",
          condTitle: "▸ Koşullu Render — Aynı Yer, Farklı Çıktı",
          condBtn_yukleniyor: "yukleniyor",
          condBtn_hata: "hata",
          condBtn_bos: "bos",
          condBtn_dolu: "dolu",
          condStateLoad: "⏳ Veriler yükleniyor...",
          condStateErr: "❌ Bir hata oluştu. Tekrar deneyin.",
          condStateEmpty: "📭 Gösterilecek içerik yok.",
          condStateSucc: "✅ Veriler yüklendi!",
          condFooter: "→ Aynı component, state'e göre 4 farklı şey render ediyor",
          listTitle: "▸ Key Prop — React Nasıl Takip Eder?",
          listManage: "Listeyi yönet:",
          listReactSees: "React'ın gördüğü:",
          listAddBtn: "+ Eleman Ekle",
          listNewItem: "Yeni İtem",
          listCode: `{items.map(item => (\n  <div key={item.id}>\n    {item.isim}\n  </div>\n))}\n\n// key ile React hangi elemanın\n// değiştiğini, silindiğini ya da\n// eklendiğini tam olarak bilir.`,
          formsTitle: "▸ Controlled Input — State ve Görünüm Her Zaman Senkron",
          formsInputLabel: "Kontrollü input:",
          formsPlaceholder: "Yazmaya başla...",
          formsLimitWarn: "⚠️ Limit doldu!",
          formsCharCount: "karakter",
          formsClearBtn: "Temizle",
          formsStateLabel: "State değeri (anlık):",
          formsFooter: "→ value prop state'ten okunuyor\n→ onChange state'i güncelliyor\n→ İkisi her zaman senkron",
          lcTitle: "▸ Component Yaşam Döngüsü",
          lcMountPhase: "Doğum",
          lcMount1: "Component ilk kez DOM'a eklenir",
          lcMount1Sub: "İlk render gerçekleşir",
          lcMount2: "useEffect(fn, []) çalışır",
          lcMount2Sub: "API çağrısı, event listener kurulumu",
          lcUpdatePhase: "Güncelleme",
          lcUpdate1: "State veya props değişir",
          lcUpdate1Sub: "setSomething() çağrılır",
          lcUpdate2: "Component yeniden render olur",
          lcUpdate2Sub: "React sanal DOM'u karşılaştırır",
          lcUpdate3: "useEffect(fn, [dep]) çalışır",
          lcUpdate3Sub: "Sadece değişen bağımlılıklar için",
          lcUnmountPhase: "Ölüm",
          lcUnmount1: "Component DOM'dan kaldırılır",
          lcUnmount1Sub: "Sayfa değişimi, koşullu render kapanması",
          lcUnmount2: "useEffect cleanup fonksiyonu çalışır",
          lcUnmount2Sub: "Event listener, timer, abortController temizliği"
        },
        t6: {
          title: "Event Handling",
          s1h: "Kullanıcı Etkileşimlerini Yönetmek",
          s1b: "Bir web uygulaması sadece veri göstermekle kalmaz; kullanıcının tıklamalarına, yazmalarına, kaydırmalarına, forma girmelerine tepki vermesi gerekir. Bunu sağlayan mekanizmaya 'event handling' diyoruz. Tarayıcı, kullanıcı bir şey yaptığında bir 'event' (olay) üretir — tıklama, klavye tuşuna basma, mouse hareketi gibi. React bu eventleri yakalayıp senin yazdığın fonksiyonlara iletir.\n\nGeleneksel JavaScript'te bunu şöyle yapardın: document.getElementById('buton').addEventListener('click', fonksiyon). React'ta ise çok daha doğal ve okunabilir bir sözdizimi var: event handler'ı doğrudan JSX'te attribute olarak veriyorsun. Bu yaklaşım sayesinde hangi element'in hangi olaya tepki verdiğini tek bakışta anlayabiliyorsun — HTML'i ve JavaScript'i ayrı dosyalarda takip etmek zorunda kalmıyorsun.",
          s2h: "Event Handler Yazmak ve Bağlamak",
          s2b: "React'ta event handler'lar camelCase yazılır: onclick değil onClick, onmouseenter değil onMouseEnter. Bu küçük ama önemli bir fark. Ayrıca event handler'a fonksiyonun kendisini veriyorsun, fonksiyonu çağırmıyorsun. onClick={handleClick} doğru; onClick={handleClick()} yanlış — ikinci durumda fonksiyon render sırasında hemen çalışır, tıklama beklenmez.\n\nEvent handler'lar genellikle component'in içinde tanımlanır ve state güncellemek, başka fonksiyonları çağırmak gibi işlemler yaparlar. Küçük ve tek satırlık işlemler için doğrudan arrow function da yazabilirsin.",
          s2c: `function EtkilesimOrnekleri() {
  const [mesaj, setMesaj] = useState("");
  const [renk, setRenk] = useState("#4a9eff");

  // Handler fonksiyonu ayrı tanımlamak — büyük işlemler için önerilir
  const handleTikla = () => {
    setMesaj("Butona tıklandı! ✅");
  };

  // Event objesini kullanmak — e parametresi
  const handleYaz = (e) => {
    setMesaj(e.target.value);       // e.target → eventi tetikleyen element
    // e.target.value → input'un mevcut değeri
  };

  // Parametre göndermek — arrow function ile sarmalıyoruz
  const handleRenkSec = (secilenRenk) => {
    setRenk(secilenRenk);
    setMesaj(\`Renk seçildi: \\\${secilenRenk}\`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* onClick — fonksiyonun kendisi verilir, () eklenmez! */}
      <button onClick={handleTikla}>Tıkla</button>

      {/* ❌ Yanlış — hemen çalışır, tıklama beklenmez */}
      {/* <button onClick={handleTikla()}>Tıkla</button> */}

      {/* onChange — klavye inputu için */}
      <input onChange={handleYaz} placeholder="Yaz..." />

      {/* Parametre göndermek için arrow function */}
      <div style={{ display: "flex", gap: 8 }}>
        {["#FF6B35", "#34d399", "#A78BFA"].map(c => (
          <button
            key={c}
            onClick={() => handleRenkSec(c)}   // arrow function ile sarmalıyoruz
            style={{ background: c, width: 32, height: 32, border: "none", borderRadius: "50%", cursor: "pointer" }}
          />
        ))}
      </div>

      {mesaj && <p style={{ color: renk, fontWeight: "bold" }}>{mesaj}</p>}
    </div>
  );
}`,
          s3h: "Event Objesi ve Yaygın Event Türleri",
          s3b: "Her event handler'a React tarafından otomatik olarak bir 'event objesi' gönderilir. Bu objeyi fonksiyonun parametresi olarak alabilirsin (genellikle e veya event diye adlandırılır). Event objesi, olayın detaylarını içerir: klavyede hangi tuşa basıldı, mouse'un koordinatları nerede, hangi element tetikledi...\n\nBir diğer önemli konu: event.preventDefault(). Bazı HTML elementleri varsayılan davranışlara sahip — bir form submit edildiğinde sayfa yenilenir, bir link tıklandığında yeni sayfaya gider. React uygulamalarında genellikle bu varsayılan davranışları engellemek istersin çünkü her şeyi kendin kontrol etmek istiyorsun.",
          s3c: `function EventObjesiOrnekleri() {
  const [bilgi, setBilgi] = useState("");

  // Klavye eventi — hangi tuşa basıldı?
  const handleTus = (e) => {
    if (e.key === "Enter") setBilgi("Enter'a basıldı! Form gönderildi.");
    if (e.key === "Escape") setBilgi("Escape'e basıldı! İptal edildi.");
    // e.key → "Enter", "a", "Shift", "ArrowUp" vb.
    // e.ctrlKey, e.altKey, e.shiftKey → modifier tuşlar
  };

  // Form submit — varsayılan davranışı engelle!
  const handleSubmit = (e) => {
    e.preventDefault();  // Sayfanın yenilenmesini engeller
    setBilgi("Form gönderildi! (Sayfa yenilenmedi ✅)");
  };

  // Mouse eventi — koordinatlar
  const handleMouse = (e) => {
    setBilgi(\`Mouse: x=\\\${e.clientX}, y=\\\${e.clientY}\`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

      {/* Form — e.preventDefault() olmazsa sayfa yenilenir */}
      <form onSubmit={handleSubmit}>
        <input
          onKeyDown={handleTus}
          placeholder="Enter'a bas ya da formu submit et..."
          style={{ marginRight: 8, padding: "8px 12px" }}
        />
        <button type="submit">Gönder</button>
      </form>

      {/* Mouse koordinatları */}
      <div
        onMouseMove={handleMouse}
        style={{ padding: 20, background: "#0d1b2e", borderRadius: 8, textAlign: "center", cursor: "crosshair" }}
      >
        Mouse'u buraya getir
      </div>

      {bilgi && (
        <div style={{ padding: "10px 16px", background: "#4a9eff18", border: "1px solid #4a9eff44", borderRadius: 8, fontSize: 13 }}>
          {bilgi}
        </div>
      )}
    </div>
  );
}`
        },
        t7: {
          title: "Conditional Rendering",
          s1h: "Koşullara Göre Farklı Şeyler Göstermek",
          s1b: "Gerçek bir uygulama hiçbir zaman her durumda aynı şeyi göstermez. Kullanıcı giriş yapmışsa profil sayfası gösterilir, yapmamışsa login formu. Veri yükleniyorsa spinner görünür, yüklenince veri görünür. Sepet boşsa 'Henüz ürün yok' yazısı çıkar, dolu ise ürün listesi gelir. İşte bu mantığa 'conditional rendering' diyoruz — Türkçesiyle koşullu render.\n\nReact'ta koşullu render yapmak saf JavaScript mantığıyla aynı; zaten JSX'in içindeki her şey JavaScript. Farklı senaryolar için farklı teknikler var ama hepsinin temelinde 'şu koşul doğruysa şunu döndür, yanlışsa şunu döndür' mantığı yatıyor. Bu teknikleri iyi öğrenmek, kodunu hem daha okunabilir hem de daha az hata içerir hale getirir.",
          s2h: "Ternary Operatör ile if/else",
          s2b: "JSX içinde normal if/else bloğu yazamazsın çünkü if bir statement'tır, expression değil. JSX yalnızca expression kabul eder. Bunun çözümü ternary operatördür: koşul ? doğruysa : yanlışsa. Tek satırda okunabilir bir if/else alternatifi.\n\nTernary operatörünü nested (iç içe) kullanmaktan kaçın — iki veya daha fazla iç içe ternary kodu okunamaz hale getirir. Birden fazla koşul varsa component'i extract etmek ya da koşulu önceden bir değişkene atamak çok daha temiz bir çözüm.",
          s2c: `function KullaniciPaneli({ girisYapildi, kullanici, yukleniyor }) {

  // ─── Yöntem 1: Önceden değişkene atama ───────────────
  // Karmaşık koşulları JSX dışında hesapla
  let icerik;
  if (yukleniyor) {
    icerik = <Spinner />;
  } else if (girisYapildi) {
    icerik = <ProfilSayfasi kullanici={kullanici} />;
  } else {
    icerik = <LoginFormu />;
  }

  return <div>{icerik}</div>;
}

// ─── Yöntem 2: JSX içinde ternary ────────────────────────
function KisaVersiyon({ girisYapildi, isim }) {
  return (
    <div>
      {/* Basit ternary */}
      <h1>{girisYapildi ? \`Hoş geldin, \\\${isim}!\` : "Lütfen giriş yapın"}</h1>

      {/* Element döndüren ternary */}
      {girisYapildi
        ? <button>Çıkış Yap</button>
        : <button>Giriş Yap</button>
      }

      {/* ❌ Kaçın — iç içe ternary okunamaz */}
      {/* {a ? b ? "aa" : "ab" : c ? "ba" : "bb"} */}
    </div>
  );
}`,
          s3h: "&& Operatörü ve null ile Gizleme",
          s3b: "Sadece bir koşul doğru olduğunda bir şey göstermek istiyorsan, 'yoksa hiçbir şey gösterme' anlamına gelen && operatörünü kullanırsın. sol && sağ ifadesinde, sol taraf false ise React hiçbir şey render etmez. Sol taraf true ise sağ taraftaki JSX render edilir.\n\nDikkatli olunması gereken bir tuzak var: sol tarafa sayısal değer koyma. 0 sayısı JavaScript'te falsy olduğundan && beklendiği gibi davranır ama React 0'ı yine de ekrana basar. Bunun yerine !! ile boolean'a çevirmek ya da ternary kullanmak daha güvenli.",
          s3c: `function BildirimPaneli({ bildirimler, kullanici, hata }) {
  return (
    <div>

      {/* && — koşul doğruysa göster, yanlışsa hiçbir şey */}
      {hata && (
        <div style={{ color: "red", padding: 12, background: "#fee2e2" }}>
          ⚠️ Hata: {hata}
        </div>
      )}

      {/* Kullanıcı varsa ismi göster */}
      {kullanici && <p>Merhaba, {kullanici.isim}</p>}

      {/* ⚠️ TUZAK — sayı 0 falsy ama ekrana basar! */}
      {bildirimler.length && <span>{bildirimler.length} bildirim</span>}
      {/* Eğer bildirimler.length === 0 ise, ekrana "0" basar! */}

      {/* ✅ Doğru — boolean'a çevir */}
      {bildirimler.length > 0 && <span>{bildirimler.length} bildirim</span>}

      {/* ─── null veya undefined döndürmek ────────────────── */}
      {/* Bir component hiçbir şey render etmemek istiyorsa null döndürür */}
      {kullanici?.admin && <AdminPanel />}

    </div>
  );
}

// Bir component null döndürebilir — ekranda hiçbir şey görünmez
function GizlenebilirBanner({ goster, mesaj }) {
  if (!goster) return null;  // Component render edilmez

  return (
    <div style={{ background: "#fef9c3", padding: 16, borderRadius: 8 }}>
      📢 {mesaj}
    </div>
  );
}`
        },
        t8: {
          title: "Lists & Keys",
          s1h: "Listeler Neden Özel Bir Konu?",
          s1b: "Hemen hemen her uygulamada listeler var: kullanıcı listesi, ürün listesi, bildirimler, yorumlar... Bu verilerin hepsi diziler olarak gelir ve her birini ayrı ayrı JSX olarak yazmak imkânsız. 10 ürünü tek tek yazmak yerine diziyi dönerek dinamik olarak render etmek gerekir.\n\nReact'ta bunu yapmanın standart yolu JavaScript'in map() metodudur. map() bir diziyi alır, her elemanı dönüştürür ve yeni bir dizi döndürür. JSX içinde bunu kullanarak her dizi elemanını bir React elementine dönüştürebilirsin. Bu yaklaşım hem kısa hem de esnek: veriler değiştiğinde (eleman eklendi, silindi, sıralandı) React listeyi otomatik olarak günceller.",
          s2h: "key Prop — Neden Zorunlu?",
          s2b: "Listeler render ederken React her elementten bir 'key' prop bekler. Bu prop'u vermezsen çalışır ama console'da uyarı alırsın; daha önemlisi, performans sorunlarına ve beklenmedik UI davranışlarına yol açar.\n\nPeki key neden gerekli? React, listedeki bir değişiklik olduğunda hangisi eklendi, hangisi silindi, hangisi güncellendi — bunu anlamak zorundadır. Bunun için her elemana benzersiz bir kimlik vermesi gerekir. key tam olarak bu kimlik. Key olarak tercih sırası şu: veriyle gelen benzersiz bir ID (veritabanı id'si), ardından stable bir string (e-posta, username). Son çare olarak index kullanılır ama bu özellikle liste sıralanabilir ya da filtrelenebilirse sorun çıkarır.",
          s2c: `function UrunListesi({ urunler }) {
  return (
    <ul>
      {urunler.map(urun => (
        // ✅ key olarak benzersiz id kullanıyoruz
        <li key={urun.id}>
          {urun.isim} — {urun.fiyat}₺
        </li>
      ))}
    </ul>
  );
}

// ─── Daha karmaşık liste render ───────────────────────────
function KullaniciListesi({ kullanicilar }) {
  // Liste boşsa farklı bir şey göster
  if (kullanicilar.length === 0) {
    return <p>Hiç kullanıcı bulunamadı.</p>;
  }

  return (
    <div>
      {kullanicilar.map(kullanici => (
        // key her zaman en dıştaki element üzerinde olmalı
        <KullaniciKarti key={kullanici.id} kullanici={kullanici} />
      ))}
    </div>
  );
}

function KullaniciKarti({ kullanici }) {
  return (
    <div style={{ padding: 16, borderBottom: "1px solid #eee" }}>
      <h3>{kullanici.isim}</h3>
      <p>{kullanici.email}</p>
    </div>
  );
}

// ─── Filtreleme ve Sıralama ───────────────────────────────
function AktilfKullanicilar({ kullanicilar }) {
  return (
    <ul>
      {kullanicilar
        .filter(k => k.aktif)               // Sadece aktifler
        .sort((a, b) => a.isim.localeCompare(b.isim)) // İsme göre sırala
        .map(k => (
          <li key={k.id}>{k.isim}</li>
        ))
      }
    </ul>
  );
}`,
          s3h: "İç İçe Listeler ve Dikkat Edilmesi Gerekenler",
          s3b: "Gerçek uygulamalarda iç içe listeler sık karşılaşılan bir durum. Örneğin kategoriler ve her kategorinin altında ürünler. Burada dikkat edilmesi gereken şey: her seviyedeki map() kendi key'ini kendi seviyesinde almalı.\n\nAyrıca listelerde sık yapılan bir hata: render içinde gereksiz hesaplama. Büyük listeleri filtrelemek ya da sıralamak her render'da yapılırsa performans sorunu çıkabilir. Bu tür işlemler için useMemo hook'u kullanılır — ama bu konu şimdilik kapsam dışı, ileri seviye bir optimizasyon.",
          s3c: `// ─── İç içe listeler ────────────────────────────────────
const kategoriler = [
  {
    id: "elektronik",
    isim: "Elektronik",
    urunler: [
      { id: 1, isim: "Laptop", fiyat: 15000 },
      { id: 2, isim: "Kulaklık", fiyat: 500 },
    ]
  },
  {
    id: "giyim",
    isim: "Giyim",
    urunler: [
      { id: 3, isim: "T-Shirt", fiyat: 150 },
      { id: 4, isim: "Ceket", fiyat: 800 },
    ]
  }
];

function KategoriListesi() {
  return (
    <div>
      {kategoriler.map(kategori => (
        // Dış listedeki key
        <div key={kategori.id}>
          <h2>{kategori.isim}</h2>
          <ul>
            {kategori.urunler.map(urun => (
              // İç listedeki key — kendi seviyesinde benzersiz olması yeterli
              <li key={urun.id}>
                {urun.isim}: {urun.fiyat}₺
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ─── Arama filtresi örneği ────────────────────────────────
function AranabilirListe({ ogeler }) {
  const [arama, setArama] = useState("");

  const filtrelenmis = ogeler.filter(o =>
    o.isim.toLowerCase().includes(arama.toLowerCase())
  );

  return (
    <div>
      <input
        value={arama}
        onChange={e => setArama(e.target.value)}
        placeholder="Ara..."
      />
      <p>{filtrelenmis.length} sonuç bulundu</p>
      {filtrelenmis.map(o => (
        <div key={o.id}>{o.isim}</div>
      ))}
    </div>
  );
}`
        },
        t9: {
          title: "Forms",
          s1h: "React'ta Formlar Neden Farklı?",
          s1b: "HTML'de bir form gönderildiğinde tarayıcı sayfayı yeniler ve form verilerini URL'ye ya da body'ye ekler. React uygulamalarında bu davranışı istemiyoruz — tüm kontrolü kendimiz istiyoruz. Ayrıca React'ta 'gerçek' kaynak state'tir: ne ekranda görünüyorsa state'te o olmalı, ne state'te varsa ekranda o görünmeli. Bu senkronizasyonu sağlamak için 'Controlled Components' (kontrollü bileşenler) pattern'ini kullanıyoruz.\n\nKontrollü component'te her input'un değeri bir state değişkenine bağlıdır ve kullanıcı bir şey yazdığında onChange ile state güncellenir. Bu döngü sayesinde input'un değerini istediğin zaman okuyabilir, değiştirebilir, sıfırlayabilir ya da doğrulayabilirsin. Tüm kontrol sende.",
          s2h: "Farklı Input Türleri ile Çalışmak",
          s2b: "Her input türü biraz farklı davranır. Text input için value ve onChange yeterli. Checkbox için value değil checked kullanırsın. Select (dropdown) için yine value ve onChange işe yarar. Textarea HTML'de self-closing değildir ama React'ta value prop'u alır.\n\nBüyük formlar için her input için ayrı ayrı state açmak yerine tek bir obje state'i kullanmak ve bu objeyi güncellemek daha temiz bir yaklaşım. Computed property names ([e.target.name]) kullanarak tüm inputları tek bir handler ile yönetebilirsin.",
          s2c: `import { useState } from 'react';

function KayitFormu() {
  const [form, setForm] = useState({
    isim: "",
    email: "",
    sifre: "",
    rol: "kullanici",
    sozlesme: false,
  });

  const [hatalar, setHatalar] = useState({});

  // Tüm inputlar için tek handler — e.target.name ile hangi alan olduğunu biliyoruz
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
      // Checkbox için checked, diğerleri için value
    }));
  };

  // Basit doğrulama
  const dogrula = () => {
    const yeniHatalar = {};
    if (!form.isim.trim()) yeniHatalar.isim = "İsim zorunlu";
    if (!form.email.includes("@")) yeniHatalar.email = "Geçersiz email";
    if (form.sifre.length < 6) yeniHatalar.sifre = "En az 6 karakter";
    if (!form.sozlesme) yeniHatalar.sozlesme = "Sözleşmeyi kabul etmelisin";
    return yeniHatalar;
  };

  const handleSubmit = (e) => {
    e.preventDefault();  // Sayfanın yenilenmesini engelle!
    const hataBulunanlar = dogrula();
    if (Object.keys(hataBulunanlar).length > 0) {
      setHatalar(hataBulunanlar);
      return;
    }
    console.log("Form verisi:", form);
    // API'ya gönder...
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>

      {/* Text input */}
      <div>
        <input name="isim" value={form.isim} onChange={handleChange} placeholder="İsim" />
        {hatalar.isim && <span style={{ color: "red", fontSize: 12 }}>{hatalar.isim}</span>}
      </div>

      {/* Email input */}
      <div>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
        {hatalar.email && <span style={{ color: "red", fontSize: 12 }}>{hatalar.email}</span>}
      </div>

      {/* Password input */}
      <div>
        <input name="sifre" type="password" value={form.sifre} onChange={handleChange} placeholder="Şifre" />
        {hatalar.sifre && <span style={{ color: "red", fontSize: 12 }}>{hatalar.sifre}</span>}
      </div>

      {/* Select (dropdown) */}
      <select name="rol" value={form.rol} onChange={handleChange}>
        <option value="kullanici">Kullanıcı</option>
        <option value="editor">Editör</option>
        <option value="admin">Admin</option>
      </select>

      {/* Checkbox */}
      <div>
        <label>
          <input name="sozlesme" type="checkbox" checked={form.sozlesme} onChange={handleChange} />
          {" "}Kullanım koşullarını kabul ediyorum
        </label>
        {hatalar.sozlesme && <span style={{ color: "red", fontSize: 12, display: "block" }}>{hatalar.sozlesme}</span>}
      </div>

      <button type="submit">Kayıt Ol</button>

      {/* Form önizlemesi */}
      <pre style={{ fontSize: 11, background: "#0d1b2e", padding: 12, borderRadius: 8 }}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </form>
  );
}`,
          s3h: "Uncontrolled Components ve useRef",
          s3b: "Her zaman controlled component kullanmak zorunda değilsin. Bazı durumlarda — özellikle büyük ve performans gerektiren formlarda ya da var olan bir kütüphaneyle entegrasyon yaparken — 'uncontrolled component' tercih edilir. Uncontrolled input'ta değeri state'te tutmazsın, doğrudan DOM'a erişmek için useRef kullanırsın.\n\nuseRef bir DOM elementi ya da herhangi bir değer tutmak için kullanılan ve değiştiğinde re-render tetiklemeyen özel bir hook. Uncontrolled formda sadece submit anında ref.current.value ile değeri okursun. Bu yaklaşım çok daha az render üretir ama anlık doğrulama, anlık karakter sayacı gibi özellikler için state gerekeceğinden her durumda ideal değildir.",
          s3c: `import { useRef } from 'react';

// ─── Uncontrolled Form örneği ─────────────────────────────
function HizliForm() {
  // useRef ile DOM elementine doğrudan erişiyoruz
  const isimRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit anında değerleri okuyoruz — anlık state yok
    const isim = isimRef.current.value;
    const email = emailRef.current.value;
    console.log({ isim, email });

    // Formu temizle
    isimRef.current.value = "";
    emailRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* ref ile bağlıyoruz — value ve onChange yok */}
      <input ref={isimRef} placeholder="İsim" defaultValue="" />
      <input ref={emailRef} placeholder="Email" defaultValue="" />
      <button type="submit">Gönder</button>
    </form>
  );
}

// ─── useRef'in başka kullanımı — Input'a odaklanmak ───────
function OtomatikOdaklanma() {
  const inputRef = useRef(null);

  const handleTikla = () => {
    inputRef.current.focus();  // DOM metodunu doğrudan çağırıyoruz
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Butona tıklayınca burada odaklanacak" />
      <button onClick={handleTikla}>Input'a Odaklan</button>
    </div>
  );
}`
        },
        t10: {
          title: "Component Lifecycle",
          s1h: "Lifecycle Nedir — Component'ler Neden 'Yaşar'?",
          s1b: "Her React component'inin bir yaşam döngüsü vardır. Tıpkı bir insanın doğması, yaşaması ve ölmesi gibi, component'ler de DOM'a eklenir (mount), güncellenir (update) ve DOM'dan kaldırılır (unmount). Bu üç aşamayı anlamak, useEffect'i doğru kullanmak, bellek sızıntılarını önlemek ve uygulamanın beklendiği gibi davranmasını sağlamak için kritik.\n\nClass component'lerin hâkim olduğu eski React'ta lifecycle için özel metodlar vardı: componentDidMount, componentDidUpdate, componentWillUnmount. Fonksiyonel component'lerin yaygınlaşmasıyla birlikte tüm bu metodların yerini useEffect aldı. Tek bir hook, lifecycle'ın her aşamasını yönetebiliyor — bağımlılık dizisi bu yönetimin anahtarı.",
          s2h: "Mount, Update ve Unmount Aşamaları",
          s2b: "Mount aşaması, component'in ilk kez DOM'a eklendiği andır. Bu an genellikle API'dan veri çekmek, event listener eklemek, third-party kütüphaneleri başlatmak gibi 'ilk kurulum' işlemleri için kullanılır. useEffect(() => { ... }, []) ile bu anı yakalarsın.\n\nUpdate aşaması, state ya da props değiştiğinde gerçekleşir. React bunu algılar, component'i yeniden render eder ve bağımlılık dizisindeki değerleri kontrol eder. Eğer herhangi bir bağımlılık değiştiyse ilgili useEffect tekrar çalışır.\n\nUnmount aşaması en çok göz ardı edilen ama çok önemli bir aşama. Component DOM'dan kalktığında temizlik yapılmazsa bellek sızıntısı oluşur. Örneğin, mount esnasında bir WebSocket bağlantısı açtın ama unmount'ta kapatmadın — bu bağlantı arka planda çalışmaya devam eder ve zamanla uygulamayı yavaşlatır.",
          s2c: `import { useState, useEffect } from 'react';

// ─── Lifecycle'ın Tüm Aşamaları ──────────────────────────
function KullaniciBilgisi({ userId }) {
  const [kullanici, setKullanici] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);

  // ─── MOUNT + UPDATE ────────────────────────────────────
  // userId değiştiğinde yeniden çalışır (hem mount hem update)
  useEffect(() => {
    setYukleniyor(true);
    let iptalEdildi = false;  // Race condition'ı önlemek için

    fetch(\`https://jsonplaceholder.typicode.com/users/\\\${userId}\`)
      .then(res => res.json())
      .then(data => {
        if (!iptalEdildi) {   // Component hâlâ mount'taysa güncelle
          setKullanici(data);
          setYukleniyor(false);
        }
      });

    // ─── UNMOUNT (Cleanup) ──────────────────────────────
    return () => {
      iptalEdildi = true;     // Component unmount oldu, state güncelleme!
    };
  }, [userId]);

  if (yukleniyor) return <p>Yükleniyor...</p>;
  if (!kullanici) return null;
  return <h2>{kullanici.name}</h2>;
}

// ─── Unmount'u görünür kılmak ─────────────────────────────
function Ana() {
  const [goster, setGoster] = useState(true);

  return (
    <div>
      <button onClick={() => setGoster(g => !g)}>
        {goster ? "Component'i Kaldır" : "Component'i Ekle"}
      </button>
      {goster && <DogumOlumLogger />}
    </div>
  );
}

function DogumOlumLogger() {
  useEffect(() => {
    console.log("🟢 MOUNT: Component DOM'a eklendi");

    return () => {
      console.log("🔴 UNMOUNT: Component DOM'dan kaldırıldı");
    };
  }, []);

  return <div>Ben varım!</div>;
}`,
          s3h: "Yaygın Lifecycle Senaryoları ve Hatalar",
          s3b: "Lifecycle'ı anladıktan sonra birkaç yaygın senaryo ve tuzak daha var. Birincisi: sonsuz döngü. useEffect içinde bir state güncelliyorsun ve o state'i bağımlılık dizisine eklemek zorunda kalıyorsun — bu her render'da useEffect'i, useEffect her seferinde state'i güncellediği için sonsuz döngüye giriyor. Çözümü genellikle state güncelleme mantığını effect dışına taşımak ya da koşula bağlamak.\n\nİkincisi: stale closure (eski değerleri kapan fonksiyonlar). useEffect içinde state okuyorsun ama bağımlılık dizisine eklemediysen, effect her zaman eski değeri görür. Bu sessiz hatalar en sinir bozucu React sorunlarından biridir. ESLint'in exhaustive-deps kuralı tam olarak bunu yakalamak için var.",
          s3c: `// ─── Senaryo 1: Sonsuz Döngüyü Önlemek ──────────────────
function DogrudanGuncelleme({ userId }) {
  const [veri, setVeri] = useState(null);

  // ❌ Sonsuz döngü — veri her güncellenince effect tekrar çalışır
  // useEffect(() => {
  //   fetchVeri().then(d => setVeri(d));
  // }, [veri]);  // veri bağımlılık olmamalı!

  // ✅ Doğru — sadece userId değişince çalıştır
  useEffect(() => {
    fetchVeri(userId).then(d => setVeri(d));
  }, [userId]);

  return <div>{JSON.stringify(veri)}</div>;
}

// ─── Senaryo 2: Birden fazla bağımsız effect ─────────────
function GelismisComponent({ userId, tema }) {
  const [kullanici, setKullanici] = useState(null);

  // Her effect tek bir sorumluluğa sahip olmalı
  // Effect 1: Kullanıcı verisini çek
  useEffect(() => {
    fetch(\`/api/users/\\\${userId}\`)
      .then(r => r.json())
      .then(setKullanici);
  }, [userId]);

  // Effect 2: Tema değişince belge başlığını güncelle
  useEffect(() => {
    document.title = \`\\\${tema} Modu\`;
  }, [tema]);

  // Effect 3: Sadece ilk yüklemede çalışır
  useEffect(() => {
    console.log("Uygulama başladı!");
  }, []);

  return <div>...</div>;
}

// ─── Senaryo 3: Abortcontroller ile Fetch İptali ─────────
function IptalEdilebilenFetch({ sorgu }) {
  const [sonuclar, setSonuclar] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(\`/api/ara?q=\\\${sorgu}\`, { signal: controller.signal })
      .then(r => r.json())
      .then(setSonuclar)
      .catch(err => {
        if (err.name === "AbortError") return; // İptal edildi, hata değil
        console.error(err);
      });

    // sorgu değişince önceki isteği iptal et
    return () => controller.abort();
  }, [sorgu]);

  return <ul>{sonuclar.map(s => <li key={s.id}>{s.isim}</li>)}</ul>;
}`
        }
      }
    }
  },
  en: {
    translation: {
      nav: { part1: "Part 1 (Fundamentals)", part2: "Part 2 (Advanced)", createdBy: "Created by:" },
      page1: {
        title: "React Fundamentals",
        subtitle: "Part 1 / 2 · Topics 01–05",
        topicsLabel: "Topics",
        inPart2: "In Part 2",
        part2Topics: ["06 · Event Handling", "07 · Conditional Render", "08 · Lists & Keys", "09 · Forms", "10 · Lifecycle"],
        prev: "← Previous",
        next: "Next →",
        code: { copy: "Copy", copied: "✓ Copied" },
        diagrams: {
          appTitle: "How Does a React App Look?",
          appLabel: "The entire application",
          appFooter: "Each box is an independent component. They can be nested and reused.",
          jsxTitle: "JSX → JavaScript Transformation",
          jsxWrite: "You write (JSX):",
          jsxBabel: "Babel",
          jsxSee: "Browser sees (JS):",
          jsxCode1: `<h1 className="title">\n  Hello {name}\n</h1>`,
          jsxCode2: `React.createElement(\n  "h1",\n  { className: "title" },\n  "Hello ", name\n)`,
          jsxFooter: "JSX is actually pure JavaScript. A tool called Babel translates JSX into React.createElement calls.",
          propsTitle: "Props — One-Way Data Flow",
          propsParent: "Parent Component",
          propsCode1: "name = \"John\"",
          propsCode2: "age = 22",
          propsCode3: "isActive = true",
          propsArrowText: "props",
          propsArrow: "only goes\nforward",
          propsChild: "Child Component",
          propsCode4: "function Card({ name, age })",
          propsCode5: "// name = 'John'",
          propsCode6: "// age = 22",
          propsError: "❌ Cannot mutate Props!\nRead-only",
          stateTitle: "State Cycle — Live Demo",
          stateLabel: "count",
          stateBtn1: "setCount(count + 1)",
          stateBtn2: "setCount(count - 1)",
          stateBtn3: "setCount(0)",
          stateFooter: "Click the button — React re-renders the component when state changes.",
          stateCycle: "State Cycle:",
          stateSteps: ["User clicks button", "setCount() called", "React updates state", "Component re-renders", "Screen shows new value"],
          effectTitle: "useEffect — Execution Timing by Dependency Array",
          effectWhen: "WHEN IT RUNS:",
          effectBoxes: [
            { code: "useEffect(() => { ... })", label: "NO dependency array", when: "Runs after every render", usage: "⚠️ Rarely used", timeline: ["Initial render", "State change", "Props change", "Everything..."] },
            { code: "useEffect(() => { ... }, [])", label: "Empty array [ ]", when: "Only when component mounts", usage: "✅ Most common — for API calls", timeline: ["Only initial render"] },
            { code: "useEffect(() => { ... }, [userId])", label: "Populated array [userId]", when: "Initial render + when userId changes", usage: "✅ For dependent data", timeline: ["Initial render", "userId: 1→2", "userId: 2→5"] }
          ]
        },
        t1: {
          title: "What is a Component?",
          s1h: "Core Idea: Everything is a Piece",
          s1b: "When you think of a web page; you see a menu at the top, cards in the middle, and a footer. In traditional development, all of these would be written in one large HTML file. React solves this: divide the page into small, reusable pieces called 'Components'.\n\nYou can think of a component as a Lego brick. While each piece may seem meaningless on its own, you can build complex structures by putting them together. For example, you write a 'Button' component and use it dozens of times across the application.",
          s2h: "How to Write a Component?",
          s2b: "Modern component writing in React is extremely simple: just a JavaScript function. This function returns an HTML-like structure (JSX). That's it. Complex class structures are left behind.\n\nThe only rule: component names must start with a capital letter. React recognizes capitalized names as components, and lowercase as standard HTML elements.",
          s2c: `// ✅ Correct — starts with a capital letter, function returns JSX
function WelcomeMessage() {
  return (
    <div>
      <h1>Welcome to React!</h1>
      <p>This is your first component.</p>
    </div>
  );
}

// Usage — just like an HTML tag
function App() {
  return (
    <div>
      <WelcomeMessage />
      <WelcomeMessage />  {/* Same component twice! */}
    </div>
  );}`,
          s3h: "Nesting Components (Composition)",
          s3b: "One of React's most powerful features is composition — the ability to use components inside each other. You can break a large component into smaller parts, develop them independently, and bring them back together.\n\nThink of an e-commerce site: Instead of writing dozens of product cards individually, you write a 'ProductCard' component and reuse it. Even if the product's data changes, the structure remains the same.",
          s3c: `// Small components
function Avatar() {
  return <img src="profile.jpg" style={{ borderRadius: "50%", width: 50 }} />;
}

function NameTag({ name, title }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{title}</p>
    </div>
  );
}

// Larger component combining them
function ProfileCard() {
  return (
    <div style={{ display: "flex", gap: 12, padding: 16, border: "1px solid #ddd" }}>
      <Avatar />
      <NameTag name="John Doe" title="Frontend Developer" />
    </div>
  );
}

// Using them in our App
function App() {
  return (
    <div>
      <ProfileCard />
      <ProfileCard />  {/* We can pass different data each time */}
    </div>
  );}`
        },
        t2: {
          title: "JSX Syntax",
          s1h: "What is JSX and Why Do We Use It?",
          s1b: "JSX (JavaScript XML) is an extension that allows you to write HTML-like syntax inside JavaScript code. It might look strange at first, but this approach has a powerful reason: keeping UI logic and appearance in the same place.\n\nIn the old approach, HTML and JS were separated. With JSX, you write the logic and the layout side by side.\n\nImportant point: JSX is actually transformed into pure JavaScript. Browsers do not recognize JSX. Babel converts it into React.createElement() calls.",
          s2h: "Basic JSX Rules",
          s2b: "First rule: Every component must return a single root element. You cannot return two separate elements side-by-side. The solution is either wrapping them in a div or using React's special 'Fragment' syntax (<> </ >).\n\nSecond rule: Some HTML words are reserved words in JavaScript. Therefore, in JSX, we write className instead of class, and htmlFor instead of for.",
          s2c: `// ❌ Wrong — cannot return two root elements side by side
function WrongComposition() {
  return (
    <h1>Title</h1>
    <p>Paragraph</p>   // Throws an error!
  );
}

// ✅ Correct — wrapped in a div
function CorrectDiv() {
  return (
    <div>
      <h1>Title</h1>
      <p>Paragraph</p>
    </div>
  );
}

// ✅ Correct — Using Fragment (does not add extra element to DOM)
function WithFragment() {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
}

// ⚠️ JSX features different from HTML
function Differences() {
  return (
    <div
      className="container"       // class NOT → className
      style={{ color: "red" }}    // String NOT → object (double braces)
    >
      <label htmlFor="input">     // for NOT → htmlFor
        Name:
      </label>
      <input id="input" />        // Self closing tags must end with />
    </div>
  );
}`,
          s3h: "JavaScript Expressions with Curly Braces { }",
          s3b: "When you open curly braces inside JSX, you transition into the JavaScript world. Here you can write any JS expression — variables, calculations, conditional expressions. The only limitation: statements like if/else cannot go here.\n\nThis mechanism makes creating dynamic content very easy. Showing a user's name, rendering a list, showing content based on a condition — all handled within { }.",
          s3c: `function DynamicContent() {
  const name = "Jane";
  const score = 87;
  const isActive = true;
  const colors = ["Red", "Green", "Blue"];

  return (
    <div>
      {/* Variable */}
      <p>Hello, {name}!</p>

      {/* Calculation */}
      <p>Score: {score} — Grade: {score >= 85 ? "A" : "B"}</p>

      {/* Conditional render — && operator */}
      {isActive && <span style={{ color: "green" }}>🟢 Online</span>}

      {/* Looping over array — map */}
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>   // key is important!
        ))}
      </ul>

      {/* Inline style — passed as object */}
      <p style={{ fontSize: 18, fontWeight: "bold", color: "#4a9eff" }}>
        Styled text
      </p>
    </div>
  );
}`
        },
        t3: {
          title: "Props",
          s1h: "What are Props and Why Are They Necessary?",
          s1b: "Components are reusable. So, how will each 'ProductCard' show a different product name? This is where props come in.\n\nProps (short for properties) is the way to pass data from a parent component to a child component. Just like giving an attribute to an HTML element. You can pass string, number, boolean, array, object, even another component.\n\nThe best analogy: like giving arguments to a function. A function produces different results because it takes different arguments.",
          s2h: "How to Send and Receive Props?",
          s2b: "Sending props is simple: you write them as HTML attributes when using the component. Use quotes for strings, curly braces for everything else.\n\nOn the child component side, destructuring the props directly inside the parameter list like { name, price } is the most common and readable method.",
          s2c: `// ─── Child Component ──────────────────────────────
function ProductCard({ name, price, inStock, category }) {
  // Props come here as parameters (destructuring)
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 16,
      opacity: inStock ? 1 : 0.5   // boolean prop usage
    }}>
      <span style={{ fontSize: 11, background: "#e0e7ff", padding: "2px 8px", borderRadius: 20 }}>
        {category}
      </span>
      <h3 style={{ marginTop: 8 }}>{name}</h3>
      <p style={{ color: "#4a9eff", fontWeight: "bold" }}>\\\${price}</p>
      <p style={{ color: inStock ? "green" : "red" }}>
        {inStock ? "✅ In Stock" : "❌ Out of Stock"}
      </p>
    </div>
  );
}

// ─── Parent Component ──────────────────────────────
function Store() {
  const products = [
    { id: 1, name: "Mechanical Keyboard", price: 120, inStock: true, category: "Accessories" },
    { id: 2, name: "4K Monitor", price: 850, inStock: false, category: "Screens" },
    { id: 3, name: "USB Hub", price: 35, inStock: true, category: "Accessories" },
  ];

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {products.map(product => (
        // Spreading the object to pass all fields as props
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}`,
          s3h: "Props are Read-Only — Why Is This So Important?",
          s3b: "The most critical feature of props is this: a child component cannot change the props it receives. This rule is the basis of React's 'one-way data flow' principle.\n\nIn large applications, tracing where data comes from can be difficult. When props are read-only, you can easily trace the data flow: always from top to bottom. If a child component wants to change something, it sends a 'notification' to the parent.",
          s3c: `function WrongProp({ count }) {
  // ❌ WRONG — trying to mutate props directly
  // count = count + 1;  // This throws a React error!

  return <p>{count}</p>;
}

// ✅ CORRECT APPROACH — Parent holds state, child only reads
function CounterApp() {
  const [count, setCount] = useState(0); // state in parent

  return (
    <div>
      <DisplayPanel value={count} />       {/* only reads */}
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}

function DisplayPanel({ value }) {
  // Does not mutate the prop, just displays it
  return <h2>Value: {value}</h2>;
}

// ─── Default Props ──────────────────
function Badge({ text = "Default Badge", color = "#4a9eff", large = false }) {
  return (
    <span style={{
      color: color,
      fontSize: large ? 18 : 13,
      fontWeight: "bold",
      padding: "4px 12px",
      background: color + "22",
      borderRadius: 20
    }}>
      {text}
    </span>
  );
}`
        },
        t4: {
          title: "State & useState",
          s1h: "What is State — How is it different from Props?",
          s1b: "Props come from outside and are immutable. State, however, lives inside the component itself and can change over time.\n\nThe magic of State is this: React automatically re-renders the component when state changes. You simply say 'this value changed', and React handles the rest. No manual DOM manipulation is needed.",
          s2h: "How Does the useState Hook Work?",
          s2b: "useState is React's most fundamental hook. It returns an array: the first element is the current value, and the second element is the setter function used to update this value.\n\nYou can pass the new value directly to the setter function or provide a callback function. The callback is especially important when updating based on the previous state.",
          s2c: `import { useState } from 'react';

// ─── Basic State Example ─────────────────────────────────
function LikeButton() {
  const [likes, setLikes] = useState(0);      // Number state
  const [isLiked, setIsLiked] = useState(false); // Boolean state

  const handleClick = () => {
    if (isLiked) {
      setLikes(l => l - 1);
      setIsLiked(false);
    } else {
      setLikes(l => l + 1);
      setIsLiked(true);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{ color: isLiked ? "red" : "gray" }}
    >
      {isLiked ? "❤️" : "🤍"} {likes} likes
    </button>
  );
}

// ─── Object State ─────────────────────────────────────────
function FormExample() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  const handleChange = (field, value) => {
    // ❌ Wrong: form.name = "John" — React won't notice!
    // ✅ Correct: Copy with Spread, update only what changed
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => handleChange("name", e.target.value)}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => handleChange("email", e.target.value)}
      />
      <p>Preview: {form.name} — {form.email}</p>
    </div>
  );}`,
          s3h: "Common Mistakes When Updating State",
          s3b: "The biggest mistake: trying to mutate the state directly. Writing `count++` or calling `array.push()` prevents React from noticing the change. React uses reference equality to detect changes. That's why you always need to create a new object or array — the spread operator is perfect for this.",
          s3c: `// ─── ARRAY STATE MANAGEMENT ─────────────────────────────────
function TaskList() {
  const [tasks, setTasks] = useState(["Learn React", "Build a project"]);
  const [newTask, setNewTask] = useState("");

  // ✅ Adding an item — new array with spread
  const add = () => {
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, newTask]);
    setNewTask("");
  };

  // ✅ Removing an item — new array with filter
  const remove = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  // ❌ WRONG — push mutates, React can't see it
  // const wrongAdd = () => { tasks.push("New"); setTasks(tasks); }

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="New task..."
          onKeyDown={e => e.key === "Enter" && add()}
        />
        <button onClick={add}>Add</button>
      </div>
      {tasks.map((task, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
          <span>{task}</span>
          <button onClick={() => remove(i)} style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}>✕</button>
        </div>
      ))}
    </div>
  );
}`
        },
        t5: {
          title: "useEffect",
          s1h: "Why does useEffect Exist? What are Side Effects?",
          s1b: "React components should produce a pure output. But in practice, an app needs to fetch data from an API, change the document title, or set a timer. These are 'side effects'.\n\nuseEffect solves exactly this problem: 'Run this code, but after completing the render process and only under the condition I specify.'",
          s2h: "Dependency Array — The Heart of useEffect",
          s2b: "The dependency array entirely determines the hook's behavior. An incorrectly set dependency array leads to infinite loops or stale data.\n\nThe practical rule: add every variable you use inside useEffect to the dependency array. When you provide an empty array [], you're saying 'run it only when the component first mounts'.",
          s2c: `import { useState, useEffect } from 'react';

// ─── Most Common Usage: API Call on Mount ─────
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Immediate async function for async/await
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Data could not be loaded!");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // [] → runs only when the component first mounts

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <ul>
      {users.slice(0, 5).map(u => (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  );
}`,
          s3h: "Cleanup Function — Housekeeping",
          s3b: "There's an important feature of useEffect: the cleanup function. You can return a function from within useEffect. React calls this before the component unmounts or before the effect runs again.\n\nThis is crucial for clearing intervals or removing event listeners to prevent memory leaks.",
          s3c: `// ─── Cleanup Example 1: Event Listener ─────────────────
function MousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const track = (e) => setPos({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", track); // Added

    // ✅ Cleanup — delete listener when component unmounts
    return () => {
      window.removeEventListener("mousemove", track);
    };
  }, []); // only add once

  return <p>Mouse: {pos.x}, {pos.y}</p>;
}

// ─── Cleanup Example 2: Timer / Interval ─────────────────
function Countdown({ seconds }) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft <= 0) return; // Stops when finished

    const interval = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(interval); // ✅ Cleanup!
  }, [timeLeft]);

  return (
    <div>
      <p style={{ fontSize: 40, fontWeight: "bold" }}>{timeLeft}</p>
      {timeLeft === 0 && <p style={{ color: "green" }}>⏱ Time is up!</p>}
    </div>
  );
}

// ─── Triggering based on Dependencies ─────────────────────────
function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) { setResults([]); return; }

    // Wait 300ms, then search (debounce)
    const timer = setTimeout(async () => {
      const res = await fetch(\`/api/search?q=\\\${query}\`);
      const data = await res.json();
      setResults(data);
    }, 300);

    return () => clearTimeout(timer); // Cancel previous timer
  }, [query]); // Re-runs when query changes

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." />
      {results.map(s => <div key={s.id}>{s.name}</div>)}
    </div>
  );
}`
        }
      },
      page2: {
        title: "React Fundamentals",
        subtitle: "Part 2 / 2 · Topics 06–10",
        topicsLabel: "Topics",
        completedItems: ["01 · Component", "02 · JSX", "03 · Props", "04 · useState", "05 · useEffect"],
        completedText: "Completed ✓",
        prev: "← Previous",
        next: "Next →",
        finishBtn: "🎉 Completed!",
        graduationTitle: "You Completed React Fundamentals!",
        graduationDesc: "Component, JSX, Props, State, useEffect, Events, Conditional Render,\nLists & Keys, Forms and Lifecycle — you are ready for the internship. 🚀",
        diagrams: {
          eventTitle: "▸ Event Flow — Click and Observe",
          eventTrigger: "Trigger different events:",
          eventLogLabel: "Event log:",
          eventNoLog: "No events yet...",
          eventBtnClick: "Click (onClick)",
          eventBtnClickLog: "🖱️ onClick — Button clicked",
          eventInputFocusLog: "🔵 onFocus — Input focused",
          eventInputBlurLog: "⚪ onBlur — Input lost focus",
          eventInputChangeLog: "✏️ onChange —",
          eventInputPlaceholder: "Type / click / exit...",
          eventHoverText: "Hover (mouse enter)",
          eventHoverEnterLog: "🟢 onMouseEnter — Mouse entered",
          eventHoverLeaveLog: "🔴 onMouseLeave — Mouse left",
          condTitle: "▸ Conditional Rendering — Same Place, Different Output",
          condBtn_yukleniyor: "loading",
          condBtn_hata: "error",
          condBtn_bos: "empty",
          condBtn_dolu: "success",
          condStateLoad: "⏳ Data is loading...",
          condStateErr: "❌ An error occurred. Please try again.",
          condStateEmpty: "📭 No content to display.",
          condStateSucc: "✅ Data loaded successfully!",
          condFooter: "→ The same component renders 4 different UI states based on state",
          listTitle: "▸ Key Prop — How React Tracks Elements?",
          listManage: "Manage List:",
          listReactSees: "What React sees:",
          listAddBtn: "+ Add Element",
          listNewItem: "New Item",
          listCode: `{items.map(item => (\n  <div key={item.id}>\n    {item.name}\n  </div>\n))}\n\n// With the 'key' prop, React knows\n// exactly which element was\n// changed, deleted, or added.`,
          formsTitle: "▸ Controlled Input — State and View Always in Sync",
          formsInputLabel: "Controlled input:",
          formsPlaceholder: "Start typing...",
          formsLimitWarn: "⚠️ Limit reached!",
          formsCharCount: "characters",
          formsClearBtn: "Clear",
          formsStateLabel: "Current State Value:",
          formsFooter: "→ value prop reads from state\n→ onChange updates the state\n→ Both are perfectly synced",
          lcTitle: "▸ Component Lifecycle",
          lcMountPhase: "Birth",
          lcMount1: "Component is added to the DOM",
          lcMount1Sub: "Initial render occurs",
          lcMount2: "useEffect(fn, []) runs",
          lcMount2Sub: "API calls, event listener setup",
          lcUpdatePhase: "Growth",
          lcUpdate1: "State or props change",
          lcUpdate1Sub: "setSomething() is called",
          lcUpdate2: "Component re-renders",
          lcUpdate2Sub: "React compares the Virtual DOM",
          lcUpdate3: "useEffect(fn, [dep]) runs",
          lcUpdate3Sub: "Only for changed dependencies",
          lcUnmountPhase: "Death",
          lcUnmount1: "Component is removed from DOM",
          lcUnmount1Sub: "Page change, conditional render off",
          lcUnmount2: "useEffect cleanup function runs",
          lcUnmount2Sub: "Event listener, timer, abortController cleanup"
        },
        t6: {
          title: "Event Handling",
          s1h: "Managing User Interactions",
          s1b: "A web application doesn't just show data; it must react to user clicks, typing, scrolling, and form submissions. This mechanism is called 'event handling.' The browser produces an 'event' when a user does something — like a click, key press, or mouse movement. React captures these events and passes them to the functions you write.\n\nIn traditional JavaScript, you would do this: document.getElementById('button').addEventListener('click', function). In React, there is a much more natural and readable syntax: you provide the event handler directly as an attribute in JSX. This approach allows you to understand which element reacts to which event at a single glance.",
          s2h: "Writing and Binding Event Handlers",
          s2b: "In React, event handlers are written in camelCase: onClick instead of onclick, onMouseEnter instead of onmouseenter. This is a small but important difference. Also, you provide the function itself to the event handler, you do not call it. onClick={handleClick} is correct; onClick={handleClick()} is wrong — in the second case, the function executes immediately during render without waiting for a click.\n\nEvent handlers are usually defined inside the component and perform actions like updating state or calling other functions. For small, single-line actions, you can also write an inline arrow function.",
          s2c: `function InteractionExamples() {
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("#4a9eff");

  // Define handler function separately — recommended for large logic
  const handleClick = () => {
    setMessage("Button clicked! ✅");
  };

  // Using the event object — parameter 'e'
  const handleType = (e) => {
    setMessage(e.target.value); // e.target → element that triggered the event
  };

  // Passing parameters — wrap with an arrow function
  const handleColorSelect = (selectedColor) => {
    setColor(selectedColor);
    setMessage(\`Color selected: \\\${selectedColor}\`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* onClick — provide the function itself, don't add ()! */}
      <button onClick={handleClick}>Click</button>

      {/* ❌ Wrong — executes immediately, doesn't wait for click */}
      {/* <button onClick={handleClick()}>Click</button> */}

      {/* onChange — for keyboard input */}
      <input onChange={handleType} placeholder="Type..." />

      {/* Wrapping with arrow function to pass parameters */}
      <div style={{ display: "flex", gap: 8 }}>
        {["#FF6B35", "#34d399", "#A78BFA"].map(c => (
          <button
            key={c}
            onClick={() => handleColorSelect(c)}   // wrapped with arrow function
            style={{ background: c, width: 32, height: 32, border: "none", borderRadius: "50%", cursor: "pointer" }}
          />
        ))}
      </div>

      {message && <p style={{ color: color, fontWeight: "bold" }}>{message}</p>}
    </div>
  );
}`,
          s3h: "Event Object and Common Event Types",
          s3b: "Every event handler receives an 'event object' automatically sent by React. You can receive this object as a parameter in your function (usually named e or event). The event object contains details about the event: which key was pressed, where the mouse coordinates are, which element triggered it...\n\nAnother important topic: event.preventDefault(). Some HTML elements have default behaviors — when a form is submitted the page reloads, when a link is clicked it navigates. In React apps, you usually want to prevent these default behaviors because you want to control everything yourself.",
          s3c: `function EventObjectExamples() {
  const [info, setInfo] = useState("");

  // Keyboard event — which key was pressed?
  const handleKey = (e) => {
    if (e.key === "Enter") setInfo("Enter pressed! Form submitted.");
    if (e.key === "Escape") setInfo("Escape pressed! Cancelled.");
    // e.key → "Enter", "a", "Shift", "ArrowUp" etc.
    // e.ctrlKey, e.altKey, e.shiftKey → modifier keys
  };

  // Form submit — prevent default behavior!
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevents page reload
    setInfo("Form submitted! (Page didn't reload ✅)");
  };

  // Mouse event — coordinates
  const handleMouse = (e) => {
    setInfo(\`Mouse: x=\\\${e.clientX}, y=\\\${e.clientY}\`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

      {/* Form — without e.preventDefault() the page would reload */}
      <form onSubmit={handleSubmit}>
        <input
          onKeyDown={handleKey}
          placeholder="Press Enter or submit form..."
          style={{ marginRight: 8, padding: "8px 12px" }}
        />
        <button type="submit">Submit</button>
      </form>

      {/* Mouse coordinates */}
      <div
        onMouseMove={handleMouse}
        style={{ padding: 20, background: "#0d1b2e", borderRadius: 8, textAlign: "center", cursor: "crosshair" }}
      >
        Hover your mouse here
      </div>

      {info && (
        <div style={{ padding: "10px 16px", background: "#4a9eff18", border: "1px solid #4a9eff44", borderRadius: 8, fontSize: 13 }}>
          {info}
        </div>
      )}
    </div>
  );
}`
        },
        t7: {
          title: "Conditional Rendering",
          s1h: "Displaying Different Things Based on Conditions",
          s1b: "A real-world app never shows the same thing in every situation. If the user is logged in, the profile page is shown; if not, the login form. If data is loading, a spinner appears; once loaded, the data is visible. If the cart is empty, 'No items yet' appears, if full, the item list. This logic is called 'conditional rendering'.\n\nConditional rendering in React is the same as pure JavaScript logic; everything inside JSX is already JavaScript. There are different techniques for different scenarios, but they all fundamentally follow the logic of 'if this condition is true return this, if false return that'. Learning these techniques makes your code more readable and less prone to errors.",
          s2h: "Ternary Operator vs if/else",
          s2b: "You cannot write a normal if/else block inside JSX because 'if' is a statement, not an expression. JSX only accepts expressions. The solution is the ternary operator: condition ? true : false. A readable if/else alternative in a single line.\n\nAvoid using nested ternary operators — two or more nested ternaries make the code unreadable. If there are multiple conditions, extracting the component or assigning the condition to a variable beforehand is a much cleaner solution.",
          s2c: `function UserPanel({ isLoggedIn, user, isLoading }) {

  // ─── Method 1: Assigning to a variable beforehand ───────────────
  // Calculate complex conditions outside JSX
  let content;
  if (isLoading) {
    content = <Spinner />;
  } else if (isLoggedIn) {
    content = <ProfilePage user={user} />;
  } else {
    content = <LoginForm />;
  }

  return <div>{content}</div>;
}

// ─── Method 2: Ternary inside JSX ────────────────────────
function ShortVersion({ isLoggedIn, name }) {
  return (
    <div>
      {/* Simple ternary */}
      <h1>{isLoggedIn ? \`Welcome, \\\${name}!\` : "Please log in"}</h1>

      {/* Ternary returning elements */}
      {isLoggedIn
        ? <button>Logout</button>
        : <button>Login</button>
      }

      {/* ❌ Avoid — nested ternaries are unreadable */}
      {/* {a ? b ? "aa" : "ab" : c ? "ba" : "bb"} */}
    </div>
  );
}`,
          s3h: "The && Operator and Hiding with null",
          s3b: "If you only want to show something when a condition is true and nothing otherwise, you use the && operator. In the expression left && right, if the left side is false, React renders nothing. If the left side is true, the right side JSX is rendered.\n\nThere is a pitfall to be careful of: putting a numeric value on the left side. Because the number 0 is falsy in JavaScript, && behaves as expected but React still prints the 0 to the screen. Instead, converting to boolean with !! or using a ternary is safer.",
          s3c: `function NotificationPanel({ notifications, user, error }) {
  return (
    <div>

      {/* && — show if condition is true, nothing if false */}
      {error && (
        <div style={{ color: "red", padding: 12, background: "#fee2e2" }}>
          ⚠️ Error: {error}
        </div>
      )}

      {/* If user exists, show name */}
      {user && <p>Hello, {user.name}</p>}

      {/* ⚠️ PITFALL — number 0 is falsy but prints to screen! */}
      {notifications.length && <span>{notifications.length} notifications</span>}
      {/* If notifications.length === 0, it prints "0" to the screen! */}

      {/* ✅ Correct — convert to boolean */}
      {notifications.length > 0 && <span>{notifications.length} notifications</span>}

      {/* ─── Returning null or undefined ────────────────── */}
      {/* If a component wants to render nothing, it returns null */}
      {user?.admin && <AdminPanel />}

    </div>
  );
}

// A component can return null — nothing appears on screen
function HideableBanner({ show, message }) {
  if (!show) return null;  // Component is not rendered

  return (
    <div style={{ background: "#fef9c3", padding: 16, borderRadius: 8 }}>
      📢 {message}
    </div>
  );
}`
        },
        t8: {
          title: "Lists & Keys",
          s1h: "Why are Lists a Special Topic?",
          s1b: "Almost every application has lists: user list, product list, notifications, comments... All this data comes as arrays and writing each one separately as JSX is impossible. Instead of writing 10 products one by one, you need to loop over the array and render them dynamically.\n\nThe standard way to do this in React is the JavaScript map() method. map() takes an array, transforms each element, and returns a new array. By using this inside JSX, you can transform each array element into a React element. This approach is both short and flexible: when the data changes (item added, removed, sorted), React updates the list automatically.",
          s2h: "key Prop — Why is it Mandatory?",
          s2b: "When rendering lists, React expects a 'key' prop for each element. If you don't provide it, it works but you get a warning in the console; more importantly, it leads to performance issues and unexpected UI behaviors.\n\nSo why is the key necessary? React needs to know which element was added, deleted, or updated when a change occurs in the list. For this, it must give each element a unique identity. The key is exactly this identity. The order of preference for the key is: a unique ID coming with the data (database id), then a stable string (email, username). As a last resort, the index is used, but this causes problems especially if the list can be sorted or filtered.",
          s2c: `function ProductList({ products }) {
  return (
    <ul>
      {products.map(product => (
        // ✅ using unique id as key
        <li key={product.id}>
          {product.name} — \${product.price}
        </li>
      ))}
    </ul>
  );
}

// ─── More complex list rendering ───────────────────────────
function UserList({ users }) {
  // If list is empty, show something else
  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div>
      {users.map(user => (
        // key must always be on the outermost element
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

function UserCard({ user }) {
  return (
    <div style={{ padding: 16, borderBottom: "1px solid #eee" }}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

// ─── Filtering and Sorting ───────────────────────────────
function ActiveUsers({ users }) {
  return (
    <ul>
      {users
        .filter(u => u.active)               // Only active ones
        .sort((a, b) => a.name.localeCompare(b.name)) // Sort by name
        .map(u => (
          <li key={u.id}>{u.name}</li>
        ))
      }
    </ul>
  );
}`,
          s3h: "Nested Lists and Things to Watch Out For",
          s3b: "Nested lists are common in real apps. For example, categories and products under each category. The thing to pay attention to here: each map() at every level should get its own key at its own level.\n\nAlso a common mistake in lists: unnecessary calculation inside render. If large lists are filtered or sorted on every render, performance issues may arise. For such operations, the useMemo hook is used — but this topic is currently out of scope, an advanced optimization.",
          s3c: `// ─── Nested lists ────────────────────────────────────
const categories = [
  {
    id: "electronics",
    name: "Electronics",
    products: [
      { id: 1, name: "Laptop", price: 1500 },
      { id: 2, name: "Headphones", price: 50 },
    ]
  },
  {
    id: "clothing",
    name: "Clothing",
    products: [
      { id: 3, name: "T-Shirt", price: 15 },
      { id: 4, name: "Jacket", price: 80 },
    ]
  }
];

function CategoryList() {
  return (
    <div>
      {categories.map(category => (
        // Key on the outer list
        <div key={category.id}>
          <h2>{category.name}</h2>
          <ul>
            {category.products.map(product => (
              // Key on the inner list — only needs to be unique at its own level
              <li key={product.id}>
                {product.name}: \${product.price}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ─── Search filter example ────────────────────────────────
function SearchableList({ items }) {
  const [search, setSearch] = useState("");

  const filtered = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search..."
      />
      <p>{filtered.length} results found</p>
      {filtered.map(i => (
        <div key={i.id}>{i.name}</div>
      ))}
    </div>
  );
}`
        },
        t9: {
          title: "Forms",
          s1h: "Why are Forms Different in React?",
          s1b: "In HTML, when a form is submitted, the browser reloads the page and appends the form data to the URL or body. We don't want this behavior in React apps — we want full control. Also in React, the 'source of truth' is state: whatever is on screen must be in state, whatever is in state must be on screen. To ensure this sync, we use the 'Controlled Components' pattern.\n\nIn a controlled component, every input's value is tied to a state variable, and when the user types, the state is updated via onChange. With this loop, you can read, change, reset or validate the input's value at any time. You have full control.",
          s2h: "Working with Different Input Types",
          s2b: "Every input type behaves slightly differently. For text input, value and onChange are enough. For a checkbox, you use checked instead of value. For select (dropdown), value and onChange work again. Textarea is not self-closing in HTML but takes a value prop in React.\n\nFor large forms, instead of opening a separate state for each input, using a single object state and updating this object is a cleaner approach. You can manage all inputs with a single handler using computed property names ([e.target.name]).",
          s2c: `import { useState } from 'react';

function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    agreement: false,
  });

  const [errors, setErrors] = useState({});

  // Single handler for all inputs — we know which field it is via e.target.name
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
      // checked for Checkbox, value for others
    }));
  };

  // Simple validation
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.includes("@")) newErrors.email = "Invalid email";
    if (form.password.length < 6) newErrors.password = "Min 6 characters";
    if (!form.agreement) newErrors.agreement = "You must accept terms";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload!
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }
    console.log("Form data:", form);
    // Send to API...
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>

      {/* Text input */}
      <div>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        {errors.name && <span style={{ color: "red", fontSize: 12 }}>{errors.name}</span>}
      </div>

      {/* Email input */}
      <div>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
        {errors.email && <span style={{ color: "red", fontSize: 12 }}>{errors.email}</span>}
      </div>

      {/* Password input */}
      <div>
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
        {errors.password && <span style={{ color: "red", fontSize: 12 }}>{errors.password}</span>}
      </div>

      {/* Select (dropdown) */}
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="user">User</option>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </select>

      {/* Checkbox */}
      <div>
        <label>
          <input name="agreement" type="checkbox" checked={form.agreement} onChange={handleChange} />
          {" "}I accept the terms of use
        </label>
        {errors.agreement && <span style={{ color: "red", fontSize: 12, display: "block" }}>{errors.agreement}</span>}
      </div>

      <button type="submit">Register</button>

      {/* Form preview */}
      <pre style={{ fontSize: 11, background: "#0d1b2e", padding: 12, borderRadius: 8 }}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </form>
  );
}`,
          s3h: "Uncontrolled Components and useRef",
          s3b: "You don't always have to use a controlled component. In some cases — especially in large and performance-critical forms or when integrating with an existing library — 'uncontrolled component' is preferred. In uncontrolled input, you don't keep the value in state, you use useRef to access the DOM directly.\n\nuseRef is a special hook used to hold a DOM element or any value that doesn't trigger a re-render when changed. In an uncontrolled form, you only read the value via ref.current.value at the moment of submit. This approach produces far fewer renders, but since features like instant validation or instant character counter will require state, it's not ideal for every case.",
          s3c: `import { useRef } from 'react';

// ─── Uncontrolled Form example ─────────────────────────────
function FastForm() {
  // Accessing DOM element directly with useRef
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Reading values at submit time — no instant state
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    console.log({ name, email });

    // Clear form
    nameRef.current.value = "";
    emailRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* binding with ref — no value and onChange */}
      <input ref={nameRef} placeholder="Name" defaultValue="" />
      <input ref={emailRef} placeholder="Email" defaultValue="" />
      <button type="submit">Send</button>
    </form>
  );
}

// ─── Another use of useRef — Focusing an input ───────
function AutoFocus() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();  // Calling DOM method directly
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Will focus here when button clicked" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}`
        },
        t10: {
          title: "Component Lifecycle",
          s1h: "What is Lifecycle — Why do Components 'Live'?",
          s1b: "Every React component has a lifecycle. Just like a human being born, living, and dying, components are added to the DOM (mount), updated (update), and removed from the DOM (unmount). Understanding these three stages is critical to using useEffect correctly, preventing memory leaks, and ensuring the app behaves as expected.\n\nIn old React dominated by class components, there were special methods for lifecycle: componentDidMount, componentDidUpdate, componentWillUnmount. With the widespread use of functional components, useEffect replaced all these methods. A single hook can manage every stage of the lifecycle — the dependency array is the key to this management.",
          s2h: "Mount, Update and Unmount Stages",
          s2b: "The Mount stage is the moment the component is added to the DOM for the first time. This moment is usually used for 'initial setup' operations like fetching data from an API, adding event listeners, initializing third-party libraries. You catch this moment with useEffect(() => { ... }, []).\n\nThe Update stage occurs when state or props change. React detects this, re-renders the component, and checks the values in the dependency array. If any dependency has changed, the relevant useEffect runs again.\n\nThe Unmount stage is the most overlooked but a very important stage. If cleanup is not done when the component is removed from the DOM, a memory leak occurs. For example, you opened a WebSocket connection during mount but didn't close it during unmount — this connection continues to run in the background and slows down the app over time.",
          s2c: `import { useState, useEffect } from 'react';

// ─── All Stages of Lifecycle ──────────────────────────
function UserInfo({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ─── MOUNT + UPDATE ────────────────────────────────────
  // Runs again when userId changes (both mount and update)
  useEffect(() => {
    setLoading(true);
    let isCancelled = false;  // To prevent race condition

    fetch(\`https://jsonplaceholder.typicode.com/users/\\\${userId}\`)
      .then(res => res.json())
      .then(data => {
        if (!isCancelled) {   // Update if component is still mounted
          setUser(data);
          setLoading(false);
        }
      });

    // ─── UNMOUNT (Cleanup) ──────────────────────────────
    return () => {
      isCancelled = true;     // Component unmounted, don't update state!
    };
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  if (!user) return null;
  return <h2>{user.name}</h2>;
}

// ─── Making Unmount visible ─────────────────────────────
function Main() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(s => !s)}>
        {show ? "Remove Component" : "Add Component"}
      </button>
      {show && <LifeDeathLogger />}
    </div>
  );
}

function LifeDeathLogger() {
  useEffect(() => {
    console.log("🟢 MOUNT: Component added to DOM");

    return () => {
      console.log("🔴 UNMOUNT: Component removed from DOM");
    };
  }, []);

  return <div>I exist!</div>;
}`,
          s3h: "Common Lifecycle Scenarios and Mistakes",
          s3b: "After understanding the lifecycle, there are a few more common scenarios and pitfalls. First: infinite loop. You update a state inside useEffect and you have to add that state to the dependency array — this triggers useEffect on every render, and useEffect updates the state every time, entering an infinite loop. The solution is usually to move the state update logic outside the effect or tie it to a condition.\n\nSecond: stale closure (functions capturing old values). If you read state inside useEffect but didn't add it to the dependency array, the effect always sees the old value. These silent errors are one of the most frustrating React problems. ESLint's exhaustive-deps rule is there exactly to catch this.",
          s3c: `// ─── Scenario 1: Preventing Infinite Loop ──────────────────
function DirectUpdate({ userId }) {
  const [data, setData] = useState(null);

  // ❌ Infinite loop — effect runs again every time data updates
  // useEffect(() => {
  //   fetchData().then(d => setData(d));
  // }, [data]);  // data shouldn't be a dependency!

  // ✅ Correct — run only when userId changes
  useEffect(() => {
    fetchData(userId).then(d => setData(d));
  }, [userId]);

  return <div>{JSON.stringify(data)}</div>;
}

// ─── Scenario 2: Multiple independent effects ─────────────
function AdvancedComponent({ userId, theme }) {
  const [user, setUser] = useState(null);

  // Every effect should have a single responsibility
  // Effect 1: Fetch user data
  useEffect(() => {
    fetch(\`/api/users/\\\${userId}\`)
      .then(r => r.json())
      .then(setUser);
  }, [userId]);

  // Effect 2: Update document title when theme changes
  useEffect(() => {
    document.title = \`\\\${theme} Mode\`;
  }, [theme]);

  // Effect 3: Runs only on initial load
  useEffect(() => {
    console.log("App started!");
  }, []);

  return <div>...</div>;
}

// ─── Scenario 3: Cancelling Fetch with AbortController ─────────
function CancellableFetch({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(\`/api/search?q=\\\${query}\`, { signal: controller.signal })
      .then(r => r.json())
      .then(setResults)
      .catch(err => {
        if (err.name === "AbortError") return; // Cancelled, not an error
        console.error(err);
      });

    // Cancel previous request when query changes
    return () => controller.abort();
  }, [query]);

  return <ul>{results.map(s => <li key={s.id}>{s.name}</li>)}</ul>;
}`
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "tr",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;