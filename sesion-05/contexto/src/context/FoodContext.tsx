import { createContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { MenuItem } from '../entities/entities';

interface FoodContextValue {
  menuItems: MenuItem[];
  setMenuItems: Dispatch<SetStateAction<MenuItem[]>>;
}

export const FoodItemsContext = createContext<FoodContextValue | null>(null);