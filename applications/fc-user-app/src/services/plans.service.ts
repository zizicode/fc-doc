// import { showToast } from "../components/toast/toast";
import { apiFetch } from "./api";
import { useUserStore } from "../store";
import type { RequestApi } from "../types";

export const RequestNewPlan = async (plan: { user_id: string; plan_id: number }) => {
    const token = useUserStore.getState().data.user?.token;
  
    const response: RequestApi = await apiFetch("/plans/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(plan),
    });
  
    return response;
  };
  