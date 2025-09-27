import React from 'react';
import { userColumns } from './items.table';
import { useAuthStore } from '../../store/useAuthStore';
import { Table } from '../../lib/Table';
import { ActionType } from '../../lib/Actions/config';
import './home.scss';


const HomePage: React.FC = () => {
  const data = useAuthStore((state) => state.data);
  const activities = data?.activities ? data.activities : [];

  return (
    <div className="homepage">
      <h3>Tabla de actividad</h3>
      <Table type={ActionType.ACTIVITY} data={activities} columns={userColumns} action={['view']}/>
    </div>
  );
};

export default HomePage;
