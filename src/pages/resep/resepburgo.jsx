import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/resepmakan.css";

function ResepBurgo() {

  // TAB
  const [activeTab, setActiveTab] = useState("bahan");

  // STEP
  const [currentStep, setCurrentStep] = useState(1);

  const stepContents = {
    1: {
      title: "1. Persiapan Adonan",
      content: (
        <>
          <li>Campur tepung beras, tepung sagu, air, dan garam hingga rata.</li>
          <li>Pastikan adonan tidak menggumpal.</li>
        </>
      ),
    },
    2: {
      title: "2. Memasak Kulit Burgo",
      content: (
        <>
          <li>Panaskan wajan datar dan olesi sedikit minyak.</li>
          <li>Tuang adonan tipis, masak hingga matang, angkat dan dinginkan.</li>
        </>
      ),
    },
    3: {
      title: "3. Membuat Kuah Santan",
      content: (
        <>
          <li>Tumis bawang merah dan putih, tambahkan santan dan bumbu.</li>
          <li>Masak hingga kuah kental dan harum.</li>
        </>
      ),
    },
    4: {
      title: "4. Menyajikan Burgo",
      content: (
        <>
          <li>Gulung kulit burgo, potong tipis-tipis.</li>
          <li>Tuang kuah santan di atasnya.</li>
        </>
      ),
    },
    5: {
      title: "5. Finishing",
      content: (
        <>
          <li>Taburi bawang goreng dan daun seledri.</li>
          <li>Burgo siap disajikan hangat!</li>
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

      {/* HERO BURGO */}
      <section className="hero">
        <img src="/img/burgoresep.png" alt="Burgo" className="hero-img" />

        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Burgo</h1>
            <div className="rating">
              <span className="star">★</span>
              <span className="rate">5.0</span>
            </div>
          </div>

          <p className="time">⏱ 35 Menit</p>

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
        <section className="tab-content active" id="bahan">
          <div className="bahan-box">

            <h3>Bahan Utama</h3>
            <table>
              <tbody>
                <tr><td>Tepung Beras</td><td>200 gram</td></tr>
                <tr><td>Tepung Sagu</td><td>100 gram</td></tr>
                <tr><td>Air</td><td>500 ml</td></tr>
                <tr><td>Garam</td><td>1/2 sdt</td></tr>
                <tr><td>Minyak Goreng (untuk olesan)</td><td>Secukupnya</td></tr>
              </tbody>
            </table>

            <h3>Bahan Kuah Santan</h3>
            <table>
              <tbody>
                <tr><td>Ikan Gabus atau Patin (rebus, suwir halus)</td><td>200 gram</td></tr>
                <tr><td>Santan Kental</td><td>500 ml</td></tr>
                <tr><td>Bawang Merah</td><td>6 Siung</td></tr>
                <tr><td>Bawang Putih</td><td>3 Siung</td></tr>
                <tr><td>Kunyit</td><td>2 cm</td></tr>
                <tr><td>Ketumbar</td><td>1 sdt</td></tr>
                <tr><td>Lengkuas (geprek)</td><td>1 cm</td></tr>
                <tr><td>Daun Salam</td><td>2 Lembar</td></tr>
                <tr><td>Garam & Gula</td><td>Secukupnya</td></tr>
              </tbody>
            </table>

          </div>
        </section>
      )}

      {/* === TAB PEMBUATAN === */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active" id="pembuatan">

          {/* STEP SECTION */}
          <section className="steps">
            <p className="steps-text">Ikuti langkah-langkah berikut untuk membuat Burgo khas Palembang!</p>

            <div className="step-indicator">
              {[1,2,3,4,5].map((n) => (
                <div 
                  key={n}
                  className={`step ${currentStep === n ? "active" : ""}`}
                >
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

      {/* === TAB BAHAN ALTERNATIF === */}
      {activeTab === "alternatif" && (
        <section className="tab-content active">
          <div className="bahan-box">
            <h3>Bahan Alternatif</h3>
            <p>Bahan dapat diganti sesuai kebutuhan, misalnya ikan bisa diganti tuna atau tongkol.</p>
          </div>
        </section>
      )}

      {/* === REVIEW === */}
      <section className="reviews">
        <h2 className="review-title">Bagaimana Resep ini Menurutmu?</h2>

        <div className="review-container">

          <div className="review-card">
            <h3 className="review-name">Naya</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Rasa ini benar-benar otentik! Kuahnya kental dan gurih banget!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Aulia</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Pertama kali coba burgo, langsung suka banget!"</p>
          </div>

          <div className="review-card">
            <h3 className="review-name">Alyion</h3>
            <div className="review-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="review-text">"Makanan khas Palembang ini wajib dicoba, enak banget."</p>
          </div>

        </div>

        <button className="arrow left">←</button>
        <button className="arrow right">→</button>
      </section>

      {/* === FEEDBACK === */}
      <section className="feedback">

        <h2 className="feedback-title">Beri Penilaian</h2>
        <p className="feedback-subtitle">
          Berikan penilaian & ceritakan pengalamanmu tentang Burgo!
        </p>

        <form className="feedback-form" onSubmit={(e)=>e.preventDefault()}>
          <label htmlFor="nama">Masukkan Nama Anda</label>
          <input type="text" id="nama" placeholder="Nama lengkap Anda" required/>

          <label>Pilih jumlah bintang (1–5) untuk menilai</label>
          <div className="stars">
            {[1,2,3,4,5].map((n)=>(
              <span
                key={n}
                style={{color: rating >= n ? "#E6A400" : "#ccc"}}
                onClick={()=>setRating(n)}
              >
                ★
              </span>
            ))}
          </div>

          <label htmlFor="pesan">Ceritakan Pengalaman Anda</label>
          <textarea id="pesan" rows="5" placeholder="Tulis ulasan Anda di sini..." required></textarea>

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
              <p>Pempek legendaris Palembang dengan kuah cuko khas pedas-manis yang nikmat.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card">
            <img src="/img/sri-melayu.jpg" alt="Sri Melayu" />
            <div className="kuliner-content">
              <h3>Sri Melayu</h3>
              <p>Restoran khas Palembang dengan suasana nyaman dan menu tradisional yang lengkap.</p>
              <button className="btn-kuliner">Lihat Lokasi</button>
            </div>
          </div>

          <div className="kuliner-card aktif">
            <img src="/img/pempek-candy.jpg" alt="Pempek Candy" />
            <div className="kuliner-content">
              <h3>Pempek Candy</h3>
              <p>Tempat pempek populer di Palembang dengan cita rasa otentik dan harga terjangkau.</p>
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

export default ResepBurgo;
