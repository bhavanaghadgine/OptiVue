import { useState, useEffect, type Dispatch, type SetStateAction } from 'react';
export function usePersistentState<T>(key:string,initial:T):[T,Dispatch<SetStateAction<T>>]{
 const [value,setValue]=useState<T>(()=>{const stored=localStorage.getItem(key);return stored?JSON.parse(stored):initial;});
 useEffect(()=>{localStorage.setItem(key,JSON.stringify(value));},[key,value]);
 return [value,setValue];
}
