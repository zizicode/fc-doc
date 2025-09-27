import React from 'react'
import { RequestNewPlan } from '../../services/plans.service';

const PlansPage: React.FC = () => {
    async function handleRequestPlan(){
        let plan = {
            user_id: '74ba3964-2680-4f62-98cf-8a4ddb8430e9',
            plan_id: 1
        }
        const x = await RequestNewPlan(plan);
        console.log(x);
    }
    return (
        <div>
            <button onClick={() => handleRequestPlan()}>Solicitar plan</button>
        </div>
    )
}

export default PlansPage