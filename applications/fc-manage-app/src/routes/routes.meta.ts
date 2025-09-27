// routes.meta.ts
import {
    Home,
    User,
    Users,
    FileText,
    Activity,
    Wallet,
    BookOpen,
    TrendingUp,
    Library,
    Bell,
    Newspaper,
  } from "lucide-react";
  
  import { AppRoutes } from "../configs/routes.config";
  
  export interface RouteMeta {
    label: string;
    icon: React.ElementType; // Componente de icono
  }
  
  // 🔥 Diccionario de rutas -> label + icon
  export const routeMeta: Record<AppRoutes, RouteMeta> = {
    [AppRoutes.HOME]: { label: "Inicio", icon: Home },
    [AppRoutes.LOGIN]: { label: "Acceso", icon: User },
  
    // Users
    [AppRoutes.USERS]: { label: "Usuarios", icon: Users },
    [AppRoutes.USER_DETAIL]: { label: "Detalle Usuario", icon: User },
  
    // Plans
    [AppRoutes.PLANS]: { label: "Planes", icon: FileText },
    [AppRoutes.PLAN_DETAIL]: { label: "Detalle Plan", icon: FileText },
  
    // Activities
    [AppRoutes.ACTIVITIES]: { label: "Actividades", icon: Activity },
    [AppRoutes.ACTIVITY_DETAIL]: { label: "Detalle Actividad", icon: Activity },
  
    // Commissions
    [AppRoutes.COMMISSIONS]: { label: "Comisiones", icon: Wallet },
    [AppRoutes.COMMISSION_DETAIL]: {
      label: "Detalle Comisión",
      icon: Wallet,
    },
  
    // Payments
    [AppRoutes.PAYMENTS]: { label: "Pagos", icon: Wallet },
    [AppRoutes.PAYMENT_DETAIL]: { label: "Detalle Pago", icon: Wallet },
  
    // Campus
    [AppRoutes.CAMPUS]: { label: "Campus", icon: BookOpen },
    [AppRoutes.CAMPUS_DETAIL]: { label: "Detalle Campus", icon: BookOpen },
  
    // Trading
    [AppRoutes.TRADING]: { label: "Trading", icon: TrendingUp },
    [AppRoutes.TRADING_DETAIL]: { label: "Detalle Trading", icon: TrendingUp },
  
    // Library
    [AppRoutes.LIBRARY]: { label: "Biblioteca", icon: Library },
    [AppRoutes.LIBRARY_DETAIL]: { label: "Detalle Biblioteca", icon: Library },
  
    // Signs
    [AppRoutes.SIGNS]: { label: "Señales", icon: Bell },
    [AppRoutes.SIGNS_DETAIL]: { label: "Detalle Señal", icon: Bell },
  
    // News
    [AppRoutes.NEWS]: { label: "Noticias", icon: Newspaper },
    [AppRoutes.NEWS_DETAIL]: { label: "Detalle Noticia", icon: Newspaper },
  };
  