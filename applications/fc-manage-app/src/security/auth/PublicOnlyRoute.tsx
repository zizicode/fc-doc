import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

const PublicOnlyRoute = () => {
  const user = useAuthStore((state) => state.user);

  return !user?.token ? <Outlet /> : <Navigate to="/" />;
};

export default PublicOnlyRoute;
