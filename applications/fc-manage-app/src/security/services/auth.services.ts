import { apiFetch } from "./fetch";
import type { User } from '../../types/users.type';
import { useAuthStore } from "../../store/useAuthStore";

export interface RequestApi<T = any> {
  success: boolean;
  data: T | null;
  message: string | null;
}

export type loginProps = {
  nick: string;
  password: string;
}

export const LoginServices = async (props: loginProps) => {
  try {
    const { nick, password } = props;

    const loginPromise = apiFetch<{ user: User }>('/auth/admin', {
      method: 'POST',
      body: JSON.stringify({ nick, password }),
    });

    const response = await loginPromise;
    if(response.data?.id && response.success){
      const authUser = useAuthStore.getState().setUser;
      authUser(response.data);
    }
    return response;

  } catch (error: any) {
    console.error(error);
    return null;
  }
};
