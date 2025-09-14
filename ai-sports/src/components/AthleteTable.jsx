import React, { useState } from "react";

export default function AthleteTable({ data = [] }) {
  const [query, setQuery] = useState("");
  const filtered = data.filter(a => a.name.toLowerCase().includes(query.toLowerCase()) || a.sport.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or sport" className="flex-1 border rounded-md px-3 py-2" />
        <select className="border rounded-md px-3 py-2">
          <option>All Sports</option>
          <option>Sprint</option>
          <option>Long Jump</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-slate-500 text-left">
            <tr>
              <th className="py-2">Name</th>
              <th>Sport</th>
              <th>Location</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} className="border-t">
                <td className="py-3">{a.name}</td>
                <td>{a.sport}</td>
                <td>{a.location}</td>
                <td>{a.age}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="4" className="py-4 text-center text-slate-500">No athletes found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
