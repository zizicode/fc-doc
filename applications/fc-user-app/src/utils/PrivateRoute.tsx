import { Navigate } from "react-router-dom";
import { useUserStore } from "../store";

const PrivateRoute = ({ children }: { children: React.ReactNode },) => {
  const user = useUserStore((state) => state.data.user);
  const isLoggedIn = !!user?.token?.access_token;

  return isLoggedIn  ? <>{children}</> :  <Navigate to="/auth" replace />;
};

export default PrivateRoute;
