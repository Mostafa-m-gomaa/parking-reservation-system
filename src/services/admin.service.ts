import { api } from "@/lib/api";
export async function listUsers(){ return (await api.get("/admin/users")).data; }
export async function createEmployee(v:{ name:string; username:string; password:string }){
  return (await api.post("/admin/users", { ...v, role:"employee" })).data;
}
export async function getParkingState(){ return (await api.get("/admin/reports/parking-state")).data; }
export async function getZonesAdmin(){ return (await api.get("/master/zones")).data; }
export async function setZoneOpen(v:{ id:string; open:boolean }){
  return (await api.put(`/admin/zones/${v.id}/open`, { open: v.open })).data;
}
export async function updateCategoryRates(v:{ id:string; rateNormal:number; rateSpecial:number }){
  return (await api.put(`/admin/categories/${v.id}`, { rateNormal: v.rateNormal, rateSpecial: v.rateSpecial })).data;
}
export async function addRushHour(v:{ weekDay:number; from:string; to:string }){
  return (await api.post(`/admin/rush-hours`, v)).data;
}
export async function addVacation(v:{ name:string; from:string; to:string }){
  return (await api.post(`/admin/vacations`, v)).data;
}
