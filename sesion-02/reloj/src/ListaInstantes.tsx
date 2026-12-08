import type { Instante } from './instante';
import { formatearHora } from './formatearHora';

interface ListaInstantesProps {
  instantes: Instante[];
  onBorrarInstante: (id: number) => void;
}

// ListaInstantes: muestra los instantes recibidos por props.
export default function ListaInstantes({instantes, onBorrarInstante}: ListaInstantesProps) {
  return (
    <section className="lista-instantes">
      <h2>Instantes guardados</h2>

      {instantes.length === 0 ? (
        <p>Todavía no has guardado ningún instante.</p>
      ) : (
        <ul>
          {instantes.map((instante) => (
            <li key={instante.id}>
              <span>Instante {instante.id}</span>
              <strong>{formatearHora(instante.fecha)}</strong>
              <button
                type="button"
                onClick={() => onBorrarInstante(instante.id)}
                aria-label={`Borrar instante ${instante.id}`}
              >
                Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}