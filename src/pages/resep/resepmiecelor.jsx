import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/resepmakan.css";

function ResepMieCelor() {
  const [activeTab, setActiveTab] = useState("bahan");
  const [currentStep, setCurrentStep] = useState(1);
  const [rating, setRating] = useState(0);

  const stepContents = {
    1: {
      title: "1. Membuat Kuah Santan",
      content: (
        <>
          <li>Rebus santan bersama bawang merah, bawang putih, dan ebi halus.</li>
          <li>Tambahkan garam, gula, dan kaldu bubuk.</li>
        </>
      ),
    },
    2: {
      title: "2. Memasak Mie",
      content: (
        <>
          <li>Rebus mie telur hingga kenyal.</li>
          <li>Angkat dan tiriskan, beri sedikit minyak agar tidak lengket.</li>
        </>
      ),
    },
    3: {
      title: "3. Menyiapkan Udang",
      content: (
        <>
          <li>Rebus udang hingga berubah warna.</li>
          <li>Kupas kulitnya dan sisihkan.</li>
        </>
      ),
    },
    4: {
      title: "4. Menyusun Mie Celor",
      content: (
        <>
          <li>Letakkan mie dalam mangkuk.</li>
          <li>Tambahkan tauge, telur rebus, dan udang.</li>
        </>
      ),
    },
    5: {
      title: "5. Penyajian",
      content: (
        <>
          <li>Tuang kuah santan panas di atas mie.</li>
          <li>Taburi seledri dan bawang goreng.</li>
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
        <img src="/img/resepmiecelor.png" alt="Mie Celor" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Mie Celor</h1>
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

      {/* ========== TAB BAHAN ========== */}
      {activeTab === "bahan" && (
        <section className="tab-content active">
          <div className="bahan-box">

            <h3>Bahan Utama</h3>
            <table>
              <tbody>
                <tr><td>Mie Telur</td><td>250 gram</td></tr>
                <tr><td>Udang Kupas</td><td>150 gram</td></tr>
                <tr><td>Tauge</td><td>100 gram</td></tr>
                <tr><td>Telur Rebus</td><td>2 butir</td></tr>
              </tbody>
            </table>

            <h3>Bahan Kuah Santan</h3>
            <table>
              <tbody>
                <tr><td>Santan Kental</td><td>400 ml</td></tr>
                <tr><td>Bawang Putih</td><td>3 siung</td></tr>
                <tr><td>Bawang Merah</td><td>5 siung</td></tr>
                <tr><td>Ebi Halus</td><td>1 sdm</td></tr>
                <tr><td>Garam</td><td>Secukupnya</td></tr>
                <tr><td>Gula</td><td>Secukupnya</td></tr>
                <tr><td>Kaldu Bubuk</td><td>1 sdt</td></tr>
              </tbody>
            </table>

          </div>
        </section>
      )}

      {/* ========== TAB ALTERNATIF ========== */}
      {activeTab === "alternatif" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Alternatif</h3>
            <p>- Mie bisa diganti mie basah atau mie lidi.</p>
            <p>- Udang bisa diganti ayam suwir atau ikan.</p>
            <p>- Tambahkan cabai rawit untuk rasa pedas.</p>
          </div>
        </section>
      )}

      {/* ========== TAB PEMBUATAN ========== */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">

          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut membuat Mie Celor!</p>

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

      {/* ========== REVIEW ========== */}
      <section className="reviews">
        <h2 className="review-title">Bagaimana Resep ini Menurutmu?</h2>

        <div className="review-container">

          <div className="review-card">
            <h3 className="review-name">Nanda</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Rasanya creamy dan gurih banget seperti mie celor asli Palembang!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Salsa</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span>
            </div>
            <p className="review-text">"Kuahnya mantap, udangnya fresh!"</p>
          </div>

        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* ========== FEEDBACK ========== */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>
        <p className="feedback-subtitle">Bagikan pengalamanmu membuat Mie Celor!</p>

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
          <textarea rows="5" placeholder="Tulis ulasan Anda..." required></textarea>

          <div className="form-buttons">
            <button type="reset" className="btn-outline">Reset</button>
            <button type="submit" className="btn-filled">Kirim</button>
          </div>
        </form>
      </section>

      {/* ========== REKOMENDASI ========== */}
      <section className="kuliner">
        <h2 className="kuliner-title">Rekomendasi Tempat Kuliner</h2>

        <div className="kuliner-container">

          <div className="kuliner-card">
            <img src="/img/pempek-beringin.jpg" alt="Pempek Beringin" />
            <div className="kuliner-content">
              <h3>Pempek Beringin</h3>
              <p>Tempat pempek yang wajib dicoba di Palembang!</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran tradisional yang sangat populer.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Pempek nikmat dan terjangkau.</p>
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

export default ResepMieCelor;
