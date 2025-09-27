import { useEffect, useState } from 'react';
import { useSidebarStore } from '../store/sidebar.store';

export const useSidebarControl = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const {
    isOpen,
    isCollapsed,
    toggle,
    toggleCollapse,
    close,
  } = useSidebarStore();

  // Manejo del resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Cuando cambia a escritorio, cerramos menú móvil
  useEffect(() => {
    if (!isMobile) {
      close();
    }
  }, [isMobile, close]);

  const handleToggleSidebar = () => {
    if (isMobile) {
      toggle();
    } else {
      toggleCollapse();
    }
  };

  const navClass = [
    isMobile ? (isOpen ? 'mobile-open' : '') : '',
    !isMobile && isCollapsed ? 'desktop-collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    isMobile,
    isMobileOpen: isOpen,
    isCollapsed,
    handleToggleSidebar,
    navClass,
  };
};
