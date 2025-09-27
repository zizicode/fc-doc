import type { Status } from "../types/plans.type";

export const PLAN_TYPE_STATUS: Record<Status, { label: string; description: string; status: string }> = {
  cancel: {
    label: 'Cancel',
    description: 'Plan cancelado',
    status: 'Cancelado',
  },
  request: {
    label: 'Request',
    description: 'Plan solicitado',
    status: 'Solicitud',
  },
  process: {
    label: 'Process',
    description: 'Plan en progreso',
    status: 'En progreso',
  },
  finalized: {
    label: 'Finalized',
    description: 'Plan finalizado',
    status: 'Finalizado',
  },
};
