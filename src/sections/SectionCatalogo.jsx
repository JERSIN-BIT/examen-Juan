// SectionCatalogo.jsx — SECTION 1
// Es una ruta PADRE (/catalogo). Tiene:
//  - Pestañas con <NavLink> hacia sus rutas HIJAS.
import { NavLink, Outlet } from 'react-router-dom';


function SectionCatalogo() {
  return (
    <section className="seccion">

      {/* Rutas internas de la sección.*/}
      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Cargados con Axios
        </NavLink>
      </div>

      {/* Aquí aparece ProductosFetch o ProductosAxios */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
