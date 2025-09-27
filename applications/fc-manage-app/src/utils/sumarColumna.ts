export function sumarColumna(arr: object, key: string) {
    if (!Array.isArray(arr)) return null;
  
    return arr.reduce((total, item) => {
      const value = item[key];
      return typeof value === 'number' ? total + value : total;
    }, 0);
  }
  