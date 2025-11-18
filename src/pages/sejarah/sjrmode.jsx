import React from "react";
import "../../styles/pindangikansjrh.css"; 
import { useNavigate } from "react-router-dom";

function ModelSejarah() {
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
          background: `url('/img/model-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="overlay"></div>

        <div className="container">

          <div className="hero-header">

            {/* Tombol Kembali */}
            <button
              className="back-btn"
              onClick={() => navigate("/galeri")}
            >
              &lt;
            </button>

            <div className="hero-title-box">
              <h1>Model</h1>
            </div>

            <p className="hero-subtitle">
              "Hidangan Ikan Kuah Kaldu yang Gurih dan Lembut, Salah Satu Ikon Kuliner Sungai Musi."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            <div className="text-card">
              <h2>Apa Itu Model?</h2>

              <p>
                Model merupakan hidangan khas Palembang yang terbuat dari adonan ikan giling dan tepung sagu, 
                serupa dengan pempek, tetapi disajikan dengan kuah kaldu gurih. Teksturnya lembut dan padat, 
                menjadikannya salah satu kuliner berkuah yang sangat digemari.
              </p>

              <p>
                Kuah model dibuat dari kaldu udang atau ikan yang dimasak bersama bawang putih, bawang merah, 
                merica, dan sedikit gula untuk menghasilkan rasa gurih ringan yang khas. Biasanya model disajikan 
                bersama irisan ketimun dan bihun untuk memberikan kesegaran.
              </p>

              <p>
                Model menjadi salah satu hidangan yang mencerminkan kreativitas masyarakat Palembang dalam 
                mengolah hasil sungai Musi menjadi masakan yang nikmat dan bergizi. Hidangan ini kerap hadir 
                di warung pempek, rumah makan tradisional, hingga acara keluarga besar.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/model.png" alt="Model Palembang" />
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
          background: `url('/img/model-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Model merupakan bukti nyata bagaimana masyarakat Palembang menjaga tradisi kuliner berbahan dasar 
                ikan sungai. Olahan ikan yang lembut dan kuah yang gurih menunjukkan bahwa masakan Palembang tidak 
                hanya kaya rasa, tetapi juga sarat nilai sejarah.
              </p>

              <p>
                Hidangan ini menggambarkan keseimbangan antara rasa gurih, segar, dan lembut—sesuai dengan karakter 
                masyarakat Palembang yang ramah dan hangat. Model juga sering disajikan sebagai hidangan simbolik 
                dalam acara keluarga.
              </p>

              <p>
                Hingga kini, Model tetap menjadi kuliner kebanggaan masyarakat Sumatera Selatan dan menjadi salah satu 
                hidangan yang wajib dicicipi wisatawan ketika berkunjung ke Palembang.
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

export default ModelSejarah;