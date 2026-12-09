const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");
const gonderButonu = basvuruFormu.querySelector('button[type="submit"]');
const telefonAlani = document.querySelector("#telefon");

let butonZamanlayici;
let iletiZamanlayici;

// Boşluk ve rakam dışı tüm karakterleri anında engeller
telefonAlani.addEventListener("input", () => {
  telefonAlani.value = telefonAlani.value.replace(/\D/g, "");
});

// Orta başlık kutusuna tıklanınca hemen kapat
basvuruIleti.addEventListener("click", () => {
  basvuruIleti.classList.remove("goster");
});

basvuruFormu.addEventListener("submit", (olay) => {
  olay.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();

  clearTimeout(iletiZamanlayici);
  basvuruIleti.classList.add("goster");
  iletiZamanlayici = setTimeout(() => {
    basvuruIleti.classList.remove("goster");
  }, 4000);

  clearTimeout(butonZamanlayici);
  gonderButonu.textContent = "Alındı";
  gonderButonu.classList.add("alindi");

  butonZamanlayici = setTimeout(() => {
    gonderButonu.textContent = "Başvuruyu Gönder";
    gonderButonu.classList.remove("alindi");
  }, 3000);
});