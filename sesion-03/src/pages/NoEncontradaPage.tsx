import { Link } from 'react-router';

export default function NoEncontradaPage() {
  return (
    <section>
      <h1>Ruta no encontrada</h1>

      <p>La dirección que has solicitado no existe.</p>

      <Link to="/">
        Volver al inicio
      </Link>
    </section>
  );
}