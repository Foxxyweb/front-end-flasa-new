import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function PindangIkanSejarah() {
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
          background: `url('/img/pindangikan-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="overlay"></div>

        <div className="container">

          <div className="hero-header">

            {/* Tombol kembali */}
            <button
              className="back-btn"
              onClick={() => navigate("/galeri")}
            >
              &lt;
            </button>

            <div className="hero-title-box">
              <h1>Pindang Ikan</h1>
            </div>

            <p className="hero-subtitle">
              "Warisan Kuliner Sungai Musi yang Kaya Rempah, Asam Pedas Segar Khas Palembang."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            <div className="text-card">
              <h2>Apa Itu Pindang Ikan?</h2>

              <p>
                Pindang Ikan adalah hidangan tradisional Palembang yang terkenal dengan kuah asam pedas segar 
                serta aroma rempah yang kuat. Hidangan ini biasanya menggunakan ikan patin, ikan gabus, atau 
                ikan baung—ikan khas sungai Musi yang memiliki tekstur lembut dan rasa gurih alami.
              </p>

              <p>
                Kuah pindang dibuat dari campuran bumbu seperti bawang merah, bawang putih, kunyit, jahe, lengkuas, 
                cabai, serta tambahan belimbing sayur atau asam jawa untuk memberikan rasa asam segar. 
                Perpaduan rasa pedas, gurih, dan asam menjadikan Pindang Ikan sebagai salah satu hidangan 
                paling digemari di Sumatera Selatan.
              </p>

              <p>
                Hidangan ini kerap disajikan dalam berbagai acara keluarga, jamuan tamu, hingga hidangan resmi daerah. 
                Pindang Ikan mencerminkan kekayaan budaya sungai Palembang yang sarat akan hasil alam dan tradisi memasak 
                turun-temurun.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/pindangikan.png" alt="Pindang Ikan" />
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
          background: `url('/img/pindangikan-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Pindang Ikan merupakan simbol keharmonisan masyarakat Palembang dengan sumber daya sungai. 
                Penggunaan ikan sungai lokal menunjukkan bagaimana kehidupan masyarakat berkembang di sekitar 
                Sungai Musi sejak berabad-abad lalu.
              </p>

              <p>
                Rasa asam dan pedas dalam masakan pindang mencerminkan karakter masakan Sumatera Selatan 
                yang kaya rempah dan penuh energi. Tradisi memasak pindang diwariskan secara turun-temurun 
                dari generasi ke generasi, menjadikannya bagian penting dalam identitas kuliner daerah.
              </p>

              <p>
                Hingga hari ini, Pindang Ikan tetap menjadi hidangan kebanggaan masyarakat Palembang dan 
                salah satu kuliner utama yang wajib dicoba para wisatawan ketika berkunjung ke Sumatera Selatan.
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

export default PindangIkanSejarah;
