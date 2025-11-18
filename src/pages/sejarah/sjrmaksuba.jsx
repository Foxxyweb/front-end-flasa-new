import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function MaksubaSejarah() {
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
          background: `url('/img/maksuba-sjr.jpg') center/cover no-repeat`,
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
              <h1>Kue Maksuba</h1>
            </div>

            <p className="hero-subtitle">
              “Kue Legendaris Kebanggaan Palembang, Berlapis-lapis Tanpa Tepung — Simbol Kemewahan & Keanggunan Kuliner Melayu.”
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            {/* TEKS */}
            <div className="text-card">
              <h2>Apa Itu Kue Maksuba?</h2>

              <p>
                Kue Maksuba adalah kue tradisional Palembang yang dibuat tanpa tepung, hanya menggunakan telur bebek, 
                gula, dan susu kental manis. Ciri khasnya adalah lapisan-lapisan lembut yang terbentuk dari proses 
                pemanggangan bertahap, sehingga menghasilkan tekstur yang lembut, legit, dan mewah.
              </p>

              <p>
                Pada masa Kesultanan Palembang, Kue Maksuba dianggap sebagai hidangan istimewa yang hanya disajikan 
                untuk tamu kehormatan, keluarga bangsawan, atau acara-acara adat penting seperti pernikahan dan upacara 
                resmi. Tidak semua orang bisa membuatnya karena prosesnya yang membutuhkan ketelitian tinggi.
              </p>

              <p>
                Rasa manis, tekstur lembut, dan tampilannya yang eksklusif menjadikan Maksuba sebagai simbol kemakmuran 
                dan kehormatan dalam budaya Melayu Palembang.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/maksuba.png" alt="Kue Maksuba" />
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
          background: `url('/img/maksuba-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Kue Maksuba memiliki filosofi mendalam pada struktur lapisannya. Setiap lapis menggambarkan nilai 
                kesabaran dan ketelitian dalam proses pembuatannya. Semakin banyak lapisan, semakin tinggi bentuk 
                penghormatan kepada tamu yang disuguhkan.
              </p>

              <p>
                Kue ini juga menjadi simbol kemewahan karena bahan utamanya—telur bebek dalam jumlah besar—dahulu 
                hanya dapat dibeli oleh kaum berada. Karena itu, Maksuba selalu dihubungkan dengan status sosial 
                tinggi di lingkungan keluarga Palembang tradisional.
              </p>

              <p>
                Hingga kini, Kue Maksuba tetap menjadi ikon kuliner Palembang yang dibanggakan, hadir dalam berbagai 
                acara istimewa dan menjadi oleh-oleh premium bagi wisatawan yang berkunjung ke Sumatera Selatan.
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

export default MaksubaSejarah;