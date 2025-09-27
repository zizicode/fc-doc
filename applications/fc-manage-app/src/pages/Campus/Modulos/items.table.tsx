import type { Module } from "../../../types";
import type { Columns } from "../../../lib/Table";
import { useAuthStore } from "../../../store/useAuthStore";
import { Link } from "react-router-dom"


export const CampusColums: Columns<Module>[] = [
    {
        key: 'title',
        label: 'Titulo'
    },
    {
        key: 'status',
        label: 'Estado',
        render: (item) => {
            return item.status ? 'Activo' : 'Inactivo'
        }
    },
    {
        key: 'id',
        label: 'Videos',
        render: (item) => {
            let videos = useAuthStore.getState().data?.campus?.videos || []
            let videosByIdModule = videos.filter((u) => u.id_module === item.id);
            return videosByIdModule.length >= 1 ? <Link to={``}>{videos.length + 'Videos'}</Link> : 'Sin videos'
        }
    },
    {
        key: "created_at",
        label: "Se Creo",
        render: (user) =>
          new Date(user.created_at).toLocaleDateString("es-ES"),
      },
]