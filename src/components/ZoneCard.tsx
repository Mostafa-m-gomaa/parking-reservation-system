// "use client";
// export function ZoneCard({ z, disabled, onSelect }:{ z:any; disabled:boolean; onSelect:()=>void }){
//   const activeRate = z.specialActive ? z.rateSpecial : z.rateNormal;
//   return (
//     <button disabled={disabled} onClick={onSelect} className="border rounded p-3 w-full text-left disabled:opacity-40">
//       <div className="flex items-center justify-between">
//         <div className="font-semibold">{z.name} • {z.categoryName || z.categoryId}</div>
//         <div className={`text-sm ${z.specialActive?"font-bold":""}`}>Rate: {activeRate}</div>
//       </div>
//       <div className="text-sm mt-1">
//         Occ: {z.occupied} • Free: {z.free} • Res: {z.reserved} • V:{z.availableForVisitors} • S:{z.availableForSubscribers}
//       </div>
//       {!z.open && <div className="text-red-600 text-xs mt-1">Closed</div>}
//       {z.specialActive && <div className="text-orange-600 text-xs mt-1">Special rate active</div>}
//     </button>
//   );
// }

"use client";

type Zone = {
  id: string;
  name: string;
  categoryName?: string;
  categoryId?: string;
  occupied: number;
  free: number;
  reserved: number;
  availableForVisitors: number;
  availableForSubscribers: number;
  open: boolean;
  rateNormal: number;
  rateSpecial: number;
  specialActive?: boolean;
};

export function ZoneCard({
  z,
  disabled,
  selected,
  onSelect,
}: {
  z: Zone;
  disabled: boolean;
  selected?: boolean;
  onSelect: () => void;
}) {
  const activeRate = z.specialActive ? z.rateSpecial : z.rateNormal;

  return (
    <button
      onClick={onSelect}
      disabled={disabled}
      className={`relative w-full text-left rounded-2xl border p-4 transition-all
        ${selected
          ? "bg-gradient-to-br from-zinc-900 to-zinc-800 text-white border-zinc-800 shadow-lg"
          : "bg-white border-zinc-200 hover:shadow-md hover:-translate-y-0.5"}
        ${disabled ? "opacity-40 cursor-not-allowed hover:translate-y-0 hover:shadow-none" : ""}
        focus:outline-none focus:ring-2 ${selected ? "focus:ring-white/70" : "focus:ring-black/50"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="font-semibold">
            {z.name} • {z.categoryName || z.categoryId}
          </div>
          {!z.open && (
            <span className={`px-2 py-0.5 text-[10px] rounded-full ${selected ? "bg-red-500/20 text-red-100" : "bg-red-100 text-red-700"}`}>
              Closed
            </span>
          )}
          {z.specialActive && (
            <span className={`px-2 py-0.5 text-[10px] rounded-full ${selected ? "bg-yellow-500/20 text-yellow-100" : "bg-yellow-100 text-yellow-700"}`}>
              Special
            </span>
          )}
          {selected && (
            <span className="px-2 py-0.5 text-[10px] rounded-full bg-white/15 text-white border border-white/30">
              Selected
            </span>
          )}
        </div>

        <div className={`text-sm ${selected ? "text-white/90" : "text-zinc-700"}`}>
          Rate: <span className="font-medium">{activeRate}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-3 grid grid-cols-5 gap-2 text-xs">
        <Stat label="Occ" value={z.occupied} selected={!!selected} />
        <Stat label="Free" value={z.free} selected={!!selected} />
        <Stat label="Res" value={z.reserved} selected={!!selected} />
        <Stat label="V" value={z.availableForVisitors} selected={!!selected} />
        <Stat label="S" value={z.availableForSubscribers} selected={!!selected} />
      </div>
    </button>
  );
}

function Stat({ label, value, selected }: { label: string; value: number | string; selected: boolean }) {
  return (
    <div
      className={`rounded-lg px-2 py-1 border text-center
        ${selected ? "border-white/20 bg-white/10 text-white" : "border-zinc-200 bg-zinc-50 text-zinc-700"}`}
    >
      <span className="font-medium">{label}:</span> {value}
    </div>
  );
}
