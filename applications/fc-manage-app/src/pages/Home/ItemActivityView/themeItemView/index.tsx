import React from "react";
import { Link } from "react-router-dom";
import type { Activities, Plans } from "../../../../types";
import { formatCurrency } from "../../../../utils/formatearNumero";
import { findPlan } from "../../../../utils/finds";
import { formatDynamicDate as date } from "../../../../utils/formatTime";
import { useModalState } from "../../../../store/useModalState";
/**
 * COMPONENTES PARA ACTIVIDADES ESPECÍFICAS
 */

// ✅ Ejemplo para ActivityType.NEW_PLAN_REQUEST
export const NEW_PLAN_REQUEST: React.FC<{ data: Activities }> = ({ data }) => {
  const { user_username, related_id, created_at  } = data;
  const plan: Plans | null = related_id ? findPlan('id', related_id) : null;
  const close = useModalState((state) => state.setOpen);

  return plan ? (
    <div className="detail-activity">
      <h2>Solictud de plan</h2>

      <div className="details description">
        <h4>Descripcion</h4>
        <p>
        El usuario <strong><Link to={`#page-usuario-${plan.user_id}`}>@{user_username}</Link></strong> solicito un 
        <span> {plan?.name}</span> con un precio de {formatCurrency(plan.price, plan.currency)}
        </p>
      </div>

      <div className="details created_at">
        <h4>Fecha de solicitud</h4>
        <p>{date({date:created_at})}</p>
      </div>

      <div className="details options">
        <h4>Opciones</h4>
        <Link to={`/plans/?search=${plan.id}`}><button onClick={() => close(false)}>Gestionar plan</button></Link>
      </div>

    </div>
  ) : 'Plan no encontrado, actualiza la pagina';
};

/**
 * MÁS COMPONENTES AQUÍ...
 * Ejemplo:
 * export const PlanActivated: React.FC<{ data: Activities }> = ({ data }) => { ... }
 * export const PlanCompleted: React.FC<{ data: Activities }> = ({ data }) => { ... }
 */
