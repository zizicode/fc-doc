export interface Commission {
    id: string;
    from_user_id: string;
    level: number | null;
    plan_id: string;
    amount: number;
    to_user_id: string | null;
}