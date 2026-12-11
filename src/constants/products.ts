import type { Product } from '@/types';
const img=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=85`;
export const IMAGES={hero:img('photo-1587775100148-028f29e921cd'),glasses:img('photo-1511499767150-a48a237f0083'),sun:img('photo-1572635196237-14b3f281503f'),classic:img('photo-1549559638-9b779be0558b'),black:img('photo-1611222777277-61319d63ca94'),care:img('photo-1576091160399-112ba8d25d1d'),tryon:img('photo-1665700301987-b2a5f789f6d5')};
export const PRODUCTS:Product[]=[
{id:'p1',name:'The Everyday Classic',brand:'OptiVue Studio',category:'Eyeglasses',price:89,oldPrice:120,image:IMAGES.glasses,shape:'Rectangle',material:'Acetate',color:'Tortoise',stock:24,tag:'BESTSELLER'},
{id:'p2',name:'Golden Hour',brand:'OptiVue Studio',category:'Sunglasses',price:119,oldPrice:149,image:IMAGES.sun,shape:'Round',material:'Metal',color:'Gold',stock:18,tag:'NEW ARRIVAL'},
{id:'p3',name:'The Modern Muse',brand:'Forma',category:'Eyeglasses',price:99,image:IMAGES.classic,shape:'Round',material:'Acetate',color:'Black',stock:12,tag:'EDITOR’S PICK'},
{id:'p4',name:'Weekend Edit',brand:'Forma',category:'Sunglasses',price:109,image:IMAGES.black,shape:'Rectangle',material:'Acetate',color:'Black',stock:8},
{id:'p5',name:'The Architect',brand:'OptiVue Studio',category:'Eyeglasses',price:129,image:IMAGES.glasses,shape:'Rectangle',material:'Metal',color:'Silver',stock:16},
{id:'p6',name:'Coastal Light',brand:'Solace',category:'Sunglasses',price:139,image:IMAGES.sun,shape:'Aviator',material:'Metal',color:'Gold',stock:3,tag:'LIMITED EDIT'},
{id:'p7',name:'Daily Comfort · 30 Pack',brand:'Clarity',category:'Contact Lenses',price:35,image:'',shape:'Daily',material:'Hydrogel',color:'Clear',stock:50,tag:'DAILY ESSENTIAL'},
{id:'p8',name:'Monthly Comfort · 6 Pack',brand:'Clarity',category:'Contact Lenses',price:45,image:'',shape:'Monthly',material:'Silicone hydrogel',color:'Clear',stock:30}];
export const STORES=[{id:'s1',name:'OptiVue · Downtown',address:'120 Market Street, San Francisco',hours:'Mon–Sat · 10am–7pm'},{id:'s2',name:'OptiVue · Marina',address:'84 Chestnut Street, San Francisco',hours:'Mon–Sun · 10am–6pm'},{id:'s3',name:'OptiVue · Berkeley',address:'210 University Avenue, Berkeley',hours:'Mon–Sat · 9am–6pm'}];
export const SLOTS=['09:00','10:00','11:00','14:00','15:00','16:00'];
