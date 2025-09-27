import type React from "react"
import type { ReactNode } from "react"
import { ActionType } from "../Actions/config" 

export interface Columns<T> {
  key: keyof T
  label: string | ReactNode
  render?: (item: T) => React.ReactNode
  width?: string | number
}

export interface TableProps<T extends { created_at: string }> {
  type: ActionType
  data: T[]
  columns: Columns<T>[]
  initialSearch?: string | ""
  action?: string[]
  onEdit?: (item: T) => void
  editingItem?: T | null
  onCloseEdit?: () => void
  renderEditForm?: (item: T) => React.ReactNode
}

export type SortOrder = "asc" | "desc"
