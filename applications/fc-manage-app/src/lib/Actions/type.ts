import type { ReactNode } from "react"
import { ActionType } from "./config"
import type { Plan } from "../../types/plans.type"
import type { User } from "../../types/users.type"
import type { Activities } from "../../types" // Separar activity a independiente

export type ItemHandle = Plan | User | Activities

export interface ButtonProps {
  key: string
  label?: string | ReactNode
  icon?: ReactNode
  handle: (item: ItemHandle) => void
  condition?: (item: any) => boolean
  confirm?: {label: string, message: string}
}

export interface Buttons {
  type: ActionType 
  button: string[]
  data: any
}
