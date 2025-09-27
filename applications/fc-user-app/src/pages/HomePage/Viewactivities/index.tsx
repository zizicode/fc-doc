import React from 'react';
import './viewactivities.scss';
import { useUserStore } from '../../../store';

const ViewActivities: React.FC = () => {
    const activities = useUserStore((state) => state.data.activities);
  return (
    <div className='card view-activities'>
        <h2>Actividades Recientes</h2>
        {activities?.length === 0 && (<p className='empty-activities'>Sin actividades para mostrar</p>) }
        {
            activities?.length != null && activities.length > 0 && (
                <ul>
                    {activities.map((item, idx) => (
                        <li key={idx}>
                            {item.description}
                        </li>
                    ))}
                </ul>
            )
        }
    </div>
  )
}

export default ViewActivities