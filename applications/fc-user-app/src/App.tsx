import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ToastProvider from './components/toast/ToastProvider';
import { routeConfig } from './router/routeConfig';
import { useUserStore } from './store';
import { initSocketClient } from './socket';


const App: React.FC = () => {
  const user = useUserStore((state) => state.data.user) || null;
  initSocketClient(user);
  return (
    <BrowserRouter>
      <ToastProvider />
      <Routes>
        {routeConfig.map(({ path, element, guard: Guard}) => (
          <Route
            key={path}
            path={path}
            element={<Guard>{element}</Guard>}
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
