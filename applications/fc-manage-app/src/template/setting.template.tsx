import React from 'react';
import { useAuthStore } from "../store/useAuthStore";
import { sumarColumna } from "../utils/sumarColumna";
import { formatearNumero } from '../utils/formatearNumero';

// icons
import { FaRegUser } from "react-icons/fa";
import { RiAdminLine } from "react-icons/ri";
import { GoRocket } from "react-icons/go";
// import { PiBank } from "react-icons/pi";
import { GrMoney } from "react-icons/gr";
import { LiaClockSolid } from "react-icons/lia";
import { PiNotchesThin } from "react-icons/pi";

const TemplateSetting: React.FC = () => {
  const user = useAuthStore((state) => state.data?.users) || [];
  const commissions = useAuthStore((state) => state.data?.comissions) ?? [];
  const payment_request = useAuthStore((state) => state.data?.payments_request) ?? [];
  const plans = useAuthStore((state) => state.data?.plans) ?? [];

  // 🔢 Cálculos individuales
  const tplans = plans.filter(item => typeof item.user_id === 'string');
  const totalPlanes = sumarColumna(tplans, 'price') || 0;

  const tpagos = payment_request.filter(item => item.status === 'completed');
  const totalPagado = sumarColumna(tpagos, 'amount') || 0;

  const tpendingpagos = payment_request.filter(item => item.status === 'pending');
  const mpendingpagos = formatearNumero(sumarColumna(tpendingpagos, 'amount') || 0);

  const totalComisiones = sumarColumna(commissions, 'amount') || 0;
  const mcommissions = formatearNumero(totalComisiones);

  // 💸 Lógica de ganancias reales del sistema
  const gananciaPorRetiros = totalPagado * 0.06; // 6% sobre retiros completados
  const gananciaSistema = (totalPlanes - totalComisiones) + gananciaPorRetiros;
  const mganancias = formatearNumero(gananciaSistema);

  // Total de tipos de usuario por rol
  let ug = user.filter((u) => u.rol === 'User').length;
  let ua = user.filter((u) => u.rol === 'Admin').length;

  // Planes y sus estados
  let a = tplans.filter((p) => p.description === 'process').length
  let s = tplans.filter((p) => p.description === 'request').length
  // let c = tplans.filter((p) => p.description === 'cancel').length
  // let f = tplans.filter((p) => p.description === 'finalized').length

  const setting = [
    {
      label: 'Usuarios',
      content: `${ug}`,
      icon: <FaRegUser />,
    },
    {
      label: 'Admins',
      content: `${ua}`,
      icon: <RiAdminLine />,
    },
    {
      label: 'Planes solicitados',
      content: `${s}`,
      icon: <GoRocket />,
    },
    {
      label: 'Planes activos',
      content: `${a}`,
      icon: <GoRocket />,
    },
    {
      label: 'Pagos pendientes',
      content: `${tpendingpagos.length} / $${mpendingpagos}`,
      icon: <LiaClockSolid />,
    },
    {
      label: 'Pagos completados',
      content: `${tpendingpagos.length} / $${mpendingpagos}`,
      icon: <LiaClockSolid />,
    },
    {
      label: 'Comisiones',
      content: `${commissions.length} / $${mcommissions}`,
      icon: <GrMoney />,
    },
    {
      label: 'Ganancias',
      content: `$${mganancias}`,
      icon: <GrMoney />,
    }
  ];

  return (
    <ul className='slider-list'>
      {setting.map((item, idx) => (
        <li className='slider-item' key={idx}>
          <div className="icon_">
            {item.icon ?? <PiNotchesThin />}
          </div>
          <div>
            <h6>{item.label}</h6>
            <p>{item.content}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TemplateSetting;
