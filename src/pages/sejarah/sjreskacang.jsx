import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function EsKacangSejarah() {
  const navigate = useNavigate();

  return (
    <div>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          <img src="/img/logo flasa.png" alt="Logo Flasa" />
        </div>

        <nav>
          <ul>
            <li><a href="/home">Beranda</a></li>
            <li><a href="/galeri" className="active">Sejarah</a></li>
            <li><a href="/resep">Resep</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section
        className="hero-bg"
        style={{
          background: `url('/img/es-kacang-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="overlay"></div>

        <div className="container">

          <div className="hero-header">
            {/* Tombol kembali */}
            <button className="back-btn" onClick={() => navigate("/galeri")}>
              &lt;
            </button>

            <div className="hero-title-box">
              <h1>Es Kacang</h1>
            </div>

            <p className="hero-subtitle">
              "Hidangan manis dan segar khas Palembang yang memadukan kacang merah, susu, serta sirup gula."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            <div className="text-card">
              <h2>Apa Itu Es Kacang?</h2>

              <p>
                Es Kacang merupakan salah satu hidangan penutup tradisional yang sangat populer di Palembang.
                Minuman segar ini memadukan kacang merah rebus yang lembut dengan es serut, susu kental manis,
                serta sirup gula merah atau sirup cocopandan.
              </p>

              <p>
                Tekstur kacang merah yang lembut berpadu dengan rasa manis gurih menghasilkan cita rasa yang 
                menyegarkan dan cocok dinikmati saat cuaca panas. Es Kacang biasanya disajikan sebagai 
                hidangan penutup di rumah makan hingga pedagang kaki lima.
              </p>

              <p>
                Hidangan ini sering dianggap sebagai simbol kesederhanaan kuliner Palembang, dengan bahan-bahan
                dasar yang mudah ditemukan namun mampu menciptakan rasa yang khas dan memanjakan lidah.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/resepeskacang.png" alt="Es Kacang" />
                <div className="play-btn">▶</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2 – FILOSOFI */}
      <section
        className="section2"
        style={{
          background: `url('/img/es-kacang-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Es Kacang mencerminkan kreativitas masyarakat Palembang dalam mengolah bahan sederhana menjadi 
                hidangan penutup yang menyenangkan. Racikan kacang merah rebus mencerminkan nilai ketelatenan 
                dalam memasak, sementara perpaduan rasa manis menggambarkan keramahan budaya lokal.
              </p>

              <p>
                Minuman ini sering disajikan pada siang hari sebagai pelepas dahaga atau sebagai penutup 
                makanan utama. Warna-warna cerah dari bahan-bahannya mencerminkan keceriaan khas kuliner 
                Sumatera Selatan.
              </p>

              <p>
                Hingga kini, Es Kacang tetap menjadi salah satu ikon kuliner Palembang yang dicari oleh 
                wisatawan. Rasanya yang ringan dan segar membuatnya digemari oleh berbagai kalangan.
              </p>
            </div>

          </div>

          {/* TITIK SLIDER */}
          <div className="slider-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default EsKacangSejarah;