import React from "react";
import "../../styles/pindangikansjrh.css"; // samakan path sesuai project kamu
import { useNavigate } from "react-router-dom";

function BurgoSejarah() {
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
          background: `url('/img/resepburgo.png') center/cover no-repeat`,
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
              <h1>Burgo</h1>
            </div>

            <p className="hero-subtitle">
              "Hidangan Lembut Berkuah Santan Gurih, Sarapan Tradisional Palembang yang Melegenda."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            <div className="text-card">
              <h2>Apa Itu Burgo?</h2>

              <p>
                Burgo merupakan hidangan sarapan khas Palembang yang berbentuk gulungan lembut mirip kwetiau tebal.
                Burgo dibuat dari campuran tepung beras dan sagu, kemudian dikukus tipis-tipis sebelum digulung dan
                dipotong panjang-panjang.
              </p>

              <p>
                Hidangan ini disajikan dengan kuah santan berwarna putih yang dimasak bersama bumbu bawang merah, bawang putih,
                ketumbar, kunyit, dan sereh sehingga menghasilkan rasa gurih dan aroma yang khas. Teksturnya yang lembut dan
                kuahnya yang ringan menjadikan Burgo sebagai menu sarapan favorit masyarakat Palembang.
              </p>

              <p>
                Burgo kerap ditemani sambal merah pedas untuk memberikan sensasi rasa yang lebih kuat dan seimbang. Hidangan
                ini sangat populer di berbagai daerah Sumatera Selatan, terutama Palembang, Banyuasin, dan Ogan Ilir.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/burgo.png" alt="Burgo" />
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
          background: `url('/img/burgo-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Burgo mencerminkan kesederhanaan masyarakat Palembang yang mampu mengolah bahan dasar seperti beras dan
                sagu menjadi hidangan lezat dan bergizi. Proses pengukusan dan penggulungan menggambarkan ketelitian
                dan teknik kuliner tradisional yang diwariskan turun-temurun.
              </p>

              <p>
                Kuah santan putih yang gurih melambangkan kehangatan dan keramahan dalam budaya makan masyarakat Sumatera
                Selatan. Burgo biasa disajikan pada pagi hari sebagai menu pembuka energi yang menenangkan.
              </p>

              <p>
                Hingga kini, Burgo tetap menjadi bagian penting dalam identitas kuliner Palembang, hadir di warung tradisional,
                pasar pagi, hingga restoran modern. Kekhasannya menjadikannya salah satu kuliner yang wajib dicoba oleh para
                wisatawan.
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

export default BurgoSejarah;
