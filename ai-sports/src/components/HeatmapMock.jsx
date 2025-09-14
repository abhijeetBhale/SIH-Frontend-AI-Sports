import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

/**
 * This is a mock 'heatmap' implemented as a grouped bar chart showing counts per region.
 * You can replace this with a map/choropleth later.
 */

const data = [
  { region: "North", athletes: 420 },
  { region: "South", athletes: 310 },
  { region: "East", athletes: 260 },
  { region: "West", athletes: 180 },
  { region: "Central", athletes: 120 }
];

export default function HeatmapMock() {
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 16, left: 8, bottom: 6 }}>
          <XAxis dataKey="region" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="athletes" fill="#06b6d4" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="text-xs text-slate-500 mt-3">
        Regional talent distribution (mock). Use real geodata to build a proper heatmap or choropleth.
      </div>
    </div>
  );
}
