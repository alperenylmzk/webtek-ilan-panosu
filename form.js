const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");
const gonderButonu = basvuruFormu.querySelector('button[type="submit"]');

let butonZamanlayici;

basvuruFormu.addEventListener("submit", (olay) => {
  olay.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();

  clearTimeout(butonZamanlayici);
  gonderButonu.textContent = "Alındı";
  gonderButonu.classList.add("alindi");

  butonZamanlayici = setTimeout(() => {
    gonderButonu.textContent = "Başvuruyu Gönder";
    gonderButonu.classList.remove("alindi");
  }, 3000);
});