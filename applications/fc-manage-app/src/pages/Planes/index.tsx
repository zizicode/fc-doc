import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import type { Plan } from '../../types/plans.type';
import './planes.scss';
import { PlanColumns } from './items.table';
import { Table } from '../../lib/Table';
import { ActionType } from '../../lib/Actions/config';

const Planes: React.FC = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const searchValue = params.get('search');

    const data = useAuthStore((state) => state.data);
    const planes = (data?.plans ?? []) as Plan[];


    // ✅ Pegar valor al input con id="search" si existe en la URL
    useEffect(() => {
        if (searchValue) {
            const input = document.getElementById('search') as HTMLInputElement | null;
            if (input) {
                input.value = searchValue;
                input.dispatchEvent(new Event('input', { bubbles: true })); // Para que React lo detecte
            }
        }
    }, [searchValue]);

    return (
        <div className='plansplage'>
            <h3>Gestionar planes</h3>
            <Table type={ActionType.PLANS} data={planes} columns={PlanColumns} action={['view','edit','deactivate', 'activate', 'delete']} />
        </div>
    );
};

export default Planes;
