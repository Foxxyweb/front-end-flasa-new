import { useState } from "react";
import "../../styles/resepmakan.css";

function ResepEsKacang() {
  const [activeTab, setActiveTab] = useState("bahan");
  const [currentStep, setCurrentStep] = useState(1);
  const [ratingValue, setRatingValue] = useState(0);

  const stepContents = {
    1: {
      title: "1. Persiapan Bahan",
      content: [
        "Rebus kacang merah hingga empuk dan tiriskan.",
        "Siapkan cincau, kolang-kaling, tape, dan bahan pelengkap.",
      ],
    },
    2: {
      title: "2. Membuat Santan",
      content: [
        "Rebus santan dengan sedikit garam hingga mendidih, dinginkan.",
        "Pastikan santan tidak pecah agar hasilnya lembut.",
      ],
    },
    3: {
      title: "3. Menyusun Es Kacang",
      content: [
        "Masukkan kacang merah, cincau, dan kolang-kaling ke dalam gelas saji.",
        "Tambahkan tape dan es serut di atasnya.",
      ],
    },
    4: {
      title: "4. Menambahkan Sirup dan Susu",
      content: [
        "Tuang sirup merah dan susu kental manis sesuai selera.",
        "Tambahkan santan kental di atasnya untuk rasa gurih.",
      ],
    },
    5: {
      title: "5. Sajikan",
      content: [
        "Sajikan segera dalam keadaan dingin.",
        "Tambahkan topping buah atau jelly bila suka!",
      ],
    },
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
    else alert("Resep selesai! Selamat menikmati Es Kacang Palembang!");
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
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
          <li><a href="/sejarah">Sejarah</a></li>
          <li><a href="/resep" className="active">Resep</a></li>
        </ul>
      </nav>

      {/* BACK BUTTON */}
      <a href="/resep" className="back-btn"><span>←</span></a>

      {/* HERO */}
      <section className="hero">
        <img src="/img/eskacangresep.png" alt="Es Kacang" className="hero-img" />
        <div className="hero-text">
          <div className="title-row">
            <h1>Resep Es Kacang Palembang</h1>
            <div className="rating">
              <span className="star">★</span>
              <span className="rate">4.9</span>
            </div>
          </div>
          <p className="time">⏱ 20 Menit</p>

          <div className="menu-bar">
            <button
              className={activeTab === "bahan" ? "tab-btn active" : "tab-btn"}
              onClick={() => setActiveTab("bahan")}
            >
              Bahan
            </button>

            <button
              className={activeTab === "alternatif" ? "tab-btn active" : "tab-btn"}
              onClick={() => setActiveTab("alternatif")}
            >
              Bahan Alternatif
            </button>

            <button
              className={activeTab === "pembuatan" ? "tab-btn active" : "tab-btn"}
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
              <tbody>
                <tr><td>Kacang Merah</td><td>250 gram</td></tr>
                <tr><td>Air</td><td>1 Liter</td></tr>
                <tr><td>Gula Pasir</td><td>150 gram</td></tr>
                <tr><td>Daun Pandan</td><td>2 lembar</td></tr>
                <tr><td>Garam</td><td>Sejumput</td></tr>
              </tbody>
            </table>

            <h3>Bahan Pelengkap</h3>
            <table>
              <tbody>
                <tr><td>Susu Kental Manis</td><td>4 sdm</td></tr>
                <tr><td>Santan</td><td>200 ml</td></tr>
                <tr><td>Sirup Merah</td><td>Secukupnya</td></tr>
                <tr><td>Es Serut</td><td>Secukupnya</td></tr>
                <tr><td>Nata de Coco</td><td>Secukupnya</td></tr>
                <tr><td>Kolang-kaling</td><td>Opsional</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB CARA PEMBUATAN */}
      {activeTab === "pembuatan" && (
        <section className="tab-content active">
          <section className="steps">
            <p className="steps-text">
              Ikuti langkah-langkah berikut untuk membuat Es Kacang Palembang!
            </p>
            <div className="step-indicator">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className={currentStep === n ? "step active" : "step"}>
                  {n}
                </div>
              ))}
            </div>
          </section>

          <div className="prep-table">
            <h3 className="prep-title">{stepContents[currentStep].title}</h3>

            <ul className="prep-list">
              {stepContents[currentStep].content.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="divider"></div>

            <div className="button-container">
              {currentStep > 1 && (
                <button className="prev-button" onClick={handlePrev}>
                  Sebelumnya
                </button>
              )}
              <button className="next-button" onClick={handleNext}>
                {currentStep === 5 ? "Selesai" : "Selanjutnya"}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 | All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default ResepEsKacang;
