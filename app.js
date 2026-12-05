// app.js: ilanlar.json dosyasını okur, süzer ve başvuracaklarım listesini yönetir.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem(ANAHTAR) || "[]");

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listedeMi = basvuracaklarim.includes(ilan.id);
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
  if (listedeMi) dugme.classList.add("secili");

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function filtrele() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulen = ilanlar.filter((ilan) => {
    const alanUyuyor = seciliAlan === "" || ilan.alan === seciliAlan;
    const aramaUyuyor =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });

  ciz(suzulen);
}

// Olay delegasyonu: her karta ayrı ayrı değil, tek seferde #ilanlar listesine dinleyici ekliyoruz.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  // dataset her zaman metin ("2") döner; JSON'daki sayı (2) ile eşleşmesi için Number() şarttır!
  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
  filtrele();
});

$("#alan").addEventListener("change", filtrele);
$("#arama").addEventListener("input", filtrele);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json();

    filtrele();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();