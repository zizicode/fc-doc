export type Currency = 'usd' | 'usdt';
export enum CurrencyEnum {usd='usd' , usdt='usdt'};
export type Status = 'request' | 'process' | 'finalized' | 'cancel';
export type Name = 'centurion' | 'gladiador' | 'titanio' | 'leyenda';

export enum NameEnum {
  centurion = "centurion",
  gladiador = "gladiador",
  titanio = "titanio",
  leyenda = "leyenda",
}

export interface Plan {
  id: string;         
  user_id: string;           
  name: Name;               
  price: number;              
  currency: Currency;
  description: Status;        
  is_active: boolean;   
  plan_time_end: string | null; 
  created_at: string;
  updated_at?: string;
}