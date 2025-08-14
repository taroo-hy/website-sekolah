// Fitur 1: Jam Digital
function updateJam() {
    const jamElement = document.getElementById("jam-digital");
    const sekarang = new Date();
    const jam = String(sekarang.getHours()).padStart(2, '0');
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    const detik = String(sekarang.getSeconds()).padStart(2, '0');
    jamElement.textContent = `Waktu sekarang: ${jam}:${menit}:${detik}`;
  }
  setInterval(updateJam, 1000);
  updateJam();
  
  // Fitur 2: Ganti Tema
  function gantiTema() {
    document.body.classList.toggle("dark-mode");
  }
  
  // Fitur 3: Alert Sambutan
  window.onload = function() {
    alert("Selamat datang di Website SMK Negeri 1 Contoh!");
  };