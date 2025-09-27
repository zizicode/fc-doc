import { useLocation } from 'react-router-dom';
import './header.scss';
import HeaderSetting from './setting';
import { AiOutlineBars } from "react-icons/ai";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const location = useLocation();

  const path = location.pathname; // e.g. "/planes/free"
  const segments = path.split('/').filter(Boolean); // ["planes", "free"]

  // Puedes tomar solo el primer segmento, o el último:
  const routeKey = segments[0] || 'Dashboard';

  const formatTitle = (text: string) =>
    text
      .replace(/-/g, ' ') // reemplaza guiones por espacios
      .replace(/\b\w/g, (l) => l.toUpperCase()); // pone cada palabra en mayúscula

  const title = formatTitle(routeKey);

  return (
    <header className="header">
      <button className="toggle-btn" onClick={toggleSidebar}>
        <AiOutlineBars />
      </button>
      <HeaderSetting />
      <h1>
        {title}
      </h1>
    </header>
  );
};

export default Header;
