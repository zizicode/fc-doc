// Sidebar.tsx
import { Link, useLocation } from "react-router-dom";
import { AppRoutes } from "../../configs/routes.config";
import { routeMeta } from "../../routes/routes.meta";

const navRoutes: AppRoutes[] = [
  AppRoutes.HOME,
  AppRoutes.USERS,
  AppRoutes.PLANS,
  AppRoutes.PAYMENTS,
  AppRoutes.COMMISSIONS,
  AppRoutes.CAMPUS,
  AppRoutes.SIGNS,
  AppRoutes.TRADING,
  AppRoutes.LIBRARY,
  AppRoutes.NEWS,
];

export function Sidebar() {
  const location = useLocation();
  const currentSegment = location.pathname.split("/")[1] || "";

  return (
    <nav className="nav">
      {navRoutes.map((path) => {
        const { label, icon: Icon } = routeMeta[path];
        const segment = path.split("/")[1] || "";
        const isActive = currentSegment === segment;

        return (
          <Link
            key={path}
            to={path}
            className={`link ${isActive ? "active" : ""}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
