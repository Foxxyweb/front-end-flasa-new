import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ ganti a href jadi Link
import "../styles/Galeri.css";

function Galeri() {
  const [filter, setFilter] = useState("all");

  const handleFilter = (category) => {
    setFilter(category);
  };

  return (
    <div>
      {/* NAVBAR */}
      <header className="navbar-container">
        <nav className="navbar-menu">
          <div className="navbar-logo">
            <img src="/img/logo flasa.png" alt="Logo Kuliner Palembang" />
          </div>

          <ul className="nav-links">
            <li className="nav-item">
              <Link to="/">Beranda</Link>
            </li>
            <li className="nav-item active">
              <Link to="/galeri">Sejarah</Link>
            </li>
            <li className="nav-item">
              <Link to="/resep">Resep</Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* KONTEN */}
      <section className="kuliner-galeri">
        <div className="galeri-header-container">
          <div className="galeri-title">
            <h2>Jelajahi Resep Kuliner Palembang</h2>
          </div>

          <div className="galeri-description">
            <span className="vertical-line"></span>
            <p>
              Setiap resep dibuat berdasarkan warisan kuliner autentik lintas
              generasi.
            </p>
          </div>
        </div>

        {/* FILTER */}
        <div className="kuliner-filter">
          <button
            className={`filter-item ${filter === "all" ? "active" : ""}`}
            onClick={() => handleFilter("all")}
          >
            Semua
          </button>

          <button
            className={`filter-item ${filter === "sarapan" ? "active" : ""}`}
            onClick={() => handleFilter("sarapan")}
          >
            Sarapan
          </button>

          <button
            className={`filter-item ${filter === "utama" ? "active" : ""}`}
            onClick={() => handleFilter("utama")}
          >
            Hidangan Utama
          </button>

          <button
            className={`filter-item ${filter === "penutup" ? "active" : ""}`}
            onClick={() => handleFilter("penutup")}
          >
            Hidangan Penutup
          </button>
        </div>

        {/* GRID KULINER */}
        <div className="kuliner-grid">
          {/* === HIDANGAN UTAMA === */}
          {(filter === "all" || filter === "utama") && (
            <>
              <div className="kuliner-card">
                <Link to="/resep/pindangikan">
                  <img src="/img/reseppindangpatin.png" alt="Pindang Ikan" />
                  <h3>Pindang Ikan</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/pindangtulang">
                  <img src="/img/reseppindangtulang.png" alt="Pindang Tulang" />
                  <h3>Pindang Tulang</h3>
                </Link>
              </div>
            </>
          )}

          {/* === SARAPAN === */}
          {(filter === "all" || filter === "sarapan") && (
            <>
              <div className="kuliner-card">
                <Link to="/resep/burgo">
                  <img src="/img/resepburgo.png" alt="Burgo" />
                  <h3>Burgo</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/miecelor">
                  <img src="/img/resepmiecelor.png" alt="Mie Celor" />
                  <h3>Mie Celor</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/model">
                  <img src="/img/resepmodel.png" alt="Model" />
                  <h3>Model</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/martabakhar">
                  <img src="/img/resepmartabakhar.png" alt="Martabak Har" />
                  <h3>Martabak Har</h3>
                </Link>
              </div>
            </>
          )}

          {/* === HIDANGAN PENUTUP === */}
          {(filter === "all" || filter === "penutup") && (
            <>
              <div className="kuliner-card">
                <Link to="/resep/kue8jam">
                  <img src="/img/resepkue8jam.png" alt="Kue 8 Jam" />
                  <h3>Kue 8 Jam</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/kuemaksuba">
                  <img src="/img/resepmaksuba.png" alt="Kue Maksuba" />
                  <h3>Kue Maksuba</h3>
                </Link>
              </div>

              <div className="kuliner-card">
                <Link to="/resep/eskacang">
                  <img src="/img/resepeskacang.png" alt="Es Kacang" />
                  <h3>Es Kacang</h3>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-section footer-galeri">
        <p>© 2025 | All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Galeri;
