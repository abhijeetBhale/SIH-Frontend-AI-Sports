import React from "react";

const items = [
  { t: "Social", d: "Equal access for rural & underprivileged athletes" },
  { t: "Environmental", d: "Reduces paperwork & travel for scouting" },
  { t: "Economic", d: "Saves time, cost & logistics for initial screening" }
];

export default function ImpactCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map(it => (
        <div key={it.t} className="p-3 bg-white rounded-xl shadow-sm">
          <div className="font-semibold">{it.t}</div>
          <div className="text-sm text-slate-500 mt-1">{it.d}</div>
        </div>
      ))}
    </div>
  );
}
