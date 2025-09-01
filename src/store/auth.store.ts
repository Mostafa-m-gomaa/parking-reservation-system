"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { setAuth } from "@/lib/api";

type Role = "admin" | "employee";
interface User { id:string; username:string; role:Role; name?:string; }
interface State { user?: User; token?: string; login:(u:User,t:string)=>void; logout:()=>void; }

export const useAuth = create<State>()(persist((set)=>({
  user: undefined,
  token: undefined,
  login:(user, token)=>{ set({ user, token }); setAuth(token); },
  logout:()=>{ set({ user: undefined, token: undefined }); setAuth(undefined); },
}), { name: "wl-auth" }));
