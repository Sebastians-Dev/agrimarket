import { describe, it, expect } from "vitest";
import { filterProducts, initialProducts } from "@/lib/market";
describe("Agricultural market rules",()=>{
 it("searches by product name",()=>expect(filterProducts(initialProducts,"aguacate","Todos").map(p=>p.id)).toEqual(["aguacate"]));
 it("searches by producer",()=>expect(filterProducts(initialProducts,"José","Todos").map(p=>p.id)).toEqual(["aguacate","papa"]));
 it("searches by municipality",()=>expect(filterProducts(initialProducts,"Guarne","Todos").map(p=>p.id)).toEqual(["fresas"]));
 it("only returns the selected category",()=>expect(filterProducts(initialProducts,"","Lácteos").map(p=>p.id)).toEqual(["queso"]));
});