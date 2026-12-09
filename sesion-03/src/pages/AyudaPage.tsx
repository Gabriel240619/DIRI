import { NavLink, Outlet } from 'react-router';

export default function AyudaPage() {
  return (
    <section>
      <h1>Ayuda</h1>

      <p>Selecciona una sección de la ayuda.</p>

      <nav className="submenu" aria-label="Secciones de ayuda">
        <NavLink to="/ayuda/preguntas-frecuentes">
          Preguntas más frecuentes
        </NavLink>

        <NavLink to="/ayuda/referencia">
          Referencia
        </NavLink>
      </nav>

      <Outlet />
    </section>
  );
}