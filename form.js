const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");

basvuruFormu.addEventListener("submit", (olay) => {
  olay.preventDefault(); // Form gönderilince sayfanın yenilenmesini engeller
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset(); // Formdaki tüm alanları temizler
});