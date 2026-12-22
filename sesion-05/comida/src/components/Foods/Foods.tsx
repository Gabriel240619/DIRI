import { useState } from 'react';
import type { MenuItem } from '../../entities/entities';
import FoodOrder from '../FoodOrder/FoodOrder';

interface FoodsProps {
  foodItems: MenuItem[];
  onQuantityUpdated(id: number, quantity: number): void;
}

export default function Foods({foodItems, onQuantityUpdated}: FoodsProps) {
  const [selectedFoodId, setSelectedFoodId] =
    useState<number | null>(null);

  const selectedFood = foodItems.find(
    (item) => item.id === selectedFoodId,
  );

  if (selectedFood) {
    return (
      <FoodOrder
        key={selectedFood.id}
        food={selectedFood}
        onQuantityUpdated={onQuantityUpdated}
        onReturnToMenu={() => setSelectedFoodId(null)}
      />
    );
  }

  return (
    <section>
      <h2 className="foodTitle">Carta</h2>

      <ul className="ulFoods">
        {foodItems.map((item) => (
          <li key={item.id} className="liFoods">
            <img
              className="foodImg"
              src={`/images/${item.image}`}
              alt={item.name}
            />

            <div className="foodItem">
              <h3>{item.name}</h3>
              <p className="foodDesc">{item.desc}</p>

              <p className="foodPrice">
                {item.price.toFixed(2)} $
              </p>

              <p>Disponibles: {item.quantity}</p>

              <button
                type="button"
                onClick={() => setSelectedFoodId(item.id)}
                disabled={item.quantity === 0}
              >
                {item.quantity === 0
                  ? 'Agotado'
                  : 'Seleccionar'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}