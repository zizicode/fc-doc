export function sumarColumna<T extends Record<string, unknown>>(arr: T[] | null, key: keyof T): number | null {
    if (!arr) return 0;

    return arr.reduce((total, item) => {
        const value = item[key];
        return total + (typeof value === 'number' ? value : 0);
    }, 0);
}