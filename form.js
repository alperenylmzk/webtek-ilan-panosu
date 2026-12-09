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

// Bildirim kutusuna tıklanınca hemen kapat
basvuruIleti.addEventListener("click", () => {
  basvuruIleti.classList.remove("goster");
});

basvuruFormu.addEventListener("submit", (olay) => {
  olay.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();

  // Animasyonun her gönderimde baştan başlaması için sınıfı sıfırlayıp tekrar ekler
  clearTimeout(iletiZamanlayici);
  basvuruIleti.classList.remove("goster");
  void basvuruIleti.offsetWidth;
  basvuruIleti.classList.add("goster");

  iletiZamanlayici = setTimeout(() => {
    basvuruIleti.classList.remove("goster");
  }, 3000);

  clearTimeout(butonZamanlayici);
  gonderButonu.textContent = "Alındı";
  gonderButonu.classList.add("alindi");

  butonZamanlayici = setTimeout(() => {
    gonderButonu.textContent = "Başvuruyu Gönder";
    gonderButonu.classList.remove("alindi");
  }, 3000);
});