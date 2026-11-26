
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../services/useCarritoStore.js';

function Header() {
  const navigate = useNavigate();

  // Calculamos el TOTAL de unidades del carrito.
  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );

  // "totalUnidades" cambie (está en el arreglo de dependencias).
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) MercaCauca` : 'MercaCauca';
  }, [totalUnidades]);

  return (
    <header className="header">
      <div className="header__marca">
        <div>
          <h1 className="header__titulo">MercaCauca</h1>
          <p className="header__lema">TU MERCADO  ACTIVO 24/7</p>
        </div>
      </div>

      {/* Botón del carrito: navega a /compras y muestra el contador */}
      <button
        type="button"
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`Ver carrito, ${totalUnidades} productos`}
      >
        🛒
        {/* Solo mostramos la burbuja si hay productos */}
        {totalUnidades > 0 && (
          <span className="header__burbuja">{totalUnidades}</span>
        )}
      </button>
    </header>
  );
}

export default Header;
