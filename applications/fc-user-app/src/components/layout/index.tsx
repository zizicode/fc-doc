import React from 'react';
import './layout.scss';
import Sidebar from '../sidebar';
import { useSidebarControl } from '../../hooks/useSidebarControl';
import Header from '../header';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const {
    isMobile,
    isMobileOpen,
    isCollapsed,
    handleToggleSidebar,
    navClass,
  } = useSidebarControl();

  


  return (
    <div className='layout'>
      <div className={navClass}>
        <Sidebar
          isCollapsed={isCollapsed ? 'isCollapsed' : null}
          isMobile={isMobile}
          isMobileOpen={isMobileOpen}
          ToggleSidebar={handleToggleSidebar}
        />
      </div>

      <main>
        <Header toggleSidebar={handleToggleSidebar} />
        <div className="content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
