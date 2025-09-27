import { showToast } from "../components/toast/toast";
import { apiFetch } from "./api";
import type { LoginPayload, RegisterPayload, RequestApi } from '../types'

export const LoginServices = async (payload: LoginPayload) => {
    const response:RequestApi = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
    });


    if (!response.success) {
        showToast({ type: 'error', message: response.message || '' });
        return response.message;
    }

    showToast({ type: 'success', message: response.message || '' })
    return response;
};

export const RegisterServices = async (payload: RegisterPayload) => {
    console.log(payload)
    const response:RequestApi = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
    });


    if (!response.success) {
        showToast({ type: 'error', message: response.message || '' });
        return response.message;
    }

    showToast({ type: 'success', message: response.message || '' })
    return response;
};