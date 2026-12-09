export interface Item {
  readonly id: number;
  readonly nombre: string;
  readonly precio: number;
}

// Diccionario: cada clave identifica un producto.
const items: Record<string, Item> = {
  '1': { id: 1, nombre: 'Teclado', precio: 35 },
  '2': { id: 2, nombre: 'Ratón', precio: 18 },
  '3': { id: 3, nombre: 'Monitor', precio: 190 },
  '4': { id: 4, nombre: 'Auriculares', precio: 45 },
};

export function obtenerItems(): Item[] {
  return Object.values(items);
}

export function obtenerItemPorId(id: string): Item | undefined {
  if (!Object.hasOwn(items, id)) {
    return undefined;
  }

  return items[id];
}

export function buscarItem(texto: string): Item | undefined {
  const termino = texto.trim().toLocaleLowerCase();

  if (!termino) {
    return undefined;
  }

  return obtenerItems().find(
    (item) =>
      String(item.id) === termino ||
      item.nombre.toLocaleLowerCase() === termino,
  );
}