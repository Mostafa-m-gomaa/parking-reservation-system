"use client";
import { useParams } from "next/navigation";
import { useState, useMemo } from "react";
import { useZones } from "@/services/master.queries";
import { checkinSubscriber, checkinVisitor } from "@/services/tickets.service";
import { getSubscription } from "@/services/subscriptions.service";
import { useWS } from "@/lib/useWS";
import { ZoneCard } from "@/components/ZoneCard";
import TicketModal from "@/components/TicketModal";

export default function GatePage() {
  const { gateId } = useParams<{ gateId: string }>();
  const [tab, setTab] = useState<"visitor" | "subscriber">("visitor");
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [subscriptionId, setSubscriptionId] = useState("");
  const [ticket, setTicket] = useState<any>(null);
  const { data: zones, refetch } = useZones(gateId);

  useWS("ws://localhost:3002/api/v1/ws", { type: "subscribe", payload: { gateId } }, (msg) => {
    if (msg?.type === "zone-update" || msg?.type === "admin-update") {
      refetch();
    }
  });

  const onVisitorGo = async () => {
    if (!selectedZone) return;
    const res = await checkinVisitor(String(gateId), selectedZone);
    setTicket(res);
    setSelectedZone(null);


  };

  const onSubscriberGo = async () => {
    if (!selectedZone || !subscriptionId) return;
    // Verify subscription (will throw if invalid)
    // await getSubscription(subscriptionId);
    try{

      const res = await checkinSubscriber(String(gateId), selectedZone, subscriptionId);
      // console.log("from gate",res)
      setTicket(res);
      setSelectedZone(null);
      setSubscriptionId("");
    }catch(err){
      console.log("Error checking in subscriber:", err);
      alert("Subscription Id is not valid");
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Gate: {gateId}</h2>
        <div className="flex gap-2">
          <button onClick={()=>setTab("visitor")} className={`px-3 py-1 border rounded ${tab==='visitor'?'bg-black text-white':''}`}>Visitor</button>
          <button onClick={()=>setTab("subscriber")} className={`px-3 py-1 border rounded ${tab==='subscriber'?'bg-black text-white':''}`}>Subscriber</button>
        </div>
      </div>

      {tab === "subscriber" && (
        <div className="mb-4 flex items-end gap-2">
          <div>
            <label className="block text-sm">Subscription ID</label>
            <input value={subscriptionId} onChange={(e)=>setSubscriptionId(e.target.value)} placeholder="e.g. sub_001" className="border rounded px-3 py-2" />
          </div>
          <div className="text-xs text-gray-500">Must be active & match zone category</div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
  {zones?.map((z: any) => {
    const disabledVisitor = tab === "visitor" && (z.availableForVisitors <= 0 || !z.open);
    const disabledSubscriber = tab === "subscriber" && (z.availableForSubscribers <= 0 || !z.open);
    const disabled = tab === "visitor" ? disabledVisitor : disabledSubscriber;

    return (
      <ZoneCard
        key={z.id}
        z={z}
        disabled={disabled}
        selected={selectedZone === z.id}   // 👈 جديد
        onSelect={() => setSelectedZone(z.id)}
      />
    );
  })}
</div>

<div className="mt-4 flex items-center gap-3">
  {tab === "visitor" && (
    <button
      disabled={!selectedZone}
      onClick={onVisitorGo}
      className="px-4 py-2 rounded-xl bg-black text-white disabled:opacity-40 hover:opacity-90 transition"
    >
      Go (Visitor)
    </button>
  )}
  {tab === "subscriber" && (
    <button
      disabled={!selectedZone || !subscriptionId}
      onClick={onSubscriberGo}
      className="px-4 py-2 rounded-xl bg-black text-white disabled:opacity-40 hover:opacity-90 transition"
    >
      Go (Subscriber)
    </button>
  )}
  {selectedZone && <div className="text-sm opacity-70">Selected zone: <span className="font-medium">{selectedZone}</span></div>}
</div>

      <div className="mt-4 flex gap-2">
        {tab === "visitor" && (
          <button disabled={!selectedZone} onClick={onVisitorGo} className="px-4 py-2 bg-black text-white rounded disabled:opacity-40">Go (Visitor)</button>
        )}
        {tab === "subscriber" && (
          <button disabled={!selectedZone || !subscriptionId} onClick={onSubscriberGo} className="px-4 py-2 bg-black text-white rounded disabled:opacity-40">Go (Subscriber)</button>
        )}
        {selectedZone && <div className="text-sm">Selected zone: {selectedZone}</div>}
      </div>

      {ticket && <TicketModal ticket={ticket} onClose={()=>setTicket(null)} />}
    </div>
  );
}
