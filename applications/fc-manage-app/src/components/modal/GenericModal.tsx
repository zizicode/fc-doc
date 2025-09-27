"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useModalStore, ModalType } from "../../store/modal.store"
import { PlanTemplate } from "../templates/plan.template"
import { UserTemplate } from "../templates/userTemplate/user.template"
import { ConfirmTemplate } from "../templates/confirmTemplate/confirm.template"
import HeaderModal from "./header-modal"
import "./modal.scss"

const templates: Record<ModalType, React.ComponentType<{ id: string }>> = {
  [ModalType.confirm]: ConfirmTemplate,
  [ModalType.plan]: PlanTemplate,
  [ModalType.user]: UserTemplate,
  [ModalType.activity]: () => <div>Actividad no implementada</div>,
  [ModalType.commission]: () => <div>Comisión no implementada</div>,
}

const labelTemplate: Record<ModalType, string> = {
  [ModalType.confirm]: "Confirmar acción",
  [ModalType.plan]: "Detalles del Plan",
  [ModalType.user]: "Detalles del Usuario",
  [ModalType.activity]: "Detalles de la Actividad",
  [ModalType.commission]: "Detalles de la Comisión",
}

export function GenericModal() {
  const { isOpen, type, id, closeModal } = useModalStore()
  const [show, setShow] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  // Manejo de animaciones mejorado
  useEffect(() => {
    if (isOpen) {
      setShow(true)
      const timer = setTimeout(() => setIsAnimating(true), 10)
      return () => clearTimeout(timer)
    } else {
      setIsAnimating(false)
      const timer = setTimeout(() => setShow(false), 400)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!show || !type || !id) return null
  const Template = templates[type]

  return (
    <div
      className={`modal-backdrop ${isAnimating ? "backdrop-enter" : "backdrop-exit"}`}
      role="dialog"
      aria-modal="true"
      onClick={closeModal}
    >
      <div className={`modal ${isAnimating ? "modal-enter" : "modal-exit"}`} onClick={(e) => e.stopPropagation()}>
        <HeaderModal label={labelTemplate[type]} fn={closeModal} />
        <div className="body-modal">
          <Template id={id} />
        </div>
      </div>
    </div>
  )
}
