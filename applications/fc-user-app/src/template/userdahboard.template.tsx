import { GrGroup } from "react-icons/gr";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { TfiPackage } from "react-icons/tfi";

import { useUserStore } from "../store";
import { sumarColumna } from "../utils/sumarColumna";

export const UserDetails = () => {
  const commissions = useUserStore((state) => state.data.commssions);
  const plans = useUserStore((state) => state.data.plans);
//   const referrals = useUserStore((state) => state.data.user?.referrals?.length ?? 0);

  const totalCommissions = sumarColumna(commissions, 'amount') ?? 0;

  const items = [
    {
      label: "Referidos",
      valor: 0,
      icon: <GrGroup />,
    },
    {
      label: "Ganancias totales",
      valor: `$${totalCommissions.toFixed(2)} USDT`,
      icon: <RiMoneyDollarCircleLine />,
    },
    {
      label: "Plan adquirido",
      valor: plans?.length ?? 0,
      icon: <TfiPackage />,
    },
  ];

  return (
    <div className="user-details-container">
      {items.map((item, idx) => (
        <div className="item-detail" key={idx}>
          <h6>
            {item.label} {item.icon}
          </h6>
          <div className="value">{item.valor}</div>
        </div>
      ))}
    </div>
  );
};
