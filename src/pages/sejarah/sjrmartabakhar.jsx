import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function MartabakHarSejarah() {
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
          background: `url('/img/martabakhar-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="overlay"></div>

        <div className="container">

          {/* HEADER TITLE */}
          <div className="hero-header">
            <button
              className="back-btn"
              onClick={() => navigate("/galeri")}
            >
              &lt;
            </button>

            <div className="hero-title-box">
              <h1>Martabak Har</h1>
            </div>

            <p className="hero-subtitle">
              "Kudapan Legendaris Palembang yang Dipengaruhi Budaya India dan Tetap Menjadi Favorit Hingga Kini."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            {/* TEKS */}
            <div className="text-card">
              <h2>Apa Itu Martabak Har?</h2>

              <p>
                Martabak Har adalah salah satu makanan ikonik Palembang yang dibuat dari adonan tipis berisi campuran telur 
                ayam atau telur bebek, lalu digoreng hingga renyah. Hidangan ini disajikan bersama kuah kari khas yang kaya 
                rempah sehingga menghasilkan aroma dan rasa yang sangat otentik.
              </p>

              <p>
                Nama “Har” berasal dari Haji Abdul Rozak, perintis martabak ini di Palembang pada tahun 1940-an. Sejak saat itu, 
                Martabak Har berkembang menjadi salah satu kuliner turun-temurun yang sangat populer dan memiliki nilai sejarah 
                tinggi di masyarakat Palembang.
              </p>

              <p>
                Perpaduan rasa gurih dari martabak dan kuah kari yang kaya rempah menjadikan hidangan ini tidak hanya lezat, 
                tetapi juga mencerminkan akulturasi budaya Arab-India dalam kuliner masyarakat Sumatera Selatan.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/martabakhar.png" alt="Martabak Har" />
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
          background: `url('/img/martabakhar-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Martabak Har mencerminkan kekayaan budaya Palembang yang menerima pengaruh kuliner dari pedagang India dan 
                Timur Tengah. Penggunaan telur, adonan tipis, serta kuah kari menunjukkan bagaimana masyarakat Palembang 
                mengadaptasi masakan asing menjadi kuliner khas lokal.
              </p>

              <p>
                Di balik kelezatannya, Martabak Har juga memiliki makna historis sebagai simbol perjuangan dan ketekunan 
                pedagang perantau yang menetap di Palembang dan membangun usaha kuliner keluarga yang bertahan hingga puluhan tahun.
              </p>

              <p>
                Dengan keunikan rasa dan sejarah panjangnya, Martabak Har kini menjadi salah satu kuliner kebanggaan Palembang 
                dan wajib dicoba oleh siapa pun yang berkunjung ke kota ini.
              </p>
            </div>

          </div>

          {/* DOTS / SLIDER */}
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

export default MartabakHarSejarah;