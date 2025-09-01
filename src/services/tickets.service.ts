import { api } from "@/lib/api";
export async function checkinVisitor(gateId:string, zoneId:string){
  return (await api.post("/tickets/checkin", { type:"visitor", gateId, zoneId })).data;
}
export async function checkinSubscriber(gateId:string, zoneId:string, subscriptionId:string){
  return (await api.post("/tickets/checkin", { type:"subscriber", gateId, zoneId, subscriptionId })).data;
}
export async function checkoutTicket(ticketId:string, forceConvertToVisitor?:boolean){
  return (await api.post("/tickets/checkout", { ticketId, forceConvertToVisitor })).data;
}
