export enum ActivityType {
  // Plan actions
  NEW_PLAN_REQUEST = 0,      // Nuevo plan solicitado
  PLAN_ACTIVATED = 1,        // Plan activado
  PLAN_COMPLETED = 2,        // Plan finalizado
  PLAN_CANCELLED = 3,        // Plan cancelado

  // User actions
  NEW_USER = 4,              // Nuevo usuario
  NEW_REFERRAL = 5,          // Nuevo referido
  USER_DELETED = 6,          // Usuario eliminado
  USER_RESTRICTED = 7,       // Usuario restringido
  PASSWORD_CHANGED = 8,      // Cambio de contraseña

  // Payments
  PAYMENT_REQUEST = 9,       // Solicitud de pago
  PAYMENT_COMPLETED = 10,    // Pago realizado
  NEW_COMMISSION = 11,       // Nueva comisión generada

  // Security & Account
  EMAIL_UPDATED = 12,        // Cambio de correo
  LOGIN_SUCCESS = 13,        // Inicio de sesión exitoso
  LOGIN_FAILED = 14,         // Intento fallido de inicio de sesión
  ACCOUNT_VERIFIED = 15,     // Cuenta verificada
  ACCOUNT_SUSPENDED = 16,    // Cuenta suspendida

  // Extra
  PROFILE_UPDATED = 17,      // Perfil actualizado
  SUPPORT_REQUEST = 18       // Solicitud de soporte
}

export const ACTIVITY_DATA: Record<ActivityType, { key: string; description: string }> = {
  [ActivityType.NEW_PLAN_REQUEST]: {
    key: 'new_plan_request',
    description: 'Nuevo plan solicitado'
  },
  [ActivityType.PLAN_ACTIVATED]: {
    key: 'plan_activated',
    description: 'Plan activado'
  },
  [ActivityType.PLAN_COMPLETED]: {
    key: 'plan_completed',
    description: 'Plan finalizado'
  },
  [ActivityType.PLAN_CANCELLED]: {
    key: 'plan_cancelled',
    description: 'Plan cancelado'
  },
  [ActivityType.NEW_USER]: {
    key: 'new_user',
    description: 'Nuevo usuario registrado'
  },
  [ActivityType.NEW_REFERRAL]: {
    key: 'new_referral',
    description: 'Nuevo referido'
  },
  [ActivityType.USER_DELETED]: {
    key: 'user_deleted',
    description: 'Usuario eliminado'
  },
  [ActivityType.USER_RESTRICTED]: {
    key: 'user_restricted',
    description: 'Usuario restringido'
  },
  [ActivityType.PASSWORD_CHANGED]: {
    key: 'password_changed',
    description: 'Cambio de contraseña'
  },
  [ActivityType.PAYMENT_REQUEST]: {
    key: 'payment_request',
    description: 'Solicitud de pago'
  },
  [ActivityType.PAYMENT_COMPLETED]: {
    key: 'payment_completed',
    description: 'Pago realizado'
  },
  [ActivityType.NEW_COMMISSION]: {
    key: 'new_commission',
    description: 'Nueva comisión generada'
  },
  [ActivityType.EMAIL_UPDATED]: {
    key: 'email_updated',
    description: 'Cambio de correo electrónico'
  },
  [ActivityType.LOGIN_SUCCESS]: {
    key: 'login_success',
    description: 'Inicio de sesión exitoso'
  },
  [ActivityType.LOGIN_FAILED]: {
    key: 'login_failed',
    description: 'Intento fallido de inicio de sesión'
  },
  [ActivityType.ACCOUNT_VERIFIED]: {
    key: 'account_verified',
    description: 'Cuenta verificada'
  },
  [ActivityType.ACCOUNT_SUSPENDED]: {
    key: 'account_suspended',
    description: 'Cuenta suspendida'
  },
  [ActivityType.PROFILE_UPDATED]: {
    key: 'profile_updated',
    description: 'Perfil actualizado'
  },
  [ActivityType.SUPPORT_REQUEST]: {
    key: 'support_request',
    description: 'Solicitud de soporte'
  }
};

export enum PlanNameEnum {
  CENTURION = 'Centurion',
  GLADIADOR = 'Gladiador',
  TITANIO = 'Titanio',
  LEYENDA = 'Leyenda',
}

export enum PlanEnumType {
  CANCEL = 'Cancel',
  REQUEST = 'Request',
  PROGRESS = 'Progress',
  FINALIZED = 'Finalized'
}

export const PLAN_TYPE_DESCRIPTION: Record<PlanEnumType, {label: string; description: string; status: string}> = {
  [PlanEnumType.CANCEL]: {
    label: 'Cancel',
    description: 'Plan cancelado',
    status: 'Cancelado'
  },
  [PlanEnumType.REQUEST]: {
    label: 'Request',
    description: 'Plan solicitado',
    status: 'Solicitud'
  },
  [PlanEnumType.PROGRESS]: {
    label: 'Progress',
    description: 'Plan en progreso',
    status: 'En progreso'
  },
  [PlanEnumType.FINALIZED]: {
    label: 'Finalized',
    description: 'Plan finalizado',
    status: 'Finalizado'
  }
};
