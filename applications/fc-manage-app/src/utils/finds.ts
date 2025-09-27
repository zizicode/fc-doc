import type { User, Plans } from '../types'; // ajusta la ruta según tu estructura

/**
 * Busca usuarios cuyo valor en una columna específica coincida con el valor dado.
 * @param column Nombre de la propiedad a comparar
 * @param value Valor a buscar
 * @returns Arreglo de usuarios que cumplen la condición
 */
export function findUsers<K extends keyof User>(
  column: K,
  value: User[K]
): User[] {
    try {
        const raw = localStorage.getItem('auth-store');
        if (!raw) return [];
    
        const parsed = JSON.parse(raw);
        const users: User[] | null = parsed?.state?.data?.users ?? null;
    
        if (!Array.isArray(users)) return [];
    
        return users.filter((user) => user[column] === value);
      } catch (error) {
        console.error('❌ Error leyendo usuarios desde localStorage:', error);
        return [];
      }
}

/**
 * Busca usuarios cuyo valor en una columna específica coincida con el valor dado.
 * @param column Nombre de la propiedad a comparar
 * @param value Valor a buscar
 * @returns Arreglo de usuarios que cumplen la condición
 */
export function findPlan<K extends keyof Plans>(
  column: K,
  value: Plans[K]
): Plans | null {
  try {
    const raw = localStorage.getItem('auth-store');
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    const planes: Plans[] = parsed?.state?.data?.plans ?? [];

    if (!Array.isArray(planes)) return null;

    // Usamos find para devolver un solo objeto
    const plan = planes.find((p) => p[column] === value);
    return plan ?? null;
  } catch (error) {
    console.error('❌ Error leyendo planes desde localStorage:', error);
    return null;
  }
}
