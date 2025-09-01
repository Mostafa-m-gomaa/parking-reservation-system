import { api } from "@/lib/api";
export async function getSubscription(id:string){
  return (await api.get(`/subscriptions/${id}`)).data;
}