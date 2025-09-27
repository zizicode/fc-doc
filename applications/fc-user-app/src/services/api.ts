export const API_BASE =
  import.meta.env.MODE === "production"
    ? import.meta.env.VITE_API_URL
    : import.meta.env.VITE_API_DEV;


export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data: T | null; message: string }> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const json = await res.json();

    // Si es éxito, devolver normal
    if (res.ok) {
      return {
        success: true,
        data: json.data ?? json, // Si usas `.data`, lo extrae; si no, devuelve el json entero
        message: json.message || 'Operación exitosa',
      };
    }

    // Si NO es ok (400/401/404/500...), devolver como error manejable
    return {
      success: false,
      data: null,
      message: json.message || 'Ocurrió un error inesperado.',
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    // Error de red, parseo u otro
    return {
      success: false,
      data: null,
      message: error.message || 'Error de red o inesperado.',
    };
  }
}


// interface LoginResponse {
//   token: string;
//   user: {
//     id: number;
//     name: string;
//     email: string;
//   };
// }

// async function login(email: string, password: string) {
//   try {
//     const response = await apiFetch<LoginResponse>('/auth/login', {
//       method: 'POST',
//       body: JSON.stringify({ email, password }),
//     });

//     console.log('Login exitoso:', response);
//     // Guardar el token, redirigir, etc.
//   } catch (error) {
//     console.error('Error al iniciar sesión:', error);
//   }
// }