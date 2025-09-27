import React, { useRef, useState } from 'react';
import './headercontent.scss';
import TemplateSetting from '../../../template/setting.template';
import { MdKeyboardArrowRight } from "react-icons/md";

const Headercontent: React.FC = () => {
    const [viewTablero, setViewTablero] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    return (
        <div className='header-content'>
            <div 
              className={`slider-wrapper ${viewTablero ? 'open' : 'closed'}`} 
              ref={scrollRef}
            >
                <h5 onClick={() => setViewTablero(!viewTablero)}>
                    <MdKeyboardArrowRight className={`arrow ${viewTablero ? 'on' : ''}`} />
                    <span>Tablero</span>
                </h5>
                <TemplateSetting />
            </div>
        </div>
    );
};

export default Headercontent;
