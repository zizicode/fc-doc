export function buscarEnObjeto<T>(
  arreglo: T[],
  condicion: (item: T) => boolean
): T | null {
  return arreglo.find(condicion) || null;
}


export function findInArray<T>(
  arreglo: T[],
  condicion: (item: T) => boolean
): T | null {
  return arreglo.find(condicion) || null;
}