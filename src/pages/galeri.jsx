import React, { useState } from "react";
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
              <a href="/">Beranda</a>
            </li>
            <li className="nav-item active">
              <a href="/galeri">Sejarah</a>
            </li>
            <li className="nav-item">
              <a href="/resep">Resep</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* KONTEN */}
      <section className="kuliner-galeri">
        <div className="galeri-header-container">
          <div className="galeri-title">
            <h2>Jelajahi Kuliner Palembang</h2>
          </div>

          <div className="galeri-description">
            <span className="vertical-line"></span>
            <p>Setiap hidangan dibuat berdasarkan resep autentik lintas generasi.</p>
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

          {/* Pindang Ikan */}
          {(filter === "all" || filter === "utama") && (
            <div className="kuliner-card" data-category="utama">
              <a href="/sjrpindangikan">
                <img src="/img/reseppindangpatin.png" alt="Pindang Ikan" />
                <h3>Pindang Ikan</h3>
              </a>
            </div>
          )}

          {/* Pindang Tulang */}
          {(filter === "all" || filter === "utama") && (
            <div className="kuliner-card">
              <a href="/sjrpindangtulang">
                <img src="/img/reseppindangtulang.png" alt="Pindang Tulang" />
                <h3>Pindang Tulang</h3>
              </a>
            </div>
          )}

          {/* Burgo */}
          {(filter === "all" || filter === "sarapan") && (
            <div className="kuliner-card">
              <a href="/sjrburgo">
                <img src="/img/resep kue8jam.png" alt="Burgo" />
                <h3>Burgo</h3>
              </a>
            </div>
          )}

          {/* Mie Celor */}
          {(filter === "all" || filter === "sarapan") && (
            <div className="kuliner-card">
              <a href="/sjrmiecelor">
                <img src="/img/resepmiecelor.png" alt="Mie Celor" />
                <h3>Mie Celor</h3>
              </a>
            </div>
          )}

          {/* Model */}
          {(filter === "all" || filter === "sarapan") && (
            <div className="kuliner-card">
              <a href="/sjrmodel">
                <img src="/img/resepmodel.png" alt="Model" />
                <h3>Model</h3>
              </a>
            </div>
          )}

          {/* Martabak Har */}
          {(filter === "all" || filter === "sarapan") && (
            <div className="kuliner-card">
              <a href="/sjrmartabakhar">
                <img src="/img/resepmartabakhar.png" alt="Martabak Har" />
                <h3>Martabak Har</h3>
              </a>
            </div>
          )}

          {/* Kue 8 Jam */}
          {(filter === "all" || filter === "penutup") && (
            <div className="kuliner-card">
              <a href="/sjrkue8jam">
                <img src="/img/resep kue8jam.png" alt="Kue 8 Jam" />
                <h3>Kue 8 Jam</h3>
              </a>
            </div>
          )}

          {/* Kue Maksuba */}
          {(filter === "all" || filter === "penutup") && (
            <div className="kuliner-card">
              <a href="/sjrkuemaksuba">
                <img src="/img/resepmartabakhar.png" alt="Kue Maksuba" />
                <h3>Kue Maksuba</h3>
              </a>
            </div>
          )}

          {/* Es Kacang */}
          {(filter === "all" || filter === "penutup") && (
            <div className="kuliner-card">
              <a href="/sjreskacangmerah">
                <img src="/img/resepeskacang.png" alt="Es Kacang" />
                <h3>Es Kacang</h3>
              </a>
            </div>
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
