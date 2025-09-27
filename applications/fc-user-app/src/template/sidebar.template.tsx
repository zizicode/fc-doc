import type { ReactNode } from "react";

import { RxDashboard } from "react-icons/rx";
import { TbBuildingBank } from "react-icons/tb";
import { IoPricetagsOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa";
import { PiBooksLight } from "react-icons/pi";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoPulseSharp } from "react-icons/io5";
import { TbCopyCheck } from "react-icons/tb";
import { FaUsers } from "react-icons/fa";

interface SidebarItem {
    label: string;
    href: string;
    icon: ReactNode;
    private?: boolean;
  }
  
interface SidebarCategory {
    category: string;
    items: SidebarItem[];
  }
  
type SidebarMenu = SidebarCategory[];

export const nav: SidebarMenu  = [
    {
        "category": "General",
        "items": [
            {
                "label": "Dashboard",
                "href": "/",
                "icon": <RxDashboard />
            },
            {
                "label": "Wallet",
                "href": "/wallet",
                "icon": <TbBuildingBank />
            },
            {
                "label": "Planes",
                "href": "/planes",
                "icon": <IoPricetagsOutline />
            }
        ]
    },
    {
        "category": "Formación",
        "items": [
            {
                "label": "Campus Virtual",
                "href": "/campus",
                "icon": <FaGraduationCap />,
                "private": true,
            },
            {
                "label": "Biblioteca",
                "href": "/biblioteca",
                "icon": <PiBooksLight />,
                "private": true,
            },
            {
                "label": "Noticias",
                "href": "/noticias",
                "icon": <FaRegNewspaper />,
                "private": true,
            }
        ]
    },
    {
        "category": "Servicios",
        "items": [
            {
                "label": "Señales",
                "href": "/senales",
                "icon": <IoPulseSharp />,
                "private": true,
            },
            {
                "label": "Copy Trading",
                "href": "/copy-trading",
                "icon": <TbCopyCheck />,
                "private": true,
            }
        ]
    },
    {
        "category": "Afiliación",
        "items": [
            {
                "label": "Afiliados",
                "href": "/afiliados",
                "icon": <FaUsers />
            }
        ]
    }
]