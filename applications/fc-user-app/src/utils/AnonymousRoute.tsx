import { Navigate } from "react-router-dom";
import { useUserStore } from "../store";

const AnonymousRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useUserStore((state) => state.data.user);

  const isLoggedIn = user?.id ? true : false;
  return isLoggedIn 
    ? <Navigate to="/" replace />
    : <>{children}</> ;
};

export default AnonymousRoute;