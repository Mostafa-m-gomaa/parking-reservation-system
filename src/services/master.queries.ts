import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useZones(gateId?: string){
  return useQuery({
    queryKey: ["zones", gateId],
    queryFn: async ()=> (await api.get("/master/zones", { params:{ gateId } })).data,
    enabled: !!gateId,
  });
}
export function useGates(){
  return useQuery({ queryKey:["gates"], queryFn: async ()=> (await api.get("/master/gates")).data });
}
export function useCategories(){
  return useQuery({ queryKey:["categories"], queryFn: async ()=> (await api.get("/master/categories")).data });
}
