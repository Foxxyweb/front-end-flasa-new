import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/resepmakan.css";

function ResepMartabakHar() {

  // TAB AKTIF
  const [activeTab, setActiveTab] = useState("bahan");

  // STEP
  const [currentStep, setCurrentStep] = useState(1);

  const stepContents = {
    1: {
      title: "1. Persiapan Bahan",
      content: (
        <>
          <li>Siapkan kulit martabak dan bahan isian.</li>
          <li>Kocok telur bersama bumbu halus.</li>
        </>
      ),
    },
    2: {
      title: "2. Membuat Isian Martabak",
      content: (
        <>
          <li>Tumis bawang, daun bawang, dan bumbu hingga harum.</li>
          <li>Masukkan telur kocok, aduk hingga tercampur rata.</li>
        </>
      ),
    },
    3: {
      title: "3. Menggoreng Martabak",
      content: (
        <>
          <li>Bentangkan kulit di wajan datar.</li>
          <li>Tuang isian telur lalu lipat hingga berbentuk kotak.</li>
        </>
      ),
    },
    4: {
      title: "4. Memasak Kuah Kari (Saus Martabak Har)",
      content: (
        <>
          <li>Tumis bawang dan rempah.</li>
          <li>Tambahkan santan, garam, kari, dan masak sampai sedikit mengental.</li>
        </>
      ),
    },
    5: {
      title: "5. Penyajian",
      content: (
        <>
          <li>Potong martabak menjadi 6–8 bagian.</li>
          <li>Sajikan dengan kuah kari hangat.</li>
        </>
      ),
    },
  };

  // RATING
  const [rating, setRating] = useState(0);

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
        <img src="/img/resepmartabakhar.png" alt="Martabak Har" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Martabak Har</h1>
            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 40 Menit</p>

          {/* TAB BUTTON */}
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

            <h3>Bahan Utama</h3>
            <table>
              <tbody>
                <tr><td>Kulit Lumpia / Kulit Martabak</td><td>6 lembar</td></tr>
                <tr><td>Telur</td><td>3 butir</td></tr>
                <tr><td>Daun Bawang (iris)</td><td>2 batang</td></tr>
                <tr><td>Bawang Merah</td><td>4 siung</td></tr>
                <tr><td>Bawang Putih</td><td>2 siung</td></tr>
                <tr><td>Garam & Lada</td><td>Secukupnya</td></tr>
                <tr><td>Minyak Goreng</td><td>Secukupnya</td></tr>
              </tbody>
            </table>

            <h3>Bahan Kuah Kari</h3>
            <table>
              <tbody>
                <tr><td>Santan</td><td>300 ml</td></tr>
                <tr><td>Bawang Merah</td><td>5 siung</td></tr>
                <tr><td>Bawang Putih</td><td>3 siung</td></tr>
                <tr><td>Bumbu Kari Bubuk</td><td>1 sdm</td></tr>
                <tr><td>Garam & Gula</td><td>Secukupnya</td></tr>
                <tr><td>Minyak untuk menumis</td><td>Secukupnya</td></tr>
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
            <p>Isian bisa diganti daging cincang, ayam, atau sayuran sesuai selera.</p>
          </div>
        </section>
      )}

      {/* === TAB PEMBUATAN === */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">

          {/* STEP SECTION */}
          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut untuk membuat Martabak Har!</p>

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
                  else alert("Resep selesai! Selamat mencoba!");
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
            <h3 className="review-name">Rafi</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Martabak Har ini enak banget, kuahnya wangi kari asli!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Sela</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span>
              <span>★</span>
            </div>
            <p className="review-text">"Resepnya gampang diikuti, rasanya mirip yang di Sumsel!"</p>
          </div>

        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* === FEEDBACK === */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>
        <p className="feedback-subtitle">
          Berikan penilaian & ceritakan pengalamanmu memasak Martabak Har!
        </p>

        <form className="feedback-form" onSubmit={(e)=>e.preventDefault()}>
          <label htmlFor="nama">Masukkan Nama Anda</label>
          <input type="text" id="nama" placeholder="Nama lengkap Anda" required />

          <label>Pilih jumlah bintang (1–5) untuk menilai</label>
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

          <label htmlFor="pesan">Ceritakan Pengalaman Anda</label>
          <textarea 
            id="pesan"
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
              <p>Pempek legendaris dengan cita rasa otentik Palembang.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Tempat makan keluarga khas Palembang.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Favorit warga lokal dengan harga terjangkau.</p>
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

export default ResepMartabakHar;
