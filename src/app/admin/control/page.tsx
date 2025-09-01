"use client";
import { Protected } from "@/components/Protected";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getZonesAdmin, setZoneOpen, updateCategoryRates, addRushHour, addVacation } from "@/services/admin.service";
import { useState } from "react";

export default function ControlPage(){
  const qc = useQueryClient();
  const zonesQ = useQuery({ queryKey:["admin","zones"], queryFn:getZonesAdmin });
  const mOpen = useMutation({ mutationFn:setZoneOpen, onSuccess:()=> qc.invalidateQueries({queryKey:["admin","zones"]}) });
  const mRate = useMutation({ mutationFn:updateCategoryRates });
  const mRush = useMutation({ mutationFn:addRushHour });
  const mVac = useMutation({ mutationFn:addVacation });

  const [rate, setRate] = useState({ id:"cat_regular", rateNormal:3.5, rateSpecial:5.5 });
  const [rush, setRush] = useState({ weekDay:1, from:"07:00", to:"09:00"});
  const [vac, setVac] = useState({ name:"Holiday", from:"2025-12-24", to:"2026-01-03"});

  return (
    <Protected role="admin">
      <h2 className="text-xl font-semibold mb-3">Control Panel</h2>

      <section className="mb-6">
        <h3 className="font-medium mb-2">Open / Close Zone</h3>
        {Array.isArray(zonesQ.data) && (
          <ul className="space-y-2">
            {zonesQ.data.map((z:any)=> (
              <li key={z.id} className="border rounded p-2 flex items-center justify-between">
                <div>{z.name} — open: {String(z.open)}</div>
                <div className="flex gap-2">
                  <button className="border rounded px-3 py-1" onClick={()=>mOpen.mutate({ id:z.id, open:true })}>Open</button>
                  <button className="border rounded px-3 py-1" onClick={()=>mOpen.mutate({ id:z.id, open:false })}>Close</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mb-6">
        <h3 className="font-medium mb-2">Update Category Rates</h3>
        <div className="flex gap-2 items-end">
          <input className="border rounded px-3 py-1" placeholder="Category ID" value={rate.id} onChange={(e)=>setRate({...rate, id:e.target.value})} />
          <input className="border rounded px-3 py-1 w-28" type="number" step="0.1" placeholder="Normal" value={rate.rateNormal} onChange={(e)=>setRate({...rate, rateNormal:Number(e.target.value)})} />
          <input className="border rounded px-3 py-1 w-28" type="number" step="0.1" placeholder="Special" value={rate.rateSpecial} onChange={(e)=>setRate({...rate, rateSpecial:Number(e.target.value)})} />
          <button className="px-3 py-1 bg-black text-white rounded" onClick={()=>mRate.mutate(rate)}>Update</button>
        </div>
      </section>

      <section className="mb-6">
        <h3 className="font-medium mb-2">Add Rush Hours</h3>
        <div className="flex gap-2 items-end">
          <input className="border rounded px-3 py-1 w-20" type="number" min={0} max={6} value={rush.weekDay} onChange={(e)=>setRush({...rush, weekDay:Number(e.target.value)})} />
          <input className="border rounded px-3 py-1 w-28" placeholder="from" value={rush.from} onChange={(e)=>setRush({...rush, from:e.target.value})} />
          <input className="border rounded px-3 py-1 w-28" placeholder="to" value={rush.to} onChange={(e)=>setRush({...rush, to:e.target.value})} />
          <button className="px-3 py-1 border rounded" onClick={()=>mRush.mutate(rush)}>Add</button>
        </div>
      </section>

      <section>
        <h3 className="font-medium mb-2">Add Vacation</h3>
        <div className="flex gap-2 items-end">
          <input className="border rounded px-3 py-1" placeholder="name" value={vac.name} onChange={(e)=>setVac({...vac, name:e.target.value})} />
          <input className="border rounded px-3 py-1" placeholder="from YYYY-MM-DD" value={vac.from} onChange={(e)=>setVac({...vac, from:e.target.value})} />
          <input className="border rounded px-3 py-1" placeholder="to YYYY-MM-DD" value={vac.to} onChange={(e)=>setVac({...vac, to:e.target.value})} />
          <button className="px-3 py-1 border rounded" onClick={()=>mVac.mutate(vac)}>Add</button>
        </div>
      </section>
    </Protected>
  );
}
