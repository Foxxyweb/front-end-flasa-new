import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function PindangTulangSejarah() {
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
          background: `url('/img/pindangtulang-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="overlay"></div>

        <div className="container">

          <div className="hero-header">
            <button className="back-btn" onClick={() => navigate("/galeri")}>
              &lt;
            </button>

            <div className="hero-title-box">
              <h1>Pindang Tulang</h1>
            </div>

            <p className="hero-subtitle">
              "Kelezatan Gurih-Pedas dari Kaldu Tulang Sapi, Hidangan Berkuah Penuh Cita Rasa Khas Palembang."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            {/* TEKS */}
            <div className="text-card">
              <h2>Apa Itu Pindang Tulang?</h2>

              <p>
                Pindang Tulang adalah hidangan tradisional khas Palembang yang menggunakan bagian tulang sapi 
                berisi sumsum, lalu dimasak dalam kuah pindang berwarna kemerahan dengan cita rasa pedas, asam, 
                dan gurih. Kuahnya kaya rempah seperti cabai, bawang merah, bawang putih, kunyit, lengkuas, 
                dan serai.
              </p>

              <p>
                Tidak seperti pindang ikan yang memiliki rasa lebih ringan, Pindang Tulang memiliki rasa lebih 
                kuat dan beraroma pekat berkat kaldu tulang yang direbus lama hingga sarinya keluar. Perpaduan 
                rasa asam-pedas-gurih ini menciptakan sensasi makan yang hangat dan menggugah selera.
              </p>

              <p>
                Hidangan ini sering disajikan pada acara keluarga, perayaan adat, maupun sebagai santapan sehari-hari 
                masyarakat Sumatera Selatan.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/pindangtulang.png" alt="Pindang Tulang" />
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
          background: `url('/img/pindangtulang-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Pindang Tulang melambangkan kedekatan masyarakat Palembang dengan hidangan berkuah rempah 
                yang hangat dan kuat rasa. Penggunaan tulang sumsum mencerminkan nilai kearifan lokal untuk 
                memanfaatkan seluruh bagian hewan agar tidak ada yang terbuang.
              </p>

              <p>
                Rasa asam-pedas yang dominan menggambarkan karakter kuliner Palembang yang tegas namun tetap 
                seimbang berkat tambahan bumbu segar dan rempah tradisional.
              </p>

              <p>
                Hingga kini, Pindang Tulang tetap menjadi hidangan favorit yang sering ditemukan di rumah makan 
                khas Palembang maupun restoran besar, dan menjadi kuliner wajib bagi para wisatawan.
              </p>
            </div>

          </div>

          {/* DOTS */}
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

export default PindangTulangSejarah;
