import './users.scss';
import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { UsersColumns } from './items.table';
// Utils
// Libs
// Icons
import { Table } from '../../lib/Table';
import { ActionType } from '../../lib/Actions/config';


const Users: React.FC = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const searchValue = params.get("search") ?? "";

    const { data } = useAuthStore();
    let usuarios = data?.users ?? [];

    return (
        <div className='userspage'>
            <h3>Gestor de usuarios</h3>
            <Table type={ActionType.USER} columns={UsersColumns} data={usuarios} initialSearch={searchValue} action={['view', 'edit', 'delete']} />
        </div>
    );
};

export default Users;
