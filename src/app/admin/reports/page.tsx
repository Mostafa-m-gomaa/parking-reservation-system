"use client";
import { Protected } from "@/components/Protected";
import { getParkingState } from "@/services/admin.service";
import { useQuery } from "@tanstack/react-query";

export default function ReportsPage(){
  const q = useQuery({ queryKey:["admin","report"], queryFn:getParkingState });
  console.log("Parking state report", q.data);
  return (
    <Protected role="admin">
      <h2 className="text-xl font-semibold mb-3">Parking State Report</h2>
      {q.isLoading && <div>Loading...</div>}
      {q.error && <div className="text-red-600">Failed to load</div>}
      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Zone</th>
            <th className="p-2 border">Occupied</th>
            <th className="p-2 border">Free</th>
            <th className="p-2 border">Reserved</th>
            <th className="p-2 border">Visitor</th>
            <th className="p-2 border">Subscriber</th>
            <th className="p-2 border">Open</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(q.data) && q.data.map((z:any)=> (
            <tr key={z?.zoneId}>
              <td className="p-2 border">{z.name}</td>
              <td className="p-2 border">{z.occupied}</td>
              <td className="p-2 border">{z.free}</td>
              <td className="p-2 border">{z.reserved}</td>
              <td className="p-2 border">{z.availableForVisitors}</td>
              <td className="p-2 border">{z.availableForSubscribers}</td>
              <td className="p-2 border">{String(z.open)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Protected>
  );
}
