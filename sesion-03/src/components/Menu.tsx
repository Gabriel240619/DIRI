import { NavLink, useNavigate } from 'react-router';

export default function Menu() {
  const navigate = useNavigate();

  return (
    <nav className="menu" aria-label="Navegación principal">
      <NavLink to="/" end>
        Inicio
      </NavLink>

      <NavLink to="/items">
        Items
      </NavLink>

      <NavLink to="/ayuda">
        Ayuda
      </NavLink>

      <button
        type="button"
        onClick={() => navigate('/ayuda')}
      >
        Abrir ayuda
      </button>
    </nav>
  );
}