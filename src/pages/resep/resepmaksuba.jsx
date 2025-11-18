import React, { useState } from "react";
import "../../styles/resepmakan.css";

function Maksuba() {
  const [activeTab, setActiveTab] = useState("bahan");
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(0);

  // STEP LIST
  const stepContents = {
    1: {
      title: "1. Persiapan Adonan",
      content: `
        <li>Kocok telur ayam hingga mengembang.</li>
        <li>Masukkan gula sedikit demi sedikit sambil terus dikocok.</li>
      `,
    },
    2: {
      title: "2. Menambahkan Mentega",
      content: `
        <li>Cairkan mentega dan biarkan dingin.</li>
        <li>Campurkan ke dalam adonan telur secara perlahan.</li>
      `,
    },
    3: {
      title: "3. Proses Melapis",
      content: `
        <li>Panaskan loyang, olesi mentega tipis.</li>
        <li>Tuang adonan tipis-tipis untuk membuat lapisan pertama.</li>
      `,
    },
    4: {
      title: "4. Memanggang",
      content: `
        <li>Panggang setiap lapisan hingga kecokelatan.</li>
        <li>Lanjutkan hingga semua adonan habis.</li>
      `,
    },
    5: {
      title: "5. Finishing",
      content: `
        <li>Dinginkan kue sebelum dipotong.</li>
        <li>Maksimalkan rasa dengan menyajikannya setelah 5 jam.</li>
      `,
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
        <img src="/img/resepmaksuba.png" alt="Kue Maksuba" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Kue Maksuba</h1>

            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 90 Menit</p>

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

      {/* TAB BAHAN */}
      {activeTab === "bahan" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Utama</h3>

            <table>
              <tr><td>Telur Ayam</td><td>20 butir</td></tr>
              <tr><td>Gula Pasir</td><td>350 gram</td></tr>
              <tr><td>Mentega Cair</td><td>300 gram</td></tr>
              <tr><td>Susu Bubuk</td><td>3 sdm</td></tr>
              <tr><td>Vanili</td><td>1 sdt</td></tr>
            </table>
          </div>
        </section>
      )}

      {/* TAB ALTERNATIF */}
      {activeTab === "alternatif" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Alternatif</h3>

            <table>
              <tr><td>Pewarna makanan cokelat</td><td>1 sdt</td></tr>
              <tr><td>Susu kental manis</td><td>3 sdm</td></tr>
              <tr><td>Margarin</td><td>300 gram</td></tr>
            </table>
          </div>
        </section>
      )}

      {/* TAB PEMBUATAN */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">
          <section className="steps">
            <p className="steps-text">Langkah-langkah membuat Kue Maksuba!</p>

            <div className="step-indicator">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className={`step ${step === num ? "active" : ""}`}>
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
                onClick={() => {
                  if (step < 5) setStep(step + 1);
                  else alert("Resep selesai! Maksuba siap dinikmati ❤️");
                }}
              >
                {step === 5 ? "Selesai" : "Selanjutnya"}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* REVIEWS */}
      <section className="reviews">
        <h2 className="review-title">Review Pengguna</h2>

        <div className="review-container">
          <div className="review-card">
            <h3 className="review-name">Naya</h3>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"Teksturnya lembut, manisnya pas. Enak banget!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Aulia</h3>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"Rasanya mewah, mirip Maksuba premium."</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Yuli</h3>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"Kue khas Palembang paling enak!"</p>
          </div>
        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* FEEDBACK FORM */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>
        <p className="feedback-subtitle">Bagaimana pengalamanmu membuat Maksuba?</p>

        <form className="feedback-form">
          <label>Nama Anda</label>
          <input type="text" placeholder="Nama lengkap" required />

          <label>Penilaian</label>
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

          <label>Ceritakan Pengalaman</label>
          <textarea rows="5" placeholder="Tulis pengalaman Anda..." required></textarea>

          <div className="form-buttons">
            <button type="reset" className="btn-outline">Reset</button>
            <button type="submit" className="btn-filled">Kirim</button>
          </div>
        </form>
      </section>

      {/* REKOMENDASI */}
      <section className="kuliner">
        <h2 className="kuliner-title">Tempat Kuliner Rekomendasi</h2>

        <div className="kuliner-container">
          <div className="kuliner-card">
            <img src="/img/pempek-beringin.jpg" alt="Pempek Beringin" />
            <div className="kuliner-content">
              <h3>Pempek Beringin</h3>
              <p>Cuko nikmat dan khas, wajib dicoba!</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran khas Palembang populer dan lengkap.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Harga terjangkau dengan rasa otentik.</p>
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

export default Maksuba;
