import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/resepmakan.css";

function ResepModel() {
  const [activeTab, setActiveTab] = useState("bahan");
  const [currentStep, setCurrentStep] = useState(1);
  const [rating, setRating] = useState(0);

  const stepContents = {
    1: {
      title: "1. Membuat Kuah Model",
      content: (
        <>
          <li>Rebus air, masukkan bawang merah dan putih yang telah dihaluskan.</li>
          <li>Tambahkan daun bawang, seledri, garam, gula, dan merica.</li>
        </>
      ),
    },
    2: {
      title: "2. Membuat Adonan Pempek Model",
      content: (
        <>
          <li>Campurkan ikan giling, tepung sagu, garam, dan air es.</li>
          <li>Uleni sampai adonan bisa dibentuk.</li>
        </>
      ),
    },
    3: {
      title: "3. Membentuk Model",
      content: (
        <>
          <li>Bentuk adonan seperti mangkuk kecil.</li>
          <li>Isi bagian tengah dengan potongan tahu.</li>
        </>
      ),
    },
    4: {
      title: "4. Memasak Model",
      content: (
        <>
          <li>Rebus model dalam air panas hingga mengapung.</li>
          <li>Angkat dan tiriskan.</li>
        </>
      ),
    },
    5: {
      title: "5. Penyajian Model",
      content: (
        <>
          <li>Tuang kuah panas ke atas model.</li>
          <li>Taburi bawang goreng dan daun seledri.</li>
        </>
      ),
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
          <li><Link to="/">Beranda</Link></li>
          <li><Link to="/galeri">Sejarah</Link></li>
          <li><Link to="/resep" className="active">Resep</Link></li>
        </ul>
      </nav>

      {/* TOMBOL KEMBALI */}
      <Link to="/resep" className="back-btn">
        <span>←</span>
      </Link>

      {/* HERO */}
      <section className="hero">
        <img src="/img/resepmodel.png" alt="Model" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Model</h1>
            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 45 Menit</p>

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

      {/* === TAB BAHAN === */}
      {activeTab === "bahan" && (
        <section className="tab-content active">
          <div className="bahan-box">

            <h3>Bahan Kuah Model</h3>
            <table>
              <tbody>
                <tr><td>Air</td><td>1.5 liter</td></tr>
                <tr><td>Bawang Merah (halus)</td><td>5 siung</td></tr>
                <tr><td>Bawang Putih (halus)</td><td>3 siung</td></tr>
                <tr><td>Daun Bawang</td><td>2 batang</td></tr>
                <tr><td>Seledri</td><td>1 batang</td></tr>
                <tr><td>Garam</td><td>Secukupnya</td></tr>
                <tr><td>Gula</td><td>Secukupnya</td></tr>
                <tr><td>Merica</td><td>1 sdt</td></tr>
              </tbody>
            </table>

            <h3>Bahan Pempek Model</h3>
            <table>
              <tbody>
                <tr><td>Ikan Giling</td><td>250 gram</td></tr>
                <tr><td>Tepung Sagu</td><td>200 gram</td></tr>
                <tr><td>Tahu Putih</td><td>1 kotak (potong kecil)</td></tr>
                <tr><td>Garam</td><td>1 sdm</td></tr>
                <tr><td>Air Es</td><td>150 ml</td></tr>
              </tbody>
            </table>

          </div>
        </section>
      )}

      {/* === TAB ALTERNATIF === */}
      {activeTab === "alternatif" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Alternatif</h3>
            <p>Bisa menggunakan ikan patin atau tenggiri sebagai pengganti ikan giling.</p>
            <p>Tambahkan sedikit kaldu bubuk untuk kuah lebih gurih.</p>
          </div>
        </section>
      )}

      {/* === TAB PEMBUATAN === */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">

          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut untuk membuat Model khas Palembang!</p>

            <div className="step-indicator">
              {[1,2,3,4,5].map((n)=>(
                <div key={n} className={`step ${currentStep === n ? "active" : ""}`}>
                  {n}
                </div>
              ))}
            </div>
          </section>

          <div className="prep-table">
            <h3 className="prep-title">{stepContents[currentStep].title}</h3>

            <ul className="prep-list">
              {stepContents[currentStep].content}
            </ul>

            <div className="divider"></div>

            <div className="button-container">
              {currentStep > 1 && (
                <button
                  className="prev-button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Sebelumnya
                </button>
              )}

              <button
                className="next-button"
                onClick={() => {
                  if (currentStep < 5) setCurrentStep(currentStep + 1);
                  else alert("Resep selesai! Selamat menikmati!");
                }}
              >
                {currentStep === 5 ? "Selesai" : "Selanjutnya"}
              </button>
            </div>

          </div>
        </section>
      )}

      {/* === REVIEW === */}
      <section className="reviews">
        <h2 className="review-title">Bagaimana Resep ini Menurutmu?</h2>

        <div className="review-container">

          <div className="review-card">
            <h3 className="review-name">Rena</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Kuahnya gurih banget! Modelnya lembut dan isi tahunya pas."</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Dilan</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span>
              <span>★</span>
            </div>
            <p className="review-text">"Model terenak yang pernah aku buat sendiri!"</p>
          </div>

        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* === FEEDBACK === */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>

        <p className="feedback-subtitle">
          Bagikan pengalamanmu membuat Model Palembang!
        </p>

        <form className="feedback-form" onSubmit={(e)=>e.preventDefault()}>

          <label>Masukkan Nama Anda</label>
          <input type="text" placeholder="Nama lengkap Anda" required />

          <label>Pilih jumlah bintang (1–5)</label>

          <div className="stars">
            {[1,2,3,4,5].map((n)=>(
              <span
                key={n}
                style={{color: rating >= n ? "#E6A400" : "#ccc"}}
                onClick={() => setRating(n)}
              >
                ★
              </span>
            ))}
          </div>

          <label>Ceritakan Pengalaman Anda</label>
          <textarea
            rows="5"
            placeholder="Tulis ulasan Anda di sini..."
            required
          ></textarea>

          <div className="form-buttons">
            <button type="reset" className="btn-outline">Reset</button>
            <button type="submit" className="btn-filled">Kirim</button>
          </div>
        </form>
      </section>

      {/* === REKOMENDASI KULINER === */}
      <section className="kuliner">
        <h2 className="kuliner-title">Rekomendasi Tempat Kuliner</h2>

        <div className="kuliner-container">

          <div className="kuliner-card">
            <img src="/img/pempek-beringin.jpg" alt="Pempek Beringin" />
            <div className="kuliner-content">
              <h3>Pempek Beringin</h3>
              <p>Pempek khas Palembang dengan rasa autentik.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran khas Palembang dengan menu lengkap.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Pempek terenak dengan harga terjangkau.</p>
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

export default ResepModel;