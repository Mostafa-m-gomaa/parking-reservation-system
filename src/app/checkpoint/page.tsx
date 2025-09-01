"use client";
import { useState } from "react";
import { Protected } from "@/components/Protected";
import { checkoutTicket } from "@/services/tickets.service";
import { getSubscription } from "@/services/subscriptions.service";

export default function CheckpointPage(){
  const [ticketId, setTicketId] = useState("");
  const [data, setData] = useState<any>(null);
  const [sub, setSub] = useState<any>(null);
  const [error, setError] = useState("");

  const onCheckout = async (forceConvert?: boolean)=>{
    setError("");
    try{
      const res = await checkoutTicket(ticketId, forceConvert);
      setData(res);
      if (res.subscriptionId) setSub(await getSubscription(res.subscriptionId));
      else setSub(null);
    }catch(err:any){
      setError(err?.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <Protected role="employee">
      <div className="max-w-lg">
        <h2 className="text-xl font-semibold mb-3">Checkpoint – Checkout</h2>
        <div className="flex gap-2 mb-3">
          <input value={ticketId} onChange={(e)=>setTicketId(e.target.value)} placeholder="ticket id (e.g. t_025)" className="border rounded px-3 py-2 flex-1" />
          <button onClick={()=>onCheckout(false)} className="px-4 py-2 bg-black text-white rounded">Checkout</button>
        </div>
        {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
        {data && (
          <div className="border rounded p-3 space-y-2">
            <div className="font-semibold">Amount: {data.amount}</div>
            <div className="text-sm">Duration (hrs): {data.durationHours}</div>
            <div className="text-sm">Type: {data.type}</div>
            <div>
              <div className="font-medium mb-1">Breakdown</div>
              <ul className="list-disc ml-6 text-sm">
                {data.breakdown?.map((b:any, i:number)=> (
                  <li key={i}>{b.rateMode} — {b.hours}h × {b.rate} = {b.amount}</li>
                ))}
              </ul>
            </div>
            {sub && (
              <div className="border-t pt-2 text-sm">
                <div className="font-medium">Subscription {sub.id}</div>
                <div>Allowed Category: {sub.category}</div>
                <div>Cars:</div>
                <ul className="list-disc ml-6">
                  {sub.cars?.map((c:any,i:number)=>(<li key={i}>{c.plate} — {c.brand} {c.model} ({c.color})</li>))}
                </ul>
                <button onClick={()=>onCheckout(true)} className="mt-2 px-3 py-1 border rounded">Convert to Visitor</button>
              </div>
            )}
          </div>
        )}
      </div>
    </Protected>
  );
}
