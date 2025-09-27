export type {Module, Video, Campus} from './campus.type';


export interface Token {
    access_token: string;
    expired_in: string;
    expires_at: string;
}

export interface User {
    id: string;
    full_name: string;
    username: string;
    email: string;
    account_status: 'active' | 'inactive';
    rol: 'Admin' | 'User';
    created_at: string;
    updated_at: string;
    token: Token;

    password?: string;
    avatar?: string;
    wallet_address?: string;
    referral_code?: string;
    last_login?: string;
    phone_number?: string;
    referred_by?: string;
}


export interface Plans {
    id: string;
    user_id: string;
    name: string;
    price: number;
    currency: 'USD' | 'USDT';
    description: 'Request' | 'Progress' | 'Finalized' | 'Cancel';
    is_active: boolean;
    plan_time_end: string | null;
    created_at: string;
    updated_at?: string;
}

export interface Commission {
    id: string;
    from_user_id: string;
    level: number | null;
    plan_id: string;
    amount: number;
    to_user_id: string | null;
}

export interface Payment_request {
    id: string;
    user_id: string;
    wallet_address: string;
    original_amount: number;
    fee: number;
    amount: number;
    status: "pending" | "completed";
    created_at?: string;
    updated_at?: string;
    [key: string]: unknown;
}

export interface Activities {
    id?: string;
    user_id: string;
    user_username: string;
    related_id?: string | null;
    type: number;
    description: string;
    created_at: string;
}
