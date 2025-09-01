"use client";
export default function TicketModal({ ticket, onClose }:{ ticket:any; onClose:()=>void }){
  if (!ticket) return null;
  const date = new Date(ticket?.ticket?.checkinAt);
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[480px] max-w-[90vw] rounded shadow p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold">Ticket</div>
          <button className="text-sm underline" onClick={onClose}>Close</button>
        </div>
        <div className="text-sm text-black" >
          <div>ID: {ticket?.ticket?.id }</div>
          <div>Type: {ticket?.ticket?.type}</div>
          <div>Gate: {ticket?.ticket?.gateId || ticket.gate?.id}</div>
          <div>Zone: {ticket?.ticket?.zoneId || ticket.zone?.id}</div>
          <div>Check-in: {date.toLocaleString()}</div>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={()=>window.print()} className="px-3 py-1 border rounded">Print</button>
        </div>
      </div>
    </div>
  );
}
