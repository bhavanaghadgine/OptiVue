export type Role = 'customer'|'owner'|'optometrist'|'staff'|'technician'|'delivery'|'admin';
export interface User { id: string; name: string; email: string; role: Role; phone?: string; }
export interface Product { id: string; name: string; brand: string; category: string; price: number; oldPrice?: number; image: string; shape: string; material: string; color: string; stock: number; tag?: string; }
export interface CartItem { productId: string; quantity: number; lens: string; coating: string; }
export interface Order { id: string; userId: string; items: CartItem[]; total: number; date: string; status: string; address: string; payment: string; }
export interface RecordItem { id: string; name: string; detail: string; status: string; date: string; userId?: string; file?: string; [key:string]: string | undefined; }
export interface Appointment { id: string; userId: string; name: string; store: string; date: string; time: string; status: string; }
