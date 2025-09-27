import type { ButtonProps } from "../../../lib/Actions";
import { LuView } from "react-icons/lu";

const CampusButtons: ButtonProps[] = [
    {
        key:'view',
        icon: <LuView/>,
        handle: (item) => console.log("Viendo", item)
    }
]


export default CampusButtons