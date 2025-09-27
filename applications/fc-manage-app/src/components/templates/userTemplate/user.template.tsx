import { useState } from 'react';
import { useAuthStore } from '../../../store/useAuthStore';
import { formatDynamicDate } from '../../../utils/formatTime';
import './userTemplate.scss';
import CardItemDetails from '../cardItemDetail';
// import { formatDate } from '../../../utils/formatDate';
import { sumarColumna } from '../../../utils/sumarColumna';
import { formatCurrency } from '../../../utils/formatearNumero';
// import ActionButtons from '../buttonsActions';

export function UserTemplate({ id }: { id: string }) {
  const [more, setMore] = useState<boolean>(false);
  const user = useAuthStore((state) =>
    state.data?.users?.find((p) => p.id === id)
  );
  // const yo = useAuthStore((state) => state?.user);
  const users = useAuthStore((state) => state.data?.users);
  const plans = useAuthStore((state) => state.data?.plans);
  const commissions = useAuthStore((state) => state.data?.comissions);
  const payments = useAuthStore((state) => state.data?.payments_request);

  if (!user) return <p>Cargando...</p>;

  // Primera letra del nombre del usuario
  const capitalized = user.fullname.charAt(0).toUpperCase();

  // Plan Activo
  let p_active = plans?.find((p) => p.user_id === id && p.is_active === true) ?? null
  // Usuario que le refirio
  let referral_by = users?.find((u) => u.id === user.referred_by) || null;
  // total de referidos del usuario
  let total_referral = users?.filter((u) => u.referred_by === user.id);
  // Comisiones del usuario
  let userCommissions = commissions ? commissions.filter((c) => c.from_user_id === user.id) : [];
  let userCommissionsSumados = formatCurrency(sumarColumna(commissions || [], 'amount'));

  // Pagos solicitados
  let request_pay = payments?.filter((p) => p.status === 'pending') || [];
  let count_request_pay = formatCurrency(sumarColumna(request_pay, 'amount'));
  // Pagos completados
  let completed_pay = payments?.filter((p) => p.status === 'completed') || [];
  let count_completed_pay = formatCurrency(sumarColumna(completed_pay, 'amount'));

  return (
    <div className='userTemplate'>
      <div className="profile">
      {/* Informacion del usuario */}
      <div className="detalles">
          <p>
            <span>Nombre:</span>
            <span>{user.fullname}</span>
          </p>
          <p>
            <span>Username:</span>
            <span>{user.username}</span>
          </p>
          <p>
            <span>Email:</span>
            <span>{user.email}</span>
          </p>
          <p>
            <span>Estado:</span>
            <span className={`status ${user.account_status}`}>{user.account_status}</span>
          </p>
          <p>
            <span>Creado:</span>
            <span>{formatDynamicDate({ date: user.created_at })}</span>
          </p>
        </div>
        {/* Imagen o letra del usuario */}
        <div className="profile-avatar">
          {user.avatar ? (
            <img src={user.avatar} alt="Avatar" />
          ) : <span>{capitalized}</span>}
        </div>
      </div>

      <span className='more' onClick={() => setMore(!more)}>{more === true ? 'Ver menos' : 'Ver mas'}</span>

      {
        more === true && (
          <div className="cards_details">
            <CardItemDetails label={'Tipo de usuario'} value={user.rol} />
            {
              user.rol === 'User' && (
                <>
                <CardItemDetails label={'Id'} value={`******`} />
                  <CardItemDetails label={'Referido por'} value={referral_by ? referral_by.username : 'Directo'} />
                  <CardItemDetails label={'Referidos'} value={total_referral?.length} />
                  {
                    user.wallet_address && <CardItemDetails label={'Billetera'} value={user.wallet_address} />
                  }
                  <CardItemDetails label={'Plan activo'} value={p_active ? 'Si' : 'No'} />
                  {
                    p_active && <CardItemDetails label={'Plan actual'} value={p_active.name} />
                  }
                  {
                    userCommissions && <CardItemDetails label={'Comisiones'} value={`${userCommissions.length} / ${userCommissionsSumados}`} />
                  }
                  <CardItemDetails label={'Pagos solicitados'} value={`${request_pay.length} / ${count_completed_pay}`} />
                  <CardItemDetails label={'Pagos Completados'} value={`${completed_pay.length} / ${count_request_pay}`} />
                </>
              )
            }


          </div>
        )
      }
      <div className="user-actions">
        {/* <ActionButtons typeButtons='user' actions={[`${user.rol !== 'Admin' && 'bloquear'}`, `${yo?.id !== id ? 'eliminar' : null}`]} item={user}/> */}
      </div>
    </div>
  )
}