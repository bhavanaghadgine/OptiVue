import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';
import { usePersistentState } from '@/hooks/usePersistentState';
import { PRODUCTS } from '@/constants/products';
import type { User, Product, CartItem, Order, RecordItem, Appointment } from '@/types';
import type { Dispatch, SetStateAction } from 'react';
type Setter<T>=Dispatch<SetStateAction<T>>;
interface AppState {user:User|null;accounts:User[];products:Product[];cart:CartItem[];wishlist:string[];orders:Order[];records:Record<string,RecordItem[]>;appointments:Appointment[];recent:string[];setUser:Setter<User|null>;setAccounts:Setter<User[]>;setProducts:Setter<Product[]>;setCart:Setter<CartItem[]>;setWishlist:Setter<string[]>;setOrders:Setter<Order[]>;setRecords:Setter<Record<string,RecordItem[]>>;setAppointments:Setter<Appointment[]>;setRecent:Setter<string[]>;login:(u:User)=>void;logout:()=>void;addCart:(id:string,lens?:string,coating?:string)=>void;toggleWish:(id:string)=>void}
const Store=createContext<AppState|null>(null);
export function AppProvider({children}:{children:ReactNode}){
 const [user,setUser]=usePersistentState<User|null>('optivue-user',null);const [expiry,setExpiry]=usePersistentState<number>('optivue-expiry',0);
 const [accounts,setAccounts]=usePersistentState<User[]>('optivue-accounts',[]);const [products,setProducts]=usePersistentState('optivue-products',PRODUCTS);
 const [cart,setCart]=usePersistentState<CartItem[]>('optivue-cart',[]);const [wishlist,setWishlist]=usePersistentState<string[]>('optivue-wishlist',[]);
 const [orders,setOrders]=usePersistentState<Order[]>('optivue-orders',[]);const [records,setRecords]=usePersistentState<Record<string,RecordItem[]>>('optivue-records',{});
 const [appointments,setAppointments]=usePersistentState<Appointment[]>('optivue-appointments',[]);const [recent,setRecent]=usePersistentState<string[]>('optivue-recent',[]);
 useEffect(()=>{if(user&&expiry<Date.now())setUser(null);const timer=setInterval(()=>{if(user&&expiry<Date.now()){setUser(null);toast.info('Your demo session expired. Please sign in again.');}},30000);return()=>clearInterval(timer);},[user,expiry,setUser]);
 const login=(u:User)=>{setUser(u);setExpiry(Date.now()+3600000);console.log('Demo session started:',u.role);};
 const logout=()=>{setUser(null);setExpiry(0);setCart([]);setWishlist([]);toast.info('You have signed out of the demo.');};
 const addCart=(id:string,lens='Non-prescription',coating='Standard')=>{const product=products.find(p=>p.id===id);if(!product||product.stock<1){toast.error('This item is unavailable.');return;}const existing=cart.find(i=>i.productId===id&&i.lens===lens&&i.coating===coating);if(existing&&existing.quantity>=product.stock){toast.warning('Available stock limit reached.');return;}setCart(c=>existing?c.map(i=>i===existing?{...i,quantity:i.quantity+1}:i):[...c,{productId:id,quantity:1,lens,coating}]);toast.success('Added to your bag.');};
 const toggleWish=(id:string)=>{setWishlist(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);toast.info(wishlist.includes(id)?'Removed from wishlist.':'Saved to wishlist.');};
 return <Store.Provider value={{user,accounts,products,cart,wishlist,orders,records,appointments,recent,setUser,setAccounts,setProducts,setCart,setWishlist,setOrders,setRecords,setAppointments,setRecent,login,logout,addCart,toggleWish}}>{children}</Store.Provider>;
}
export function useApp(){const store=useContext(Store);if(!store)throw new Error('AppProvider is required');return store;}
