import { Navigate } from "react-router-dom";
import { useUserStore } from "../store";

const PlanProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { plans } = useUserStore((state) => state.data);

  const latestActivePlan = plans
  ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  ?.find(plan => plan.is_active === true);

const hasActivePlan = !!latestActivePlan;

  return hasActivePlan ? <>{children}</> : <Navigate to="/" replace />;
};

export default PlanProtectedRoute;
