import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useModalStore } from "../store/modal.store";

export function useOnPathChange() {
  const location = useLocation();
  const closeModal = useModalStore.getState().closeModal;
  const isOpen = useModalStore.getState().isOpen;

  useEffect(() => {
    if(isOpen) closeModal();    
  }, [location.pathname]);
}
