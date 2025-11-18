import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/resepmakan.css";

function ResepKue8Jam() {

  const [activeTab, setActiveTab] = useState("bahan");
  const [currentStep, setCurrentStep] = useState(1);
  const [rating, setRating] = useState(0);

  const stepContents = {
    1: {
      title: "1. Persiapan Bahan Kue",
      content: (
        <>
          <li>Siapkan telur, gula, dan mentega.</li>
          <li>Panaskan kukusan atau oven untuk pemanasan awal.</li>
        </>
      ),
    },
    2: {
      title: "2. Mengocok Adonan",
      content: (
        <>
          <li>Kocok telur dan gula hingga mengembang.</li>
          <li>Tambahkan mentega cair secara perlahan.</li>
        </>
      ),
    },
    3: {
      title: "3. Menambahkan Susu & Tepung",
      content: (
        <>
          <li>Masukkan susu kental manis.</li>
          <li>Tambahkan sedikit tepung agar lebih padat (opsional).</li>
        </>
      ),
    },
    4: {
      title: "4. Proses Pemanggangan / Pengukusan 8 Jam",
      content: (
        <>
          <li>Tuang adonan ke loyang.</li>
          <li>Masak dengan api kecil selama 8 jam hingga matang pekat.</li>
        </>
      ),
    },
    5: {
      title: "5. Penyajian",
      content: (
        <>
          <li>Dinginkan dahulu sebelum dipotong.</li>
          <li>Sajikan dengan topping sesuai selera.</li>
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
        <img src="/img/resep kue8jam.png" alt="Kue 8 Jam" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Kue 8 Jam</h1>
            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 8 Jam</p>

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
                <tr><td>Telur Ayam</td><td>10 butir</td></tr>
                <tr><td>Gula Pasir</td><td>300 gram</td></tr>
                <tr><td>Mentega Cair</td><td>200 gram</td></tr>
                <tr><td>Susu Kental Manis</td><td>1 kaleng</td></tr>
                <tr><td>Vanili</td><td>1 sdt</td></tr>
              </tbody>
            </table>

            <h3>Bahan Tambahan</h3>
            <table>
              <tbody>
                <tr><td>Tepung Terigu</td><td>2 sdm (opsional)</td></tr>
                <tr><td>Pewarna Makanan</td><td>Secukupnya (opsional)</td></tr>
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
            <p>Jika ingin rasa lebih gurih, bisa ditambah sedikit santan kental.</p>
            <p>Bisa juga menambahkan kayu manis atau pandan untuk aroma.</p>
          </div>
        </section>
      )}

      {/* === TAB PEMBUATAN === */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">

          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut untuk membuat Kue 8 Jam otentik Palembang!</p>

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
            <h3 className="review-name">Santi</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Rasanya lembut dan manisnya pas! Mirip yang dijual di Palembang."</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Alya</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span>
              <span>★</span>
            </div>
            <p className="review-text">"Kuenya lembut banget dan warnanya cantik!"</p>
          </div>

        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* === FEEDBACK === */}
      <section className="feedback">
        <h2 className="feedback-title">Beri Penilaian</h2>

        <p className="feedback-subtitle">
          Berikan penilaian & ceritakan pengalamanmu membuat Kue 8 Jam!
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
              <p>Pempek khas Palembang yang terkenal dengan rasa autentik.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran tradisional dengan menu khas Palembang.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Salah satu pempek terenak dengan harga terjangkau.</p>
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

export default ResepKue8Jam;
