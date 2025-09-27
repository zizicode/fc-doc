export type Token = { access_token: string; expired_in: string; expires_at: string; }
export type userState = "active" | "inactive";
export type role = "User" | "Admin";

export interface User {
    id: string;
    fullname: string;
    username: string;
    email: string;
    account_status: userState;
    rol: role;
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