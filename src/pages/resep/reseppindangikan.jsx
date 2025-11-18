import React, { useState } from "react";
import "../../styles/resepmakan.css";

function PindangIkan() {
  const [activeTab, setActiveTab] = useState("bahan");
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(0);

  const stepContents = {
    1: {
      title: "1. Persiapan Ikan",
      content: `
        <li>Bersihkan ikan patin atau gabus.</li>
        <li>Potong sesuai selera dan beri sedikit garam.</li>
      `
    },
    2: {
      title: "2. Menyiapkan Bumbu Halus",
      content: `
        <li>Haluskan bawang merah, bawang putih, cabai merah, kunyit, dan jahe.</li>
        <li>Tumis hingga harum.</li>
      `
    },
    3: {
      title: "3. Membuat Kuah Pindang",
      content: `
        <li>Rebus air bersama serai, daun jeruk, dan daun salam.</li>
        <li>Masukkan bumbu halus yang sudah ditumis.</li>
      `
    },
    4: {
      title: "4. Memasak Ikan",
      content: `
        <li>Masukkan ikan ke dalam kuah mendidih.</li>
        <li>Tambahkan asam jawa, tomat, dan cabai rawit.</li>
      `
    },
    5: {
      title: "5. Finishing",
      content: `
        <li>Cicipi rasa kuah, sesuaikan asam-manis-pedas.</li>
        <li>Sajikan hangat dengan nasi putih.</li>
      `
    },
  };

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <img src="/img/logo flasa.png" alt="flasa Logo" />
        </div>
        <ul className="navbar-menu">
          <li><a href="/">Beranda</a></li>
          <li><a href="/galeri">Sejarah</a></li>
          <li><a className="active">Resep</a></li>
        </ul>
      </nav>

      {/* BACK BUTTON */}
      <a href="/resep" className="back-btn">
        <span>←</span>
      </a>

      {/* HERO */}
      <section className="hero">
        <img src="/img/reseppindangpatin.png" alt="Pindang Ikan" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Pindang Ikan</h1>

            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 30 Menit</p>

          <div className="menu-bar">
            <button
              className={`tab-btn ${activeTab === "bahan" ? "active" : ""}`}
              onClick={() => setActiveTab("bahan")}
            >
              Bahan
            </button>

            <button
              className={`tab-btn ${activeTab === "alternatif" ? "active" : ""}`}
              onClick={() => setActiveTab("alternatif")}
            >
              Bahan Alternatif
            </button>

            <button
              className={`tab-btn ${activeTab === "pembuatan" ? "active" : ""}`}
              onClick={() => setActiveTab("pembuatan")}
            >
              Cara Pembuatan
            </button>
          </div>
        </div>
      </section>

      {/* TAB: BAHAN */}
      {activeTab === "bahan" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Utama</h3>

            <table>
              <tr><td>Ikan Patin / Gabus</td><td>500 gram</td></tr>
              <tr><td>Bawang Merah</td><td>6 siung</td></tr>
              <tr><td>Bawang Putih</td><td>3 siung</td></tr>
              <tr><td>Cabai Merah</td><td>5 buah</td></tr>
              <tr><td>Cabai Rawit</td><td>6 buah</td></tr>
              <tr><td>Kunyit</td><td>2 cm</td></tr>
              <tr><td>Jahe</td><td>2 cm</td></tr>
              <tr><td>Serai</td><td>2 batang</td></tr>
              <tr><td>Daun Jeruk</td><td>2 lembar</td></tr>
              <tr><td>Daun Salam</td><td>2 lembar</td></tr>
              <tr><td>Asam Jawa</td><td>1 sdm</td></tr>
              <tr><td>Tomat</td><td>2 buah</td></tr>
              <tr><td>Garam & Gula</td><td>Secukupnya</td></tr>
            </table>
          </div>
        </section>
      )}

      {/* TAB: BAHAN ALTERNATIF */}
      {activeTab === "alternatif" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Alternatif</h3>

            <table>
              <tr><td>Ikan Tenggiri</td><td>300 gram</td></tr>
              <tr><td>Nanas iris</td><td>3 potong</td></tr>
              <tr><td>Tomat Hijau</td><td>2 buah</td></tr>
            </table>
          </div>
        </section>
      )}

      {/* TAB: PEMBUATAN */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">
          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut untuk membuat Pindang Ikan!</p>

            <div className="step-indicator">
              {[1, 2, 3, 4, 5].map((num) => (
                <div
                  key={num}
                  className={`step ${step === num ? "active" : ""}`}
                >
                  {num}
                </div>
              ))}
            </div>
          </section>

          <div className="prep-table">
            <h3 className="prep-title">{stepContents[step].title}</h3>

            <ul
              className="prep-list"
              dangerouslySetInnerHTML={{ __html: stepContents[step].content }}
            ></ul>

            <div className="divider"></div>

            <div className="button-container">
              {step > 1 && (
                <button className="prev-button" onClick={() => setStep(step - 1)}>
                  Sebelumnya
                </button>
              )}

              <button
                className="next-button"
                onClick={() =>
                  step < 5 ? setStep(step + 1) : alert("Resep selesai! Selamat menikmati!")
                }
              >
                {step === 5 ? "Selesai" : "Selanjutnya"}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* REVIEWS */}
      <section className="reviews">
        <h2 className="review-title">Bagaimana Resep ini Menurutmu?</h2>

        <div className="review-container">
          <div className="review-card">
            <h3 className="review-name">Naya</h3>
            <div className="review-stars"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>
            <p className="review-text">"Kuah pedas-asamnya nagih banget!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Aulia</h3>
            <div className="review-stars"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>
            <p className="review-text">"Lebih enak dari rumah makan langganan ku!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Alyion</h3>
            <div className="review-stars"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>
            <p className="review-text">"Asam pedasnya dapet banget, seger!"</p>
          </div>
        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* FEEDBACK */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>

        <p className="feedback-subtitle">Bagikan pengalamanmu!</p>

        <form className="feedback-form">
          <label>Nama Anda</label>
          <input type="text" required placeholder="Nama lengkap Anda" />

          <label>Pilih jumlah bintang</label>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((num) => (
              <span
                key={num}
                style={{ color: rating >= num ? "#E6A400" : "#ccc", cursor: "pointer" }}
                onClick={() => setRating(num)}
              >
                ★
              </span>
            ))}
          </div>

          <label>Ceritakan Pengalaman Anda</label>
          <textarea rows="5" placeholder="Tulis ulasan Anda..." required></textarea>

          <div className="form-buttons">
            <button type="reset" className="btn-outline">Reset</button>
            <button type="submit" className="btn-filled">Kirim</button>
          </div>
        </form>
      </section>

      {/* REKOMENDASI KULINER */}
      <section className="kuliner">
        <h2 className="kuliner-title">Rekomendasi Tempat Kuliner</h2>

        <div className="kuliner-container">

          <div className="kuliner-card">
            <img src="/img/pempek-beringin.jpg" alt="Pempek Beringin" />
            <div className="kuliner-content">
              <h3>Pempek Beringin</h3>
              <p>Pempek legendaris dengan cuko nikmat.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran khas Palembang yang populer.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Cita rasa otentik dengan harga terjangkau.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 | All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default PindangIkan;
