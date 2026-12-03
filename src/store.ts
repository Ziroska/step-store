import {create} from 'zustand';
import {persist} from 'zustand/middleware';
type Line={id:number;size:number;qty:number};
type State={cart:Line[];favorites:number[];toggle:(id:number)=>void;add:(id:number,size:number)=>void;change:(id:number,size:number,delta:number)=>void;clear:()=>void};
export const useShop=create<State>()(persist((set)=>({cart:[],favorites:[],toggle:id=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]})),add:(id,size)=>set(s=>({cart:s.cart.some(x=>x.id===id&&x.size===size)?s.cart.map(x=>x.id===id&&x.size===size?{...x,qty:x.qty+1}:x):[...s.cart,{id,size,qty:1}]})),change:(id,size,delta)=>set(s=>({cart:s.cart.map(x=>x.id===id&&x.size===size?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0)})),clear:()=>set({cart:[]})}),{name:'step-store-v1'}));
