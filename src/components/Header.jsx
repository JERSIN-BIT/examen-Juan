// src/components/Header.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../services/useCarritoStore.js';

function Header() {
  const navigate = useNavigate();

  const totalUnidades = useCarritoStore((state) =>
    (state.productos ?? []).reduce(
      (acumulado, p) => acumulado + (Number(p.cantidad) || 0),
      0
    )
  );

  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) MercaCauca` : 'MercaCauca';
  }, [totalUnidades]);

  return (
    <header className="header">
      <div className="header__marca">
        <div>
          <h1 className="header__titulo">MercaCauca</h1>
          <p className="header__lema">TU MERCADO ACTIVO 24/7</p>
        </div>
      </div>

      <button
        type="button"
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`Ver carrito, ${totalUnidades} productos`}
      >
        🛒
        {totalUnidades > 0 && (
          <span className="header__burbuja">{totalUnidades}</span>
        )}
      </button>
    </header>
  );
}

export default Header;