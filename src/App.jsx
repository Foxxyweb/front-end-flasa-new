import { Routes, Route } from "react-router-dom";

// ==========================
// PAGE UTAMA
// ==========================
import Home from "./pages/home.jsx";
import Galeri from "./pages/galeri.jsx";
import Resep from "./pages/resep.jsx";

// ==========================
// IMPORT HALAMAN SEJARAH
// (Sesuai dengan file di folder pages/sejarah)
// ==========================
import SJRBurgo from "./pages/sejarah/sjrburgo.jsx";
import SJREsKacang from "./pages/sejarah/sjreskacang.jsx";
import SJRKue8Jam from "./pages/sejarah/sjrkue8jam.jsx";
import SJRMaksuba from "./pages/sejarah/sjrmaksuba.jsx";
import SJRMartabakHar from "./pages/sejarah/sjrmartabakhar.jsx";
import SJRModel from "./pages/sejarah/sjrmode.jsx"; // Perhatikan: nama file di gambar adalah 'sjrmode.jsx'
import SJRPindangIkan from "./pages/sejarah/sjrpindangikan.jsx";
import SJRPindangTulang from "./pages/sejarah/sjrpindangtulang.jsx";

// ==========================
// IMPORT HALAMAN RESEP
// (Sesuai dengan file di folder pages/resep)
// ==========================
import ResepBurgo from "./pages/resep/resepburgo.jsx";
import ResepEsKacang from "./pages/resep/resepeskacang.jsx";
import ResepKue8Jam from "./pages/resep/resepkue8jam.jsx";
import ResepMaksuba from "./pages/resep/resepmaksuba.jsx";
import ResepMartabakHar from "./pages/resep/resepmartabakhar.jsx";
import ResepMieCelor from "./pages/resep/resepmiecelor.jsx";
import ResepModel from "./pages/resep/resepmodel.jsx";
import ResepPindangIkan from "./pages/resep/reseppindangikan.jsx";
import ResepPindangTulang from "./pages/resep/reseppindangtulang.jsx";

function App() {
  return (
    <>
      <Routes>

        {/* ========================== */}
        {/* HALAMAN UTAMA */}
        {/* ========================== */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* ========================== */}
        {/* NAVIGASI UTAMA */}
        {/* ========================== */}
        <Route path="/galeri" element={<Galeri />} />
        <Route path="/resep" element={<Resep />} />

        {/* ========================== */}
        {/* RUTE SEJARAH */}
        {/* ========================== */}
        <Route path="/sjrburgo" element={<SJRBurgo />} />
        <Route path="/sjreskacang" element={<SJREsKacang />} />
        <Route path="/sjrkue8jam" element={<SJRKue8Jam />} />
        <Route path="/sjrmaksuba" element={<SJRMaksuba />} />
        <Route path="/sjrmartabakhar" element={<SJRMartabakHar />} />
        {/* Catatan: Path di bawah ini untuk file 'sjrmode.jsx' */}
        <Route path="/sjrmodel" element={<SJRModel />} /> 
        <Route path="/sjrpindangikan" element={<SJRPindangIkan />} />
        <Route path="/sjrpindangtulang" element={<SJRPindangTulang />} />

        {/* ========================== */}
        {/* RUTE RESEP */}
        {/* ========================== */}
        <Route path="/resepburgo" element={<ResepBurgo />} />
        <Route path="/resepeskacang" element={<ResepEsKacang />} />
        <Route path="/resepkue8jam" element={<ResepKue8Jam />} />
        <Route path="/resepmaksuba" element={<ResepMaksuba />} />
        <Route path="/resepmartabakhar" element={<ResepMartabakHar />} />
        <Route path="/resepmiecelor" element={<ResepMieCelor />} />
        <Route path="/resepmodel" element={<ResepModel />} />
        <Route path="/reseppindangikan" element={<ResepPindangIkan />} />
        <Route path="/reseppindangtulang" element={<ResepPindangTulang />} />

      </Routes>
    </>
  );
}

export default App;