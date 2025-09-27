// routes.config.ts
export enum AppRoutes {
    HOME = "/",
    LOGIN = "/authenticate",
  
    // Users
    USERS = "/users",
    USER_DETAIL = "/users/:id",
  
    // Plans
    PLANS = "/plans",
    PLAN_DETAIL = "/plans/:id",
  
    // Activities
    ACTIVITIES = "/activities",
    ACTIVITY_DETAIL = "/activities/:id",
  
    // Commissions
    COMMISSIONS = "/commissions",
    COMMISSION_DETAIL = "/commissions/:id",
  
    // Payments
    PAYMENTS = "/payments",
    PAYMENT_DETAIL = "/payments/:id",
  
    // Campus
    CAMPUS = "/campus",
    CAMPUS_DETAIL = "/campus/:id",
  
    // Trading
    TRADING = "/trading",
    TRADING_DETAIL = "/trading/:id",
  
    // Library
    LIBRARY = "/library",
    LIBRARY_DETAIL = "/library/:id",
  
    // Signs
    SIGNS = "/signs",
    SIGNS_DETAIL = "/signs/:id",
  
    // News
    NEWS = "/news",
    NEWS_DETAIL = "/news/:id",
  }
  
  // 🔥 Helpers para generar paths dinámicos
  export const routePaths = {
    // Public
    home: () => AppRoutes.HOME,
    login: () => AppRoutes.LOGIN,
  
    // Users
    users: () => AppRoutes.USERS,
    userDetail: (id: string) => AppRoutes.USER_DETAIL.replace(":id", id),
  
    // Plans
    plans: () => AppRoutes.PLANS,
    planDetail: (id: string) => AppRoutes.PLAN_DETAIL.replace(":id", id),
  
    // Activities
    activities: () => AppRoutes.ACTIVITIES,
    activityDetail: (id: string) => AppRoutes.ACTIVITY_DETAIL.replace(":id", id),
  
    // Commissions
    commissions: () => AppRoutes.COMMISSIONS,
    commissionDetail: (id: string) =>
      AppRoutes.COMMISSION_DETAIL.replace(":id", id),
  
    // Payments
    payments: () => AppRoutes.PAYMENTS,
    paymentDetail: (id: string) => AppRoutes.PAYMENT_DETAIL.replace(":id", id),
  
    // Campus
    campus: () => AppRoutes.CAMPUS,
    campusDetail: (id: string) => AppRoutes.CAMPUS_DETAIL.replace(":id", id),
  
    // Trading
    trading: () => AppRoutes.TRADING,
    tradingDetail: (id: string) => AppRoutes.TRADING_DETAIL.replace(":id", id),
  
    // Library
    library: () => AppRoutes.LIBRARY,
    libraryDetail: (id: string) => AppRoutes.LIBRARY_DETAIL.replace(":id", id),
  
    // Signs
    signs: () => AppRoutes.SIGNS,
    signsDetail: (id: string) => AppRoutes.SIGNS_DETAIL.replace(":id", id),
  
    // News
    news: () => AppRoutes.NEWS,
    newsDetail: (id: string) => AppRoutes.NEWS_DETAIL.replace(":id", id),
  };
  