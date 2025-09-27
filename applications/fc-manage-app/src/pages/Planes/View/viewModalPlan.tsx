import React, { useState } from 'react';
import './viewModalPlan.scss';
import type { Plan } from '../../../types/plans.type';
import { PLAN_TYPE_STATUS } from '../../../enums/plan.enum';
import { formatTime as date } from '../../../utils/formatTime';
import { formatCurrency } from '../../../utils/formatearNumero';
import { findInArray } from '../../../utils/buscarEn';
import { useAuthStore } from '../../../store/useAuthStore';
import { FaRegUser } from "react-icons/fa";
import { ModalQuestion } from './ModalQuestion';

// Actions Services
import {statusPlan} from '../../../security/services/plans.services';
// import { getPlanEndDate } from '../../../utils/getPlanEndDate';

interface ViewModalPlanProps {
    item: Plan | null;
}

interface ButtonConfig {
    label: string;
    icon?: React.ReactNode;
    fx?: (items: Plan) => void;
}

interface ModalQuestionProps {
    item: Plan;
    button: [ButtonConfig];
    cancel?: string;
}

const ViewModalPlan: React.FC<ViewModalPlanProps> = ({ item }) => {
    if (!item) return <>Plan no obtenido</>;
    const users = useAuthStore((state) => state.data?.users || []);
    const user_propietario = findInArray(users, (u) => u.id === item.user_id) ?? null;

    const [openModal, setOpenModal] = useState<ModalQuestionProps | null>(null);
    const [open, setOpen] = useState<boolean>(false);

    // ✅ Acciones disponibles centralizadas
    const actions: Record<string, (plan: Plan) => void> = {
        activate: (plan) => statusPlan({
            id: plan.id,
            is_active: true
        }),
        edit: (plan) => console.log('Editar', plan),
        cancel: (plan) => console.log('Cancelar', plan),
        delete: (plan) => console.log('Eliminar', plan),
    };

    // ✅ Configuración dinámica de botones según estado del plan
    const buttons: ButtonConfig[] = [
        { label: 'Activar', fx: actions.activate},
        ...(item.is_active
            ? [
                { label: 'Editar', fx: actions.edit },
                { label: 'Cancelar', fx: actions.cancel },
            ]
            : []),
        { label: 'Eliminar', fx: actions.delete },
    ];

    // ✅ Handler genérico para abrir modal con cualquier acción
    const handleOpenModal = (btn: ButtonConfig) => {
        // Primero cerramos modal para reiniciar la animación
        setOpen(false);
        setTimeout(() => {
            setOpenModal({
                item: item,
                button: [btn]
            });
            setOpen(true);
        }, 50); // pequeño delay para reiniciar estado
    };

    return (
        <div className='viewModalPlan'>
            {openModal && (
                <ModalQuestion
                    isOpen={open}
                    item={openModal.item}
                    button={openModal.button}
                    cancel={openModal.cancel}
                    onClose={() => setOpen(false)}
                />
            )}

            <h3>Configuración del plan</h3>

            <div className="details">
                <h5>Detalles del propietario</h5>
                <p>
                    <span>
                        <button>
                            <FaRegUser /> {user_propietario?.username ?? 'Null'}
                        </button>
                    </span>
                </p>
            </div>

            <div className="details">
                <h5>Detalles del plan</h5>
                <p><span>ID:</span><span>{item.id}</span></p>
                <p><span>NOMBRE:</span><span>{item.name}</span></p>
                <p><span>ESTADO:</span><span>{PLAN_TYPE_STATUS[item.description].status}</span></p>
                <p><span>ACTIVADO:</span><span>{item.is_active ? 'Sí' : 'No'}</span></p>
                <p><span>PRECIO:</span><span>{formatCurrency(item.price, item.currency)}</span></p>

                {item.plan_time_end && (
                    <p><span>TIEMPO RESTANTE:</span><span>{date(item.plan_time_end)}</span></p>
                )}

                <p><span>CREADO:</span><span>{date(item.created_at, { relative: true })}</span></p>

                {item.updated_at !== item.created_at && item.updated_at && (
                    <p><span>ACTUALIZADO:</span><span>{date(item.updated_at, { relative: true })}</span></p>
                )}
            </div>

            <div className="details">
                <h5>Opciones</h5>
                <div className="options">
                    {buttons.map((btn, index) => (
                        <button key={index} onClick={() => handleOpenModal(btn)}>
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ViewModalPlan;
