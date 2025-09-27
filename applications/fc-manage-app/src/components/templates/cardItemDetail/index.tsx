import React, { type ReactNode } from 'react';
import './card.scss';

const CardItemDetails: React.FC<{ label: string, value: string | ReactNode }> = ({ label, value }) => {
    return (
        <div className='card_item_details'>
            <p>{label}</p>
            <span>{value}</span>
        </div>
    )
}

export default CardItemDetails