export type Product = {id:number; name:string; brand:string; price:number; sizes:number[]; color:string; image:string};
const photos=['1542291026-7eec264c27ff','1608231387042-66d1773070a5','1600185365483-26d7a4cc7519','1549298916-b41d501d3772','1600269452121-4f2416e55c28','1469334031218-e382a71b716b'];
const names=['Air Motion','Court Classic','Street Runner','Urban Low','Daily Pace','Retro Track','Cloud Sprint','Studio Low','Night Runner','City Court','Trail Motion','Everyday 90'];
export const products:Product[]=names.map((name,i)=>({id:i+1,name,brand:['Nike','Adidas','New Balance'][i%3],price:79+i*9,sizes:[38,39,40,41,42,43,44].filter(s=>(s+i)%5!==0),color:['Red','White','Neutral'][i%3],image:'https://images.unsplash.com/photo-'+photos[i%photos.length]+'?auto=format&fit=crop&w=700&q=80'}));
export const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
