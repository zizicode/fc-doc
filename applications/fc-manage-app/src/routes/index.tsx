import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectRoute from "../security/auth/ProtectRoute";
import PublicOnlyRoute from "../security/auth/PublicOnlyRoute";

import HomePage from "../pages/Home";
import Users from "../pages/Users";
import Authenticate from "../pages/Authenticate";
import NotFound from "../pages/NotFound";
import DashboardLayout from "../components/Layout";
import Planes from "../pages/Planes";

// 
import Commissions from "../pages/Commissions";
import Payments from "../pages/Payments";
import Campus from "../pages/Campus";
import Library from "../pages/Library";
import News from "../pages/News";
import Trading from "../pages/Trading";
import Signs from "../pages/Signs";



import { AppRoutes } from "../configs/routes.config";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route element={<PublicOnlyRoute />}>
          <Route path={AppRoutes.LOGIN} element={<Authenticate />} />
        </Route>

        {/* Rutas protegidas */}
        <Route element={<ProtectRoute />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<HomePage />} /> {/* "/" */}
            <Route path={AppRoutes.USERS} element={<Users />} />
            <Route path={AppRoutes.PLANS} element={<Planes />} />
            <Route path={AppRoutes.PAYMENTS} element={<Payments />} />
            <Route path={AppRoutes.COMMISSIONS} element={<Commissions />} />
            <Route path={AppRoutes.CAMPUS} element={<Campus />} />
            <Route path={AppRoutes.LIBRARY} element={<Library />} />
            <Route path={AppRoutes.NEWS} element={<News />} />
            <Route path={AppRoutes.TRADING} element={<Trading />} />
            <Route path={AppRoutes.SIGNS} element={<Signs />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
