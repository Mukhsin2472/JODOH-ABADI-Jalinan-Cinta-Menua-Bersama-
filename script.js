<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Jodoh Abadi - Jalinan Cinta Menua Bersama</title>
  
  <style>
    /* --- CSS UNTUK MENATA TAMPILAN HP SESUAI GAMBAR --- */
    :root {
      --primary-color: #d97706; 
      --bg-dark: #1e1b4b; 
      --text-light: #ffffff;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background-color: #fcfbf7;
      color: #333;
      max-width: 480px; 
      margin: 0 auto;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
      position: relative;
      overflow-x: hidden;
    }

    /* Header & Logo */
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 15px;
      background: #fff;
      border-bottom: 1px solid #eaeaea;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .logo-title {
      font-weight: 700;
      color: #1e3a8a;
      font-size: 16px;
      line-height: 1;
    }

    .logo-title span {
      color: #b45309;
    }

    .logo-sub {
      font-size: 9px;
      color: #666;
      font-style: italic;
    }

    .nav-tagline {
      font-size: 10px;
      color: #4b5563;
      max-width: 150px;
      text-align: right;
      border-left: 1px solid #ccc;
      padding-left: 8px;
    }

    /* Hero Section */
    .hero {
      position: relative;
      background: #fff;
    }

    /* Judul Utama */
    .hero h1 {
      font-size: 24px;
      text-align: center;
      padding: 20px 15px 10px 15px;
      color: #b45309;
      font-weight: 700;
      line-height: 1.3;
    }

    /* Kontainer Gambar Utama */
    .hero-container {
      position: relative;
      width: 100%;
      height: 320px;
      background: url('tuabahagia') center/cover no-repeat;
      display: flex;
      align-items: flex-end; 
    }

    .hero-image {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%; 
      height: 100%;
      z-index: 2;
    }

    .hero-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    /* Teks Deskripsi Kuning Cerah, Tebal, Bayangan Hitam */
    .promo-text {
      position: absolute;
      right: 15px;
      bottom: 95px;
      width: 50%;
      color: #fffb00; 
      font-weight: 800; 
      font-size: 12px;
      z-index: 3;
      text-shadow: 2px 2px 4px #000000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
      line-height: 1.4;
      text-align: right;
    }

    .promo-text .highlight {
      color: #fffb00;
      text-decoration: underline; 
    }

    /* Tombol CTA Utama */
    .cta-container {
      position: absolute;
      bottom: 15px;
      left: 5%;
      width: 90%;
      z-index: 4;
    }

    .cta-btn {
      width: 100%;
      background: linear-gradient(135deg, #ea580c, #d97706);
      color: white;
      border: none;
      padding: 14px;
      border-radius: 30px;
      font-size: 14px;
      font-weight: bold;
      letter-spacing: 0.5px;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(234, 88, 12, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background 0.3s ease;
    }

    /* Gaya tambahan saat tombol berubah menjadi link WhatsApp (Klik Kedua) */
    .cta-btn.wa-style {
      background: linear-gradient(135deg, #25D366, #128C7E); /* Warna hijau khas WhatsApp */
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
    }

    /* Live Section */
    .live-section {
      background-color: #111827;
      color: #fff;
      padding: 15px;
    }

    .live-box {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      padding: 10px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .live-header {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      margin-bottom: 8px;
      color: #9ca3af;
    }

    .live-badge {
      color: #ef4444;
      font-weight: bold;
      animation: blink 1s infinite;
    }

    .live-list {
      font-size: 13px;
      color: #f3f4f6;
    }

    @keyframes blink {
      50% { opacity: 0; }
    }

    .love-rain {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 5;
      display: flex;
      justify-content: space-around;
      opacity: 0.15;
      font-size: 20px;
    }
  </style>
</head>
<body>

<nav class="navbar">
  <div class="logo-area">
    <span style="font-size: 24px; color: #b45309;">❤️</span>
    <div>
      <div class="logo-title">JODOH <span>ABADI</span></div>
      <div class="logo-sub">'Jalinan Cinta Menua Bersama'</div>
    </div>
  </div>
  <div class="nav-tagline">
    Temukan Teman Hidup untuk Masa Depan yang Indah
  </div>
</nav>

<header class="hero">
  <h1>Temukan Kembali Kebahagiaan & Teman Sejati Anda</h1>

  <div class="hero-container">
    <div class="hero-image">
      <img src="tuabahagia.webp" alt="Pasangan Bahagia">
    </div>

    <div class="promo-text">
      Komunitas Matchmaking Terpercaya khusus untuk <span class="highlight">Duda & Janda</span>.<br>
      Mari Jalin Cinta Baru di Usia Emas!
    </div>

    <div class="cta-container">
      <button id="ctaBtn" class="cta-btn">
        BERGABUNG SEKARANG, GRATIS! ➔
      </button>
    </div>
  </div>
</header>

<section class="live-section">
  <div class="live-box">
    <div class="live-header">
      <span>Aktivitas Komunitas</span>
      <span class="live-badge">● LIVE</span>
    </div>
    <div class="live-list">
      <div id="liveTrack">• Pak Hadi (53, Duda) baru saja mengirim pesan ke Bu Erna...</div>
    </div>
  </div>
</section>

<div class="love-rain" aria-hidden="true">
  <span>🌸</span><span>❤️</span><span>🌸</span><span>❤️</span>
</div>

<script>
  // --- SCRIPT LOGIKA KLIK TOMBOL (SHOPEE -> WHATSAPP) ---
  
  // Variabel untuk menyimpan status klik
  let isFirstClickDone = false; 

  // Tautan yang ingin dituju (Silakan ganti link di bawah ini sesuai kebutuhan Anda)
  const linkShopee = "https://shopee.co.id"; 
  const linkWhatsApp = "https://wa.me/6281234567890?text=Halo%20Admin%20saya%20mau%20gabung%20komunitas"; 

  const ctaButton = document.getElementById('ctaBtn');

  ctaButton.addEventListener('click', function() {
    if (!isFirstClickDone) {
      // JIKA KLIK PERTAMA:
      // 1. Buka tautan Shopee di tab baru
      window.open(linkShopee, '_blank');
      
      // 2. Ubah teks tombol menjadi "GABUNG DISINI"
      ctaButton.innerHTML = "GABUNG DISINI ➔";
      
      // 3. Ubah warna tombol menjadi hijau WhatsApp agar menarik perhatian (Opsional)
      ctaButton.classList.add('wa-style');
      
      // 4. Ubah status menjadi true agar klik berikutnya lari ke fungsi WhatsApp
      isFirstClickDone = true;
    } else {
      // JIKA KLIK KEDUA (dan seterusnya):
      // Langsung buka link WhatsApp di tab baru
      window.open(linkWhatsApp, '_blank');
    }
  });


  // --- SCRIPT NOTIFIKASI LIVE AKTIVITAS (YANG SUDAH ADA) ---
  const aktivitas = [
    "• Pak Hadi (53, Duda) baru saja mengirim pesan.",
    "• Bu Linda (48, Janda) baru saja mendaftar dari Bandung.",
    "• Pak Gunawan (56, Duda) sedang mencari kecocokan profil.",
    "• Bu Sri (50, Janda) baru saja memperbarui foto profil."
  ];
  let indeks = 0;
  setInterval(() => {
    indeks = (indeks + 1) % aktivitas.length;
    document.getElementById('liveTrack').innerText = aktivitas[indeks];
  }, 4000);
</script>

</body>
</html>