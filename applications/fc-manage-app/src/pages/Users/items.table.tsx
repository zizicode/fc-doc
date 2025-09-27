import type { Columns } from "../../lib/Table";
import type { User } from "../../types/users.type";

export const UsersColumns: Columns<User>[] =[
    {
        key: 'username',
        label: 'Usuario'
    },
    {
        key: 'email',
        label: 'Correo'
    },
    {
        key: "created_at",
        label: "Fecha de Creación",
        width: "180px",
        render: (user) =>
          new Date(user.created_at).toLocaleDateString("es-ES"),
    },
]