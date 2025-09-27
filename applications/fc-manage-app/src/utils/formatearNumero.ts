export function formatearNumero(num: number): string {
  if (num === null || num === undefined || isNaN(num)) return "0.00";

  const abs = Math.abs(num);

  if (abs >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(2) + 'B';
  } else if (abs >= 1_000_000) {
      return (num / 1_000_000).toFixed(2) + 'M';
  } else if (abs >= 1_000) {
      return (num / 1_000).toFixed(2) + 'K';
  } else {
      return num.toFixed(2); // ✅ Aquí forzamos el formato 0.00
  }
}
  
  export function formatCurrency(
    precio: number,
    moneda: string = 'USD',
    idioma: string = 'en-US'
  ): string {
    const opciones: Intl.NumberFormatOptions = {
      style: 'currency',
      currency: moneda,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    };
  
    const formateador = new Intl.NumberFormat(idioma, opciones);
    return formateador.format(precio);
  }
  