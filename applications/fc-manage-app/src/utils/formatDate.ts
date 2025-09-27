export function formatDate(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
  
    const isToday =
      date.toDateString() === now.toDateString();
  
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    const isYesterday =
      date.toDateString() === yesterday.toDateString();
  
    const formatHour = (date: Date) => {
      const hours = date.getHours();
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const suffix = hours >= 12 ? 'PM' : 'AM';
      const formattedHour = (hours % 12) || 12;
      return `${formattedHour}:${minutes} ${suffix}`;
    };
  
    if (isToday) {
      return formatHour(date);
    }
  
    if (isYesterday) {
      return `Ayer ${formatHour(date)}`;
    }
  
    const day = date.getDate();
    const month = date.getMonth() + 1; // los meses van de 0 a 11
    const year = date.getFullYear().toString().slice(2); // solo los últimos dos dígitos
    return `${day}/${month}/${year}`;
  }
  