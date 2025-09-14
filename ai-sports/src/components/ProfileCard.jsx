import React from "react";

export default function ProfileCard({ athlete }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center text-white font-bold">
          {athlete.name[0]}
        </div>
        <div>
          <div className="font-semibold">{athlete.name}</div>
          <div className="text-xs text-slate-500">{athlete.location}</div>
        </div>
      </div>

      <div className="mt-4 text-sm">
        <div><span className="text-slate-500">Sport:</span> {athlete.sport}</div>
        <div><span className="text-slate-500">Age:</span> {athlete.age}</div>
      </div>
    </div>
  );
}
