// src/hooks/useFormattedRouteTitle.ts
import { useLocation } from 'react-router-dom';

export enum RouteTitles {
  dashboard = 'Actividades',
  users = 'Gestión de Usuarios',
  plans = 'Planes y Suscripciones',
  payments = 'Gestión de Pagos',
  library = 'Gestión de Libros',
  signs = 'Gestión de Señales',
  news = 'Gestión de Noticias',
  trading = 'Copy Trading',
  commissions = 'Gestión de Comisiones',
  campus = 'Campus Virtual',
  reportes = 'Reportes',
  configuracion = 'Configuración',
  soporte = 'Centro de Soporte',
}

export const useFormattedRouteTitle = (): string => {
  const location = useLocation();
  const path = location.pathname;
  const segments = path.split('/').filter(Boolean);

  const routeKey = (segments[0] || 'Actividades') as keyof typeof RouteTitles;

  return RouteTitles[routeKey] || 'Actividades';
};
