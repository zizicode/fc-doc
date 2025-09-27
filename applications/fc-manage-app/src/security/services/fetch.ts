export const API_BASE = import.meta.env.VITE_API_URL_DEV || import.meta.env.VITE_API_URL;
import showToast from '../../utils/toast';

export interface RequestApi<T = any> {
  success: boolean;
  data: T | null;
  message: string;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<RequestApi> {
  const fetchPromise: Promise<RequestApi> = fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
    .then(async (res) => {
      const json = await res.json();

      if (res.ok) {
        return {
          success: true,
          data: json.data as T, // Aquí TypeScript sabe que data es del tipo T
          message: json.message || 'Operación exitosa',
        };
      } else {
        return {
          success: false,
          data: null,
          message: json.message || 'Ocurrió un error inesperado.',
        };
      }
    })
    .catch((error) => ({
      success: false,
      data: null,
      message: error?.message || 'Error de red o inesperado.',
    }));

  showToast.promise(fetchPromise, {
    loading: 'Cargando...',
    success: (data: RequestApi<T>) => {
      if (!data.success) throw new Error(data.message);
      return data.message!;
    },
    error: (err: any) => err?.message || 'Algo salió mal.',
  });

  return fetchPromise;
}
