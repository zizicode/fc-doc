import { useAuthStore } from "../../store/useAuthStore";
import type { Plans } from "../../types";
import { apiFetch } from "./fetch";
import { getSocket } from "../../socket";

export interface RequestApi {
    success: boolean;
    data: { user: Plans } | null;
    message: string | null;
}

interface ActiveNewPlanRequestProps {
    id: string | null,
    plan_end_time: string | null
}

export const ActiveNewPlan = async (payload: ActiveNewPlanRequestProps): Promise<RequestApi> => {
    try {
        const token = useAuthStore.getState().user?.token?.access_token ?? null;
        const response: RequestApi = await apiFetch('/plans/active', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        });

        return {
            success: response.success ?? false,
            data: response.data ?? null,
            message: response.message ?? 'Ocurrió un error',
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            data: null,
            message: 'Error desconocido al intentar iniciar sesión',
        };
    }
}

export const statusPlan = async (payload: { is_active: boolean, id: string }) => {
    try {
        let iam = useAuthStore.getState().user;
        const token = useAuthStore.getState().user?.token?.access_token ?? null;
        const plan = useAuthStore.getState().data?.plans || [];
        const thePlan = plan.filter((p) => p.id === payload.id) ?? [];

        const statusPlan = apiFetch<{ plan: Plans }>(`/plans/active/${payload.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ is_active: thePlan[0].is_active ? false : true }),
        });

        const response = await statusPlan;
        if (iam?.id && response) {
            getSocket().emit("get:data", iam.id);
        }
    } catch (error: any) {
        console.warn("hubo un error al intentar activar el plan...")
    }
}

