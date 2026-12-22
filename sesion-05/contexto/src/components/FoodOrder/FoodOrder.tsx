import { useState, useContext } from 'react';
import type { FormEvent, MouseEventHandler } from 'react';
import type { MenuItem } from '../../entities/entities';
import { FoodItemsContext } from '../../context/FoodContext';

interface FoodOrderProps {
  food: MenuItem;
  onReturnToMenu: MouseEventHandler<HTMLButtonElement> | undefined;
}


export default function FoodOrder({food, onReturnToMenu}: FoodOrderProps) {
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState('');

  const contexto = useContext(FoodItemsContext);

  if (!contexto) {
    throw new Error(
      'FoodOrder necesita estar dentro de FoodItemsContext',
    );
  }

  const { setMenuItems } = contexto;

  const totalPrice = food.price * quantity;

  const isValidQuantity =
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= food.quantity;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidQuantity || confirmation !== '') {
      return;
    }

    setMenuItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== food.id) {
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

    setConfirmation(
      `Pedido confirmado: ${quantity} unidades de ${food.name}. ` +
      `Total: ${totalPrice.toFixed(2)} $. ` +
      'Recoge tu pedido y paga en efectivo.',
    );
  }

  return (
    <section className="foodOrder">
      <h2>Pedido de {food.name}</h2>

      <img
        className="foodImg"
        src={`/images/${food.image}`}
        alt={food.name}
      />

      <p>{food.desc}</p>
      <p>Precio por unidad: {food.price.toFixed(2)} $</p>
      <p>Unidades disponibles: {food.quantity}</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="order-quantity">Cantidad:</label>

        <input
          id="order-quantity"
          type="number"
          min={1}
          max={food.quantity}
          step={1}
          value={quantity}
          onChange={(event) =>
            setQuantity(Number(event.target.value))
          }
          disabled={confirmation !== ''}
          required
        />

        <p>
          Total: <strong>{totalPrice.toFixed(2)} $</strong>
        </p>

        <button
          type="submit"
          disabled={!isValidQuantity || confirmation !== ''}
        >
          Enviar Pedido
        </button>
      </form>

      {confirmation && (
        <p role="status">{confirmation}</p>
      )}

      <button type="button" onClick={onReturnToMenu}>
        Volver al menú
      </button>
    </section>
  );
}