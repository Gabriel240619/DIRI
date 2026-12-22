import { useState } from 'react';
import type { FormEvent, MouseEventHandler } from 'react';
import type { MenuItem } from '../../entities/entities';

interface FoodOrderProps {
  food: MenuItem;
  onQuantityUpdated(id: number, quantity: number): void;
  onReturnToMenu: MouseEventHandler<HTMLButtonElement> | undefined;
}

export default function FoodOrder({food, onQuantityUpdated, onReturnToMenu}: FoodOrderProps) {
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState('');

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

    onQuantityUpdated(food.id, quantity);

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