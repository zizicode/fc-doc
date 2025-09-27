import React, { useEffect, useState } from "react";
import { useAuthStore } from "../../../store/useAuthStore";
import { findInArray } from "../../../utils/buscarEn";
import type { Activities } from "../../../types";
import { ActivityType } from "../../../enums";
import { NEW_PLAN_REQUEST } from "./themeItemView";
import './itemActivityView.scss';

type Props = {
    data: Activities;
}

const ItemActivityView: React.FC<Props> = ({ data }) => {
    const [activity, setActivity] = useState<Activities | null>(null);

    useEffect(() => {
        const activity = useAuthStore.getState().data?.activities || [];
        if (!activity || !data.id) return;

        const result = findInArray(activity, (a) => a?.id === data.id);
        if (!result) {
            console.warn(`Actividad no registrada`);
            return;
        }

        setActivity(result);
    }, [data.id]);

    if (!activity) {
        return <div>Cargando actividad...</div>;
    }

    // ✅ Usamos un switch dentro de un bloque antes del return
    let content;
    switch (activity.type) {
        case ActivityType.NEW_PLAN_REQUEST:
            content = <NEW_PLAN_REQUEST data={activity} />;
            break;
        default:
            content = <div>Actividad no encontrada</div>;
    }

    return <div>{content}</div>;
};

export default ItemActivityView;
