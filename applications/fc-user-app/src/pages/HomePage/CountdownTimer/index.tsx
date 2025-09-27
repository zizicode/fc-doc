import React from 'react';
import './CountdownTimer.scss';
import { useUserStore } from '../../../store';
import { useCountdown } from '../../../hooks/useCountdown';
import { Link } from 'react-router-dom';
import { IoIosArrowRoundForward } from "react-icons/io";

const CountdownTimer: React.FC = () => {
    const time = useCountdown(null);
    const plans = useUserStore((state) => state.data.plans);

    return (
        <div className="countdownTimer">
            <h2>
                {plans?.length ? (
                    `Plan ${plans[0].name} activo`
                ) : (
                    <>
                        Sin plan activo <Link to="/planes"><IoIosArrowRoundForward/> adquirir un plan</Link>
                    </>
                )}
            </h2>

            <div className="contador">
                {Object.values(time).map(({ label, value }) => (
                    <div key={label} className="contador-item">
                        <span className="contador-value">{value}</span>
                        <span className="contador-label">{label}</span>
                    </div>
                ))}
            </div>

            <h5>
                <span>Tiempo Restante de Membresía</span>
            </h5>
        </div>
    );
};

export default CountdownTimer;
