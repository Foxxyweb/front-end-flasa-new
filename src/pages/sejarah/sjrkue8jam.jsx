import React from "react";
import "../../styles/pindangikansjrh.css";
import { useNavigate } from "react-router-dom";

function Kue8JamSejarah() {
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
          background: `url('/img/kue8jam-sjr.jpg') center/cover no-repeat`,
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
              <h1>Kue 8 Jam</h1>
            </div>

            <p className="hero-subtitle">
              "Kelezatan Legit Tradisional yang Dimasak Selama Delapan Jam Penuh, Cita Rasa Istimewa Warisan Palembang."
            </p>
          </div>

          {/* KONTEN UTAMA */}
          <div className="top-content">

            {/* TEKS */}
            <div className="text-card">
              <h2>Apa Itu Kue 8 Jam?</h2>

              <p>
                Kue 8 Jam adalah salah satu kue tradisional khas Palembang yang terkenal karena proses pembuatannya 
                yang unik: adonan dimasak selama delapan jam tanpa henti. Proses pemanggangan yang lama ini membuat 
                kue memiliki tekstur lembut, padat, dan rasa manis legit yang sangat khas.
              </p>

              <p>
                Kue 8 Jam biasanya dibuat menggunakan bahan dasar seperti telur, gula, susu, dan mentega. 
                Minimnya bahan tetapi lamanya proses pemasakan menjadi ciri khas identitas kuliner bangsawan 
                Palembang pada masa lalu.
              </p>

              <p>
                Dahulu, kue ini hanya disajikan pada acara penting seperti pernikahan, syukuran, dan upacara adat. 
                Saat ini, Kue 8 Jam menjadi salah satu oleh-oleh favorit wisatawan yang berkunjung ke Palembang.
              </p>
            </div>

            {/* GAMBAR MIRING */}
            <div className="video-card">
              <div className="video-frame">
                <img src="/img/kue8jam.png" alt="Kue 8 Jam" />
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
          background: `url('/img/kue8jam-sjr.jpg') center/cover no-repeat`,
        }}
      >
        <div className="container">

          <div className="second-content">

            <div className="left-box">
              <h3>Filosofi dan<br />Warisan Budaya</h3>
            </div>

            <div className="right-text">
              <p>
                Kue 8 Jam merupakan simbol kesabaran dan ketelitian dalam budaya kuliner Palembang. Proses 
                pemasakan yang panjang mencerminkan nilai filosofi bahwa sesuatu yang dibuat dengan kesabaran 
                dan ketekunan akan menghasilkan kualitas terbaik.
              </p>

              <p>
                Kue ini juga dianggap sebagai makanan istimewa yang mencerminkan status sosial, karena pada masa 
                lalu hanya keluarga bangsawan atau orang berada yang mampu membuatnya. Bahan-bahannya sederhana, 
                tetapi waktu dan tenaga yang dibutuhkan membuatnya menjadi hidangan mewah.
              </p>

              <p>
                Kini, Kue 8 Jam tetap menjadi ikon kuliner Palembang dan dijaga sebagai bagian dari warisan budaya 
                yang perlu dilestarikan dan diperkenalkan kepada generasi baru serta wisatawan.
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

export default Kue8JamSejarah;
