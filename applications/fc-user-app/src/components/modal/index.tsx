import { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import './_modal.scss';

interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  children: React.ReactNode;
  title?: string;
  confirmText?: string;
  cancelText?: string;
}

export const Modal = ({
  isOpen,
  onClose,
  onConfirm,
  children,
  title,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar'
}: CustomModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);

  // Manejar montaje/desmontaje con delay para animación
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setTimeout(() => setIsVisible(true), 10); // trigger CSS transition
    } else {
      setIsVisible(false);
      const timeout = setTimeout(() => setShouldRender(false), 300); // igual a duración en CSS
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  // Tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && e.target === modalRef.current) {
      onClose();
    }
  };

  if (!shouldRender) return null;

  return ReactDOM.createPortal(
    <div
      ref={modalRef}
      className={`dialog ${isVisible ? 'show' : 'hide'}`}
      role="dialog"
      aria-modal="true"
      onClick={handleBackdropClick}
    >
      <div className="modal">
        {title && (
          <header className="modal-header">
            <h2>{title}</h2>
          </header>
        )}
        <section className="modal-body">{children}</section>
        <footer className="modal-footer">
          <button type="button" onClick={onClose}>
            {cancelText}
          </button>
          {onConfirm && (
            <button type="button" onClick={onConfirm}>
              {confirmText}
            </button>
          )}
        </footer>
      </div>
    </div>,
    document.body
  );
};
