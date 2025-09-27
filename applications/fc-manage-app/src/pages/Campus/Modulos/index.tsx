import React from 'react'
import { Table } from '../../../lib/Table';
import { CampusColums } from './items.table';
import { ActionType } from '../../../lib/Actions/config';
import { useAuthStore } from '../../../store/useAuthStore';

const CampusModulos: React.FC = () => {
  let module = useAuthStore.getState().data?.campus?.module || [];
  return (
    <div>
      <Table type={ActionType.CAMPUS} data={module} columns={CampusColums}/>
    </div>
  )
}

export default CampusModulos