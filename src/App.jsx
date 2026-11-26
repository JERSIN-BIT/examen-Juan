// src/App.jsx — MAPA DE RUTAS DE LA APLICACIÓN
import { Routes, Route } from 'react-router-dom';

// Layout general (ajusta la ruta si tu carpeta/archivo se llama distinto)
import Layout from './layout/Layout.jsx';

// Sections
import SectionCatalogo from './sections/SectionCatalogo.jsx';
import SectionCompras from './sections/SectionCompras.jsx';

// Pages
import Inicio from './pages/Inicio.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Resumen from './pages/Resumen.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

function App() {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />

        {/* ---------- SECTION 1: VITRINA ---------- */}
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        {/* ---------- SECTION 2: COMPRAS ---------- */}
        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>

        {/* Cualquier otra URL que no exista */}
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default App;