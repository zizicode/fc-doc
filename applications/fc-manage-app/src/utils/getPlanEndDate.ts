/**
 * Retorna la fecha de finalización del plan como string en formato PostgreSQL.
 * Ejemplo: 2025-08-11 19:37:02.502008+00
 * @param planName Nombre del plan
 * @param customDays Opcional: cantidad de días personalizada
 * @returns string - fecha en formato YYYY-MM-DD HH:mm:ss.SSSSSS+00
 */
export function getPlanEndDate(planName: string, customDays?: number): string {
    const now = new Date();
    let daysToAdd = 0;

    switch (planName.toLowerCase()) {
        case 'centurion':
            daysToAdd = 30;
            break;
        case 'gladiador':
            daysToAdd = 60;
            break;
        case 'titanio':
            daysToAdd = 90;
            break;
        case 'leyenda':
            daysToAdd = 120;
            break;
        default:
            daysToAdd = customDays ?? 0;
    }

    const endDate = new Date(now);
    endDate.setDate(now.getDate() + daysToAdd);

    // Formateamos a YYYY-MM-DD HH:mm:ss.SSSSSS+00
    const yyyy = endDate.getUTCFullYear();
    const mm = String(endDate.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(endDate.getUTCDate()).padStart(2, '0');
    const hh = String(endDate.getUTCHours()).padStart(2, '0');
    const mi = String(endDate.getUTCMinutes()).padStart(2, '0');
    const ss = String(endDate.getUTCSeconds()).padStart(2, '0');
    const ms = String(endDate.getUTCMilliseconds()).padStart(3, '0') + '000'; // microsegundos

    return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}.${ms}+00`;
}
