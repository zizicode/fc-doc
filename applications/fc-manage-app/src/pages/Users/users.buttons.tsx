import { LuView, AiOutlineDelete, FiEdit, type ButtonProps } from "../../lib/Actions";

const UsersButtons: ButtonProps[] =[
    {
        key: 'view',
        icon: <LuView/>,
        handle: (item) => console.log("Viendo", item)
    },
    {
        key: 'edit',
        icon: <FiEdit/>,
        handle: (item) => console.log("Editando", item)
    },
    {
        key: 'delete',
        icon: <AiOutlineDelete/>,
        handle: (item) => console.log("Eliminando", item)
    },
];

export default UsersButtons