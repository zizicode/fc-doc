import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TbArrowBack } from "react-icons/tb";
import './sidebar.scss';
import { nav } from '../../template/sidebar.template';
import { ConfirmLogoutButton } from '../logoutButton';
import photo from '/logo.png';

interface SidebarProps {
  isCollapsed: string | null;
  isMobile: boolean;
  isMobileOpen: boolean;
  navClass?: string;
  ToggleSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  isMobile,
  isMobileOpen,
  ToggleSidebar
}) => {
  const location = useLocation();
  const [activePath, setActivePath] = useState('/');

  // Detecta la raíz de la ruta para marcar como activa
  useEffect(() => {
    const pathname = location.pathname;
    const rootPath = pathname === '/' ? '/' : '/' + pathname.split('/')[1];
    setActivePath(rootPath);
  }, [location.pathname]);

  // Determina si el sidebar debe estar colapsado
  const sidebarClass = [
    'sidebar',
    isCollapsed ? 'collapsed' : '',
    isMobile && isMobileOpen ? 'mobile-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={sidebarClass}>

      {isMobile && (
        <button className='back-menu'>
          <TbArrowBack onClick={ToggleSidebar}/>
        </button>
      )}

      <div className="logo-faynex">
        <div className="logo">
          <img src={photo} alt="photo" />
        </div>
        <h1>Faynex Capital</h1>
      </div>

      <ul className="menu">
        <span>Menu</span>
        {nav.map((section) => (
          <li key={section.category} className="menu-category">
            <ul className="menu-items">
              {section.items.map((item) => {
                const isDisabled = item.private;
                const isActive = activePath === item.href;

                return (
                  <li
                    key={item.href}
                    className={`menu-item ${isDisabled ? 'disabled' : ''} ${
                      isActive ? 'active' : ''
                    }`}
                  >
                    {isDisabled ? (
                      <div className="menu-link disabled">
                        <div className="icon">{item.icon}</div>
                        <span className="label">{item.label}</span>
                      </div>
                    ) : (
                      <Link to={item.href} className="menu-link" onClick={() => isMobileOpen && ToggleSidebar}>
                        <div className="icon">{item.icon}</div>
                        <span className="label">{item.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>

      <div className="footer-sidebar">
        <ConfirmLogoutButton/>
        <div className="line"></div>
      </div>
    </nav>
  );
};

export default Sidebar;
