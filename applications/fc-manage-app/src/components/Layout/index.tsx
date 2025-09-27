import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useFormattedRouteTitle } from '../../hooks/useFormattedRouteTitle';
import { useAuthStore } from '../../store/useAuthStore';
import { getSocket, initSocketClient } from '../../socket';
import './Layout.scss';
import Headercontent from './Headercontent';
import { GenericModal } from '../modal/GenericModal';
import { useOnPathChange } from '../../hooks/useOnPathChange';
import { Sidebar } from './Sidebar';
import { CiLogout } from "react-icons/ci";
// import { useWebsocketStore } from '../../store/useSocketStore';
import showToast from '../../utils/toast';

const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const user = useAuthStore((state) => state.user);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };


  initSocketClient(user);
  useOnPathChange();

  const handleLogout = () => {
    showToast.loading('Cerrando Sesión...');
    setTimeout(() => {
      useAuthStore.getState().clearUser();
      getSocket().disconnect();
    }, 3000);
  };


  return (
    <div className="layout">
      {/* Overlay en móviles */}
      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar} />}

      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <h2 className="logo">Faynex Manage <button onClick={handleLogout}><CiLogout /></button></h2>
        <Sidebar />
      </aside>

      <div className="main">
        <header className="topbar">
          <button onClick={toggleSidebar} className="menu-btn">
            ☰
          </button>
          <h1 className="page-title">{useFormattedRouteTitle()}</h1>
        </header>

        <div className="content">
          <Headercontent />
          <section>
            <Outlet />
          </section>
          <GenericModal />
        </div>
      </div>
    </div>
  );
};

export default Layout;
