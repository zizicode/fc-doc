import { format, formatDistanceToNow, fromUnixTime, isToday, isYesterday, differenceInDays } from 'date-fns';
import { es, enUS } from 'date-fns/locale';

export type FormatOptions = {
    onlyDate?: boolean;           // Mostrar solo la fecha
    onlyTime?: boolean;           // Mostrar solo la hora
    dayOfWeek?: boolean;          // Mostrar nombre del día
    relative?: boolean;           // Mostrar "hace X" o "en X"
    showAMPM?: boolean;           // Mostrar AM/PM
    locale?: 'es' | 'en';         // Idioma
    customFormat?: string;        // Formato custom tipo date-fns
};


interface FormatDateOptions {
    date: Date | number | string;
}

export function formatTime(
    timestamp: number | string | Date,
    options: FormatOptions = {}
): string {
    const {
        onlyDate = false,
        onlyTime = false,
        dayOfWeek = false,
        relative = false,
        showAMPM = false,
        locale = 'es',
        customFormat,
    } = options;

    // Convertimos timestamp a Date
    let date: Date;
    if (typeof timestamp === 'number') {
        // Si es unix timestamp en segundos
        if (timestamp < 10000000000) date = fromUnixTime(timestamp);
        else date = new Date(timestamp);
    } else if (typeof timestamp === 'string') {
        date = new Date(timestamp);
    } else {
        date = timestamp;
    }

    const loc = locale === 'es' ? es : enUS;

    // Mostrar relativo
    if (relative) {
        return formatDistanceToNow(date, { addSuffix: true, locale: loc });
    }

    // Formato custom
    if (customFormat) return format(date, customFormat, { locale: loc });

    // Construcción de formato predeterminado
    let fmt = '';
    if (dayOfWeek) fmt += 'EEEE ';            // Nombre del día
    if (!onlyTime) fmt += 'dd-MM-yyyy ';       // Fecha
    if (!onlyDate) fmt += showAMPM ? 'hh:mm a' : 'HH:mm'; // Hora

    return format(date, fmt.trim(), { locale: loc });
}

export function formatDynamicDate({ date }: FormatDateOptions): string {
    const targetDate =
        typeof date === 'string' || typeof date === 'number'
            ? new Date(date)
            : date;

    if (isNaN(targetDate.getTime())) {
        return 'Fecha inválida';
    }

    const now = new Date();
    const diffDays = differenceInDays(now, targetDate);

    // Hoy
    if (isToday(targetDate)) {
        return `hoy a las ${format(targetDate, 'HH:mm', { locale: es })}`;
    }

    // Ayer
    if (isYesterday(targetDate)) {
        return `ayer a las ${format(targetDate, 'HH:mm', { locale: es })}`;
    }

    // Menos de 7 días → mostramos el nombre del día + fecha completa
    if (diffDays < 7) {
        return `${format(targetDate, "EEEE dd 'de' MMMM", { locale: es })} a las ${format(targetDate, 'HH:mm', { locale: es })}`;
    }

    // Menos de 30 días → formato corto
    if (diffDays < 30) {
        return `${format(targetDate, 'dd/MM/yyyy')} a las ${format(targetDate, 'HH:mm', { locale: es })}`;
    }

    // Más de 30 días → formato largo
    return `${format(targetDate, "EEEE dd 'de' MMMM", { locale: es })} a las ${format(targetDate, 'HH:mm', { locale: es })}`;
}



// Example use

// console.log(formatDynamicDate({ date: new Date() }));
// // hoy a las 14:23

// console.log(formatDynamicDate({ date: '2025-08-25T12:45:00' }));
// // ayer a las 12:45 (si corresponde)

// console.log(formatDynamicDate({ date: '2025-07-15T12:00:00' }));
// // martes 15 de julio a las 12:00


// const timestamp = '2025-08-26T14:30:00.000Z';

// console.log(formatTime(timestamp));
// // "26-08-2025 14:30" (default)

// console.log(formatTime(timestamp, { onlyTime: true }));
// // "14:30"

// console.log(formatTime(timestamp, { onlyDate: true, dayOfWeek: true }));
// // "martes 26-08-2025"

// console.log(formatTime(timestamp, { relative: true }));
// // "en 2 días" o "hace 3 horas" dependiendo de la fecha

// console.log(formatTime(timestamp, { showAMPM: true }));
// // "26-08-2025 02:30 PM"

// console.log(formatTime(timestamp, { customFormat: "dd/MM/yyyy 'a las' HH:mm" }));
// // "26/08/2025 a las 14:30"