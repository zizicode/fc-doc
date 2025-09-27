import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './toastStyles.scss'; // tus estilos personalizados

const ToastProvider = () => (
  <ToastContainer
    position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={true}
    closeOnClick
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="colored" // o "light" / "dark"
  />
);

export default ToastProvider;
