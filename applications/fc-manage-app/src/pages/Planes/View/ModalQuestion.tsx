import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Plan } from '../../../types/plans.type';

interface QuestionProps {
    isOpen: boolean;
    item: Plan;
    button: [{ label: string; icon?: ReactNode; fx?: (items: Plan) => void }];
    cancel?: string;
    question?: string;
    onClose?: () => void; // ✅ Para notificar al padre cuando cierre
}

export const ModalQuestion = ({ isOpen, item, button, cancel, question, onClose }: QuestionProps) => {
    const [isVisible, setIsVisible] = useState<boolean>(false);

    // ✅ Controla animación al abrir y cerrar
    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            // Retrasa la eliminación visual para permitir animación
            const timeout = setTimeout(() => setIsVisible(false), 300);
            return () => clearTimeout(timeout);
        }
    }, [isOpen]);

    if (!isVisible) return null; // Evita render cuando está completamente cerrado

    return (
        <div className={`modal-overlay ${isOpen ? 'show' : 'hide'}`}>
            <h3>{question ? question : "¿Confirmar acción?"}</h3>
            <div className={`modal-question ${isOpen ? 'open' : 'close'}`}>
                {button.map((btn, index) => (
                    <button
                        key={index}
                        onClick={() => btn.fx && btn.fx(item)}
                        className="btn primary"
                    >
                        {btn.icon && <span className="icon">{btn.icon}</span>}
                        {btn.label}
                    </button>
                ))}
                <button onClick={onClose} className="btn secondary">
                    {cancel || 'Cancelar'}
                </button>
            </div>
        </div>
    );
};
