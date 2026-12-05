// app.js: ilanlar.json verisini veri.js modülünden alır, süzer ve listeyi yönetir.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem(ANAHTAR) || "[]");
const geciciDurum = new Map();
const zamanlayicilar = new Map();

function sayaciGuncelle() {
  const sayac = $("#liste-sayisi");
  sayac.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
  sayac.classList.toggle("dolu", basvuracaklarim.length > 0);
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function butonGuncelle(dugme, id) {
  const gecici = geciciDurum.get(id);
  const listedeMi = basvuracaklarim.includes(id);

  dugme.classList.remove("secili");

  if (gecici === "eklendi") {
    dugme.textContent = "Gönderildi";
  } else if (gecici === "cikarildi") {
    dugme.textContent = "Çıkarıldı";
    dugme.classList.add("secili");
  } else if (listedeMi) {
    dugme.textContent = "Listemden çıkar";
    dugme.classList.add("secili");
  } else {
    dugme.textContent = "Listeme ekle";
  }
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const detay = document.createElement("div");
  detay.className = "kart-detay";

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  butonGuncelle(dugme, ilan.id);

  detay.append(firma, bilgi, aciklama, dugme);
  li.append(baslik, detay);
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

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (zamanlayicilar.has(id)) {
    clearTimeout(zamanlayicilar.get(id));
  }

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
    geciciDurum.set(id, "cikarildi");
  } else {
    basvuracaklarim.push(id);
    geciciDurum.set(id, "eklendi");
  }

  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
  butonGuncelle(dugme, id);

  const zamanlayici = setTimeout(() => {
    geciciDurum.delete(id);
    zamanlayicilar.delete(id);
    const guncelDugme = document.querySelector(`.kart[data-id="${id}"] .basvur`);
    if (guncelDugme) butonGuncelle(guncelDugme, id);
  }, 3000);

  zamanlayicilar.set(id, zamanlayici);
});

$("#alan").addEventListener("change", filtrele);
$("#arama").addEventListener("input", filtrele);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    filtrele();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();