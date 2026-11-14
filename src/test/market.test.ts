import { describe, it, expect } from "vitest";
import { filterProducts, initialProducts, canPublish, ownsProduct, producerRequests, demoProducer, type PurchaseRequest } from "@/lib/market";
describe("Agricultural market rules",()=>{
 it("searches by product name",()=>expect(filterProducts(initialProducts,"aguacate","Todos").map(p=>p.id)).toEqual(["aguacate"]));
 it("searches by producer",()=>expect(filterProducts(initialProducts,"José","Todos").map(p=>p.id)).toEqual(["aguacate","papa"]));
 it("searches by municipality",()=>expect(filterProducts(initialProducts,"Guarne","Todos").map(p=>p.id)).toEqual(["fresas"]));
 it("only returns the selected category",()=>expect(filterProducts(initialProducts,"","Lácteos").map(p=>p.id)).toEqual(["queso"]));
});
describe("Producer access and inbox",()=>{
 it("does not allow publication without an account",()=>expect(canPublish(null)).toBe(false));
 it("does not allow consumers to publish",()=>expect(canPublish({role:"Consumidor"})).toBe(false));
 it("allows producers to publish",()=>expect(canPublish({role:"Productor"})).toBe(true));
 it("only allows inventory changes for the product owner",()=>{
  const product=initialProducts.find(p=>p.id==="aguacate");
  if(!product)throw new Error("Missing demo product");
  expect(ownsProduct({...demoProducer,id:"another-producer"},product)).toBe(false);
  expect(ownsProduct(demoProducer,product)).toBe(true);
 });
 it("only shows requests addressed to the signed-in producer",()=>{
  const base:PurchaseRequest={id:"request-1",productId:"aguacate",productName:"Aguacate Hass",producerId:"demo-jose",consumerId:"consumer-1",consumerName:"Ana",phone:"3001234567",town:"La Ceja",message:"Quiero 2 kg",createdAt:"2026-11-14T21:35:00Z",read:false};
  const requests=[base,{...base,id:"request-2",producerId:"another-producer"}];
  expect(producerRequests(requests,demoProducer).map(r=>r.id)).toEqual(["request-1"]);
  expect(producerRequests(requests,{...demoProducer,role:"Consumidor"})).toEqual([]);
  expect(producerRequests(requests,null)).toEqual([]);
 });
});