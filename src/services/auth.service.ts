import { api, setAuth } from "@/lib/api";
export async function login(username:string, password:string){
const { data } = await api.post("/auth/login", { username, password });
setAuth(data.token);
return data as { token:string; user:{ id:string; username:string; role:"admin"|"employee"; name?:string } };
}