import type { ButtonProps } from "../../lib/Actions";
import { FiEdit } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import { MdLockOutline } from "react-icons/md";
import { MdPlayArrow } from "react-icons/md";
import { LuView } from "react-icons/lu";
import type { Plan } from "../../types/plans.type";


const PlanButtons: ButtonProps[] =  [
    {
        key: 'view',
        icon: <LuView/>,
        handle: (item) => console.log("Viendo", item)
    },
    {
        key: 'edit',
        icon: <FiEdit/>,
        handle: (item) => console.log("Editando", item),
        confirm: {label: 'Editar', message: 'Seguro que deseas eliminar este plan?'},
        condition: (item: Plan) => item?.is_active === true
    },
    {
        key: 'deactivate',
        icon: <MdLockOutline/>,
        handle: (item) => console.log("Desactivando", item),
        condition: (item: Plan) => item.is_active === true
    },
    {
        key: 'activate',
        icon: <MdPlayArrow/>,
        handle: (item) => console.log("Activando", item),
        condition: (item: Plan) => item.is_active === false
    },
    {
        key: 'delete',
        icon: <AiOutlineDelete/>,
        handle: (item) => console.log("Eliminando", item),
    },
]

export default PlanButtons