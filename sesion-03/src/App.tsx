import { Link, Route, Routes } from 'react-router';

import Menu from './components/Menu';
import ItemsPage from './pages/ItemsPage';
import AyudaPage from './pages/AyudaPage';
import PreguntasFrecuentesPage from './pages/PreguntasFrecuentesPage';
import ReferenciaPage from './pages/ReferenciaPage';
import NoEncontradaPage from './pages/NoEncontradaPage';

import './App.css';

export default function App() {
  return (
    <>
      <Menu />

      <main className="aplicacion">
        <Routes>
          <Route
            path="/"
            element={
              <section>
                <h1>Catálogo de productos</h1>

                <p>
                  Consulta productos, busca uno concreto
                  y revisa sus datos.
                </p>

                <Link to="/items">
                  Abrir catálogo
                </Link>
              </section>
            }
          />

          <Route
            path="/items/:id?"
            element={<ItemsPage />}
          />

          <Route
            path="/ayuda"
            element={<AyudaPage />}
          >
            <Route
              path="preguntas-frecuentes"
              element={<PreguntasFrecuentesPage />}
            />

            <Route
              path="referencia"
              element={<ReferenciaPage />}
            />
          </Route>

          <Route
            path="*"
            element={<NoEncontradaPage />}
          />
        </Routes>
      </main>
    </>
  );
}