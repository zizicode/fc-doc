import type { ButtonProps } from "../../../lib/Actions";
import { LuView } from "react-icons/lu";

export const VideoButtons: ButtonProps[] = [
    {
        key: 'view',
        icon: <LuView/>,
        handle: (item) => console.log("Viendo", item)
    }
]