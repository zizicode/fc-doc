import { createRoot } from 'react-dom/client';
import '@/styles/global.scss';
import '@/styles/main.scss';
import '@/styles/elements.scss';
import App from './App.tsx';
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')!).render(
    <>
        <Toaster />
        <App />
    </>
)
