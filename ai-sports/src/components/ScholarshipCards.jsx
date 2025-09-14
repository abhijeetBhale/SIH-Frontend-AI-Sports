import React from "react";

const items = [
  { id: 1, title: "State Scholarship", desc: "Support for top performers in statewide trials" },
  { id: 2, title: "Khelo India Support", desc: "Integration-ready mock card for Khelo India scheme" }
];

export default function ScholarshipCards() {
  return (
    <div className="space-y-3">
      {items.map(it => (
        <div key={it.id} className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold">{it.title}</div>
              <div className="text-sm text-slate-500">{it.desc}</div>
            </div>
            <div>
              <button className="text-xs px-3 py-1 border rounded-md">Manage</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
