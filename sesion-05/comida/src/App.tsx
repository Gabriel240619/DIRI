import { lazy, Suspense, useState } from 'react';
import type { MenuItem } from './entities/entities';
import './App.css';

const Foods = lazy(
  () => import('./components/Foods/Foods'),
);

export default function App() {
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false);

    const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: 1,
      name: 'Hamburguesa de Pollo',
      quantity: 40,
      desc: 'Hamburguesa de pollo frito con lechuga y mayonesa',
      price: 24,
      image: 'cb.jpg',
    },
    {
      id: 2,
      name: 'Hamburguesa Vegana',
      quantity: 20,
      desc: 'Hamburguesa vegetal con lechuga y tomate',
      price: 12,
      image: 'vb.jpg',
    },
    {
      id: 3,
      name: 'Patatas Fritas',
      quantity: 30,
      desc: 'Ración de patatas fritas crujientes',
      price: 5,
      image: 'chips.jpg',
    },
    {
      id: 4,
      name: 'Helado',
      quantity: 15,
      desc: 'Helado para acompañar tu pedido',
      price: 4,
      image: 'ic.jpg',
    },
  ]);

  function handleQuantityUpdated(
    id: number,
    quantity: number,
  ) {
    setMenuItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id) {
          return item;
        }

        if (
          !Number.isInteger(quantity) ||
          quantity < 1 ||
          quantity > item.quantity
        ) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity - quantity,
        };
      }),
    );
  }

  return (
    <main className="App">
      <h1 className="title">Comida Rápida Online</h1>

      <p>Pedidos para recoger. Pago en efectivo al recoger.</p>

      <button
        className="toggleButton"
        type="button"
        onClick={() =>
          setIsChooseFoodPage((currentPage) => !currentPage)
        }
      >
        {isChooseFoodPage
          ? 'Disponibilidad'
          : 'Pedir Comida'}
      </button>

      {!isChooseFoodPage && (
        <>
          <h2 className="subTitle">Menús</h2>

          <ul className="ulApp">
            {menuItems.map((item) => (
              <li key={item.id} className="liApp">
                <p>{item.name}</p>
                <p>Existencias: {item.quantity}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      {isChooseFoodPage && (
        <Suspense
          fallback={
            <p role="status">Cargando carta...</p>
          }
        >
          <Foods
            foodItems={menuItems}
            onQuantityUpdated={handleQuantityUpdated}
          />
        </Suspense>
      )}
    </main>
  );
}