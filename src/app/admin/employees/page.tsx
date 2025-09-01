"use client";
import { Protected } from "@/components/Protected";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createEmployee, listUsers } from "@/services/admin.service";
import { useState } from "react";

export default function EmployeesPage(){
  const qc = useQueryClient();
  const q = useQuery({ queryKey:["admin","users"], queryFn:listUsers });
  const m = useMutation({ mutationFn:createEmployee, onSuccess:()=> qc.invalidateQueries({ queryKey:["admin","users"] }) });
  const [form, setForm] = useState({ name:"", username:"", password:"" });

  return (
    <Protected role="admin">
      <h2 className="text-xl font-semibold mb-3">Employees</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium mb-2">Create</h3>
          <div className="space-y-2">
            <input className="border rounded px-3 py-2 w-full" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
            <input className="border rounded px-3 py-2 w-full" placeholder="Username" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} />
            <input className="border rounded px-3 py-2 w-full" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} />
            <button className="px-3 py-2 bg-black text-white rounded" onClick={()=>m.mutate(form)}>Create Employee</button>
          </div>
        </div>
        <div>
          <h3 className="font-medium mb-2">All Users</h3>
          <ul className="text-sm space-y-1">
            {Array.isArray(q.data) && q.data.map((u:any)=>(<li key={u.id} className="border rounded p-2">{u.name} — {u.username} ({u.role})</li>))}
          </ul>
        </div>
      </div>
    </Protected>
  );
}
