import type { Plan } from "../../types/plans.type"
import type { Columns } from "../../lib/Table"
import { useAuthStore } from "../../store/useAuthStore"
import { Link } from "react-router-dom"

export const PlanColumns: Columns<Plan>[] = [
  {
    key: "name",
    label: "Tipo de plan",
    width: "100px",
  },
  {
    key: "description",
    label: "Estado",
    width: "100px",
  },
  {
    key: "id",
    label: "Propiedad de",
    render: (item) => {
      const user = useAuthStore.getState().data?.users?.find((u) => u.id === item.user_id) ?? null
      return user ? <Link to={''}>@{user?.username}</Link> : 'No encontrando'
    },
    width: "100px",
  },
  {
    key: "created_at",
    label: "Fecha de Creación",
    width: "180px",
    render: (user) =>
      new Date(user.created_at).toLocaleDateString("es-ES"),
  },
]
 