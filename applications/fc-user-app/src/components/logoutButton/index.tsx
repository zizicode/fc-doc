import { useState } from 'react';
import { Modal } from '../modal';
import { useUserStore } from '../../store';
import { RiLogoutCircleLine } from "react-icons/ri";
import './logout.scss';

export const ConfirmLogoutButton = () => {
    const [isOpen, setIsOpen] = useState(false);
    const clearData = useUserStore((state) => state.clearData);

    const handleLogout = () => {
        setIsOpen(false);
        clearData();
    };

    return (
        <>
            <button onClick={() => setIsOpen(true)} className='close-session'><RiLogoutCircleLine /></button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onConfirm={handleLogout}
                title="Cerrar Sesion"
            >
                <p>¿Estás seguro de cerrar sesión?</p>
            </Modal>
        </>
    );
};
