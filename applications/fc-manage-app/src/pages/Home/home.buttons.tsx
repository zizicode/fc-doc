import type { ButtonProps } from "../../lib/Actions";
import { LuView } from "react-icons/lu";

export const HomeButtons: ButtonProps[] = [
    {
        key: 'view',
        icon: <LuView/>,
        handle: (item) => console.log("Viendo", item)
    },
]

export default HomeButtons