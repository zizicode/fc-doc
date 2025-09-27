import { toast, type ToastOptions } from 'react-toastify';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ShowToastProps {
  type?: ToastType;
  message: string;
  options?: ToastOptions;
}


export interface ToastPromiseConfig {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  promise: Promise<any>;
  messages: {
    pending: string;
    success: string;
    error: string;
  };
  options?: ToastOptions;
}

export const showToastPromise = ({ promise, messages, options }: ToastPromiseConfig) => {
  return toast.promise(promise, {
    pending: messages.pending,
    success: messages.success,
    error: messages.error,
    ...options,
  });
};

// como usar la promesa
//
// const fakeRequest = new Promise((resolve) =>
//     setTimeout(() => resolve('ok'), 2000)
//   );

//   await showToastPromise({
//     promise: fakeRequest,
//     messages: {
//       pending: 'Enviando datos...',
//       success: 'Formulario enviado ✅',
//       error: 'Hubo un error al enviar ❌',
//     },
//     options: {
//       position: 'top-right',
//     },
//   });


export const showToast = ({ type = 'info', message, options }: ShowToastProps) => {
  const baseOptions: ToastOptions = {
    position: 'top-right',
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    ...options,
  };

  switch (type) {
    case 'success':
      toast.success(message, baseOptions);
      break;
    case 'error':
      toast.error(message, baseOptions);
      break;
    case 'warning':
      toast.warning(message, baseOptions);
      break;
    case 'info':
    default:
      toast.info(message, baseOptions);
      break;
  }
};


// showToast({type:'success', message:'Formulario valido'})
