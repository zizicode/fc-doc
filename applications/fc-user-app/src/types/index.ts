import type { TradingCountry } from "../enums";

//////////////////////////////
//  Type database
//////////////////////////////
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
    country?: TradingCountry;
    last_login?: string;
    phone_number?: string;
    referred_by?: string;
}

export interface Plans {
    id: string;
    user_id: string;
    name: string;
    price: number;
    currency?: "USD" | "USDT" | null;
    description?: string | null;
    is_active: boolean;
    plan_time_end: string;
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
    [key: string]: unknown;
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
    id: string;
    user_id: string;
    related_user_id: string;
    type: string;
    description: string;
    created_at?: string;
}

export interface UserResponse {
    user: User | null;
    plans: Plans[] | null;
    commssions: Commission[] | null;
    payments: Payment_request[] | null;
    activities: Activities[] | null;
}


//////////////////////////////
//  Type Frontend
//////////////////////////////
export interface RequestApi {
    success: boolean | null;
    data: UserResponse | null;
    message: string | null;
}

export interface LoginPayload {
    email: string;
    password: string;
    [key: string]: string; // 🔧 Esto es lo que permite acceder dinámicamente
  }
  
  export interface RegisterPayload extends LoginPayload {
    fullname: string;
    username: string;
    email: string;
    password: string;
    confirmPass: string;
    [key: string]: string; // 🔧 Igual aquí
  }
