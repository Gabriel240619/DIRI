import { buscarItem, obtenerItemPorId, obtenerItems, } from '../models/itemsModel';

import type { Item } from '../models/itemsModel';

interface EstadoItems {
  readonly items: readonly Item[];
  readonly seleccionado: Item | null;
  readonly busqueda: string;
  readonly filtro: string;
  readonly modalAbierto: boolean;
}

export class ItemsViewModel {
  private readonly itemsDeLaPagina: Item[];
  private estado: EstadoItems;
  private subscribers = new Set<() => void>();

  constructor(id?: string) {
    const item = id === undefined ? undefined : obtenerItemPorId(id);

    this.itemsDeLaPagina =
      id === undefined ? obtenerItems() : item ? [item] : [];

    this.estado = {
      items: this.itemsDeLaPagina,
      seleccionado: null,
      busqueda: '',
      filtro: '',
      modalAbierto: false,
    };
  }

  public getSnapshot = (): EstadoItems => {
    return this.estado;
  };

  public subscribe = (callback: () => void): (() => void) => {
    this.subscribers.add(callback);

    return () => {
      this.subscribers.delete(callback);
    };
  };

  private actualizar(cambios: Partial<EstadoItems>): void {
    this.estado = {
      ...this.estado,
      ...cambios,
    };

    this.subscribers.forEach((callback) => callback());
  }

  public cambiarBusqueda(texto: string): void {
    this.actualizar({ busqueda: texto });
  }

  public buscar(): void {
    const encontrado = buscarItem(this.estado.busqueda);

    this.actualizar({
      seleccionado: encontrado ?? null,
      modalAbierto: encontrado === undefined,
    });
  }

  public seleccionarItem(id: number): void {
    const item = obtenerItemPorId(String(id));

    this.actualizar({
      seleccionado: item ?? null,
      modalAbierto: false,
    });
  }

  public cerrarModal(): void {
    this.actualizar({ modalAbierto: false });
  }

  public cambiarFiltro(texto: string): void {
    const termino = texto.trim().toLocaleLowerCase();

    const visibles = this.itemsDeLaPagina.filter(
      (item) =>
        String(item.id).includes(termino) ||
        item.nombre.toLocaleLowerCase().includes(termino),
    );

    this.actualizar({
      filtro: texto,
      items: visibles,
    });
  }
}