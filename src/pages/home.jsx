import "../styles/style.css";

function Home() {
  return (
    <div>
      {/* === NAVBAR === */}
      <nav className="navbar">
        <div className="navbar-logo">
          <img src="/img/logo_flasa.png" alt="flasa Logo" />
        </div>
        <ul className="navbar-menu">
          <li><a href="/" className="active">Beranda</a></li>
          <li><a href="/galeri">Sejarah</a></li>
          <li><a href="/resep">Resep</a></li>
        </ul>
      </nav>

      {/* === HERO === */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Jelajah Kuliner <br />
            <span>Autentik Palembang!</span>
          </h1>
          <p>
            Setiap makanan punya cerita. Jelajahi ragam kuliner Palembang dan
            temukan makna di balik rasanya.
          </p>
          <a href="/galeri" className="btn-eksplorasi">
            Eksplorasi Sekarang
          </a>
        </div>

        <div className="hero-image">
          <img src="/img/tampilan-utama-web.png" alt="Kuliner Palembang" />
        </div>
      </section>

      {/* === WHY SECTION === */}
      <section className="why-section">
        <h2>Mengapa Kuliner Palembang Istimewa</h2>

        <div className="why-cards">
          <div className="why-card">
            <img src="/img/pempek.png" alt="Rasa yang Autentik" />
            <h3>Rasa yang Autentik</h3>
            <p>
              Resepnya diwariskan turun-temurun, sehingga cita rasanya tetap
              terjaga dan autentik sejak dahulu.
            </p>
          </div>

          <div className="why-card">
            <img src="/img/mie-celor.png" alt="Cerita di Balik Hidangan" />
            <h3>Cerita di Balik Hidangan</h3>
            <p>
              Setiap makanan punya makna dari hidangan sehari-hari, sajian
              perayaan, hingga simbol kekeluargaan.
            </p>
          </div>

          <div className="why-card">
            <img src="/img/tekwan.png" alt="Perpaduan Budaya" />
            <h3>Perpaduan Budaya</h3>
            <p>
              Kuliner Palembang lahir dari akulturasi budaya Melayu, Tionghoa,
              hingga Arab, yang membuatnya kaya variasi.
            </p>
          </div>

          <div className="why-card">
            <img src="/img/kue-8-jam-home.png" alt="Bahan Lokal Berkualitas" />
            <h3>Bahan Lokal Berkualitas</h3>
            <p>
              Banyak masakan menggunakan ikan segar dari Sungai Musi dan rempah
              khas daerah, sehingga rasa lebih alami.
            </p>
          </div>
        </div>
      </section>

      {/* === HISTORY SECTION === */}
      <section className="history-section">
        <h2>Sejarah Kuliner Palembang</h2>

        <div className="history-cards">
          <div className="history-card">
            <div className="history-img">
              <img src="/img/jampera.png" alt="Sejarah Pindang Ikan" />
              <div className="play-button">&#9658;</div>
            </div>
            <div className="history-content">
              <h3>Sejarah Pindang Ikan</h3>
              <p>
                Hidangan berkuah segar khas Palembang yang lahir dari perpaduan
                rempah dan ikan sungai. Pindang menjadi simbol kehangatan
                keluarga dan kekayaan rasa dari tepian Sungai Musi.
              </p>
              <div className="btn-history-container">
                <a href="/sejarah/pindang" className="btn-history">
                  Lihat Selengkapnya
                </a>
              </div>
            </div>
          </div>

          <div className="history-card">
            <div className="history-img">
              <img src="/img/jampera.png" alt="Sejarah Kue 8 Jam" />
              <div className="play-button">&#9658;</div>
            </div>
            <div className="history-content">
              <h3>Sejarah Kue 8 Jam</h3>
              <p>
                Kue manis berwarna cokelat keemasan yang dimasak selama delapan
                jam tanpa henti. Kini menjadi warisan kuliner kebanggaan
                Palembang.
              </p>
              <div className="btn-history-container">
                <a href="/sejarah/kue8jam" className="btn-history">
                  Lihat Selengkapnya
                </a>
              </div>
            </div>
          </div>

          <div className="history-card">
            <div className="history-img">
              <img src="/img/jampera.png" alt="Sejarah Martabak Har" />
              <div className="play-button">&#9658;</div>
            </div>
            <div className="history-content">
              <h3>Sejarah Martabak Har</h3>
              <p>
                Berawal dari resep keluarga sederhana, Martabak Har kini jadi
                ikon kuliner malam Palembang. Cita rasa telur dan kari khasnya
                membuatnya digemari lintas generasi.
              </p>
              <div className="btn-history-container">
                <a href="/sejarah/martabakhar" className="btn-history">
                  Lihat Selengkapnya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === RESEP SECTION === */}
      <section className="resep-section">
        <div className="section-bg-ampera"></div>
        <h2>Resep Makanan Khas Palembang</h2>

        <div className="resep-cards">
          <div className="resep-card">
            <img src="/img/burgo-home.png" alt="Burgo" />
            <h3>BURGO</h3>
            <p>Lempengan tepung beras dengan kuah gurih santan.</p>
            <a href="/resep/burgo" className="btn-resep">Lihat Resep</a>
          </div>

          <div className="resep-card">
            <img src="/img/kue-8-jam-home.png" alt="Kue 8 Jam" />
            <h3>KUE 8 JAM</h3>
            <p>Kue legit khas Palembang yang dimasak selama 8 jam.</p>
            <a href="/resep/kue8jam" className="btn-resep">Lihat Resep</a>
          </div>

          <div className="resep-card">
            <img src="/img/es-kacang-home.png" alt="Es Kacang" />
            <h3>ES KACANG</h3>
            <p>Es serut dengan kacang, sirup, dan aneka topping segar.</p>
            <a href="/resep/eskacang" className="btn-resep">Lihat Resep</a>
          </div>
        </div>
      </section>

      {/* === REKOMENDASI SECTION === */}
      <section className="rekom-section">
        <div className="section-bg-ampera"></div>

        <div className="rekom-container">
          <div className="rekom-img">
            <img src="/img/peta.png" alt="Peta Palembang" />
          </div>
          <div className="rekom-text">
            <h2>Rekomendasi Tempat Kuliner Khas Palembang</h2>
            <p>
              Dari pempek legendaris hingga hidden gems yang jarang diketahui,
              jelajahi ragam kuliner Palembang di sini.
            </p>
            <a href="/galeri" className="btn-rekom">Jelajahi Di Sini</a>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="footer">
        <p>© 2025 | All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;