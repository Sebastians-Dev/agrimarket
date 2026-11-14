import { createContext, useContext, useState, type ReactNode } from "react";
import avocado from "@/assets/avocados.jpg";
import tomato from "@/assets/tomatoes.jpg";
import strawberry from "@/assets/strawberries.jpg";
import potato from "@/assets/potatoes.jpg";
import cheese from "@/assets/cheese.jpg";
import beans from "@/assets/beans.jpg";

export const categories = ["Frutas", "Verduras", "Tubérculos", "Lácteos", "Granos"] as const;
export type Product = { id: string; name: string; category: string; price: number; unit: string; quantity: number; producer: string; town: string; image: string; own?: boolean };
export const initialProducts: Product[] = [
 { id:"aguacate", name:"Aguacate Hass", category:"Frutas", price:6500, unit:"kg", quantity:80, producer:"Don José Ramírez", town:"El Retiro, Antioquia", image:avocado, own:true },
 { id:"tomate", name:"Tomate de la huerta", category:"Verduras", price:3000, unit:"kg", quantity:45, producer:"María Elena Gómez", town:"La Ceja, Antioquia", image:tomato },
 { id:"fresas", name:"Fresas frescas", category:"Frutas", price:8000, unit:"kg", quantity:30, producer:"Finca La Esperanza", town:"Guarne, Antioquia", image:strawberry },
 { id:"papa", name:"Papa criolla", category:"Tubérculos", price:4200, unit:"kg", quantity:120, producer:"Don José Ramírez", town:"El Retiro, Antioquia", image:potato, own:true },
 { id:"queso", name:"Queso campesino", category:"Lácteos", price:14000, unit:"lb", quantity:25, producer:"Lácteos El Encanto", town:"Rionegro, Antioquia", image:cheese },
 { id:"frijol", name:"Fríjol cargamanto", category:"Granos", price:9500, unit:"kg", quantity:60, producer:"Pedro Castaño", town:"Marinilla, Antioquia", image:beans },
];
export const money = (value:number) => "$" + new Intl.NumberFormat("es-CO").format(value);
export const requestMessage = "Solicitud enviada. El productor te contactará en las próximas 24 horas";
export function filterProducts(products:Product[], query:string, category:string) {
 const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
 return products.filter(p=>(category==="Todos" || p.category===category) && normalize(`${p.name} ${p.producer} ${p.town}`).includes(normalize(query.trim())));
}
type Market = { products:Product[]; setProducts:React.Dispatch<React.SetStateAction<Product[]>>; favorites:string[]; toggleFavorite:(id:string)=>void; profile:{name:string;town:string;role:string}|null; setProfile:React.Dispatch<React.SetStateAction<{name:string;town:string;role:string}|null>> };
const MarketContext=createContext<Market|null>(null);
export function MarketProvider({children}:{children:ReactNode}) {
 const [products,setProducts]=useState(initialProducts);
 const [favorites,setFavorites]=useState<string[]>([]);
 const [profile,setProfile]=useState<Market["profile"]>(null);
 return <MarketContext.Provider value={{products,setProducts,favorites,toggleFavorite:(id)=>setFavorites(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]),profile,setProfile}}>{children}</MarketContext.Provider>;
}
export function useMarket(){const value=useContext(MarketContext);if(!value) throw new Error("MarketProvider required");return value;}
export function pageHead(title:string,description:string){return {meta:[{title:`${title} | AgriMarket`},{name:"description",content:description},{property:"og:title",content:`${title} | AgriMarket`},{property:"og:description",content:description},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]};}