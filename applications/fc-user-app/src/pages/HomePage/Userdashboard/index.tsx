import React from 'react';
import './userdashboard.scss';
import { UserDetails } from '../../../template/userdahboard.template';

import { PiArrowCircleDownRightLight } from "react-icons/pi";
import { useUserStore } from '../../../store';
import { sumarColumna } from '../../../utils/sumarColumna';

const UserDashboard: React.FC = () => {
  const commssions = useUserStore((state) => state.data.commssions);
  const payments = useUserStore((state) => state.data.payments);

  const totalComisiones = sumarColumna(commssions, 'amount') ?? 0;
  const totalPagos = sumarColumna(payments, 'original_amount') ?? 0;
  const saldo = totalComisiones - totalPagos;

  return (
    <div className='userDashboard-details'>
      <div className="user-details-saldo">
        <h5><PiArrowCircleDownRightLight /> Detalles de la cuenta</h5>
        <h3>Saldo Disponible</h3>
        <p className="saldo-monto">${saldo.toFixed(2)} <span>USDT</span></p>
      </div>

      <div className="user-details">
        <UserDetails/>
      </div>
    </div>
  );
};

export default UserDashboard;
