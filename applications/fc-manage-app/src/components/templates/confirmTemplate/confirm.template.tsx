"use client"

import { useModalStore } from "../../../store/modal.store"
import { useCallback } from "react"

interface ConfirmTemplateProps {
  id: string
}

export function ConfirmTemplate({ id }: ConfirmTemplateProps) {
  const action = useModalStore((state) => state.action) || null;
  const closeModal = useModalStore((state) => state.closeModal);

  if(!id) return

  const handleConfirm = useCallback(() => {
    if (action) {
      action()
    }
    closeModal()
  }, [action, closeModal])

  return (
    <>
      <button onClick={handleConfirm}>Sí</button>
      <button onClick={closeModal}>No</button>
    </>
  )
}
