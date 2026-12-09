import { useState, useSyncExternalStore } from 'react';
import { ItemsViewModel } from '../viewmodels/ItemsViewModel';

export function useItemsViewModel(id?: string) {
  const [viewModel] = useState(() => new ItemsViewModel(id));

  const estado = useSyncExternalStore(
    viewModel.subscribe,
    viewModel.getSnapshot,
  );

  return {
    ...estado,
    cambiarBusqueda: (texto: string) =>
      viewModel.cambiarBusqueda(texto),
    buscar: () => viewModel.buscar(),
    seleccionarItem: (id: number) =>
      viewModel.seleccionarItem(id),
    cerrarModal: () => viewModel.cerrarModal(),
    cambiarFiltro: (texto: string) =>
      viewModel.cambiarFiltro(texto),
  };
}