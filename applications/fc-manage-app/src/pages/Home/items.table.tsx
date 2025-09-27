import type { Activities } from "../../types"
import type { Columns } from "../../lib/Table"

export const userColumns: Columns<Activities>[] = [
  {
    key: "user_username",
    label: "Usuario",
    width: "200px",
  },
  {
    key: "description",
    label: "Accion",
    width: "250px",
  },
  {
    key: "created_at",
    label: "Fecha de Creación",
    width: "180px",
    render: (user) =>
      new Date(user.created_at).toLocaleDateString("es-ES"),
  },
]
