import { Link, useParams } from 'react-router';
import { useItemsViewModel } from '../hooks/useItemsViewModel';
import ModalNoEncontrado from '../components/ModalNoEncontrado';

export default function ItemsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <ContenidoItems
      key={id === undefined ? 'lista-completa' : `item-${id}`}
      id={id}
    />
  );
}

function ContenidoItems({ id }: { id: string | undefined }) {
  const {
    items,
    seleccionado,
    busqueda,
    filtro,
    modalAbierto,
    cambiarBusqueda,
    buscar,
    seleccionarItem,
    cerrarModal,
    cambiarFiltro,
  } = useItemsViewModel(id);

  return (
    <section>
      <h1>Catálogo de items</h1>

      <p>
        {id === undefined
          ? 'Mostrando el catálogo completo.'
          : `Mostrando el item con ID ${id}.`}
      </p>

      <p>
        <Link to="/items">Ver todos</Link>
        {' | '}
        <Link to="/items/2">Ver solamente el item 2</Link>
      </p>

      <form
        className="buscador"
        onSubmit={(event) => {
          event.preventDefault();
          buscar();
        }}
      >
        <label htmlFor="busqueda">
          Buscar en el catálogo por ID o nombre completo
        </label>

        <div className="fila-busqueda">
          <input
            id="busqueda"
            type="search"
            value={busqueda}
            onChange={(event) =>
              cambiarBusqueda(event.target.value)
            }
            placeholder="Ejemplo: 2 o Ratón"
            required
          />

          <button type="submit">
            Buscar
          </button>
        </div>
      </form>

      <div className="filtro">
        <label htmlFor="filtro">
          Filtrar la lista por contenido
        </label>

        <input
          id="filtro"
          type="search"
          value={filtro}
          onChange={(event) =>
            cambiarFiltro(event.target.value)
          }
          placeholder="Escribe parte del ID o nombre"
        />
      </div>

      <h2>Lista de items</h2>

      {items.length === 0 ? (
        <p>No hay items para mostrar.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Acción</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className={
                  seleccionado?.id === item.id
                    ? 'seleccionado'
                    : ''
                }
              >
                <td>{item.id}</td>
                <td>{item.nombre}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => seleccionarItem(item.id)}
                  >
                    Seleccionar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <section
        className="detalle"
        aria-labelledby="titulo-detalle"
        aria-live="polite"
      >
        <h2 id="titulo-detalle">
          Item seleccionado
        </h2>

        {seleccionado === null ? (
          <p>Selecciona un item de la lista o utiliza el buscador.</p>
        ) : (
          <dl>
            <dt>ID</dt>
            <dd>{seleccionado.id}</dd>

            <dt>Nombre</dt>
            <dd>{seleccionado.nombre}</dd>

            <dt>Precio</dt>
            <dd>{seleccionado.precio.toFixed(2)} €</dd>
          </dl>
        )}
      </section>

      <ModalNoEncontrado
        abierto={modalAbierto}
        onCerrar={cerrarModal}
      />
    </section>
  );
}