import React from "react";
import HeatmapMock from "./HeatmapMock";
import AthleteTable from "./AthleteTable";
import ScholarshipCards from "./ScholarshipCards";
import { athletes } from "../data/athletes";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Federation Dashboard (Mock)</h3>
        <p className="text-sm text-slate-500 mt-1">Talent heatmap, athlete DB, and scholarship management UI (mock data)</p>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-50 p-4 rounded-lg">
            <HeatmapMock />
          </div>

          <div className="space-y-4">
            <ScholarshipCards />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h4 className="text-md font-semibold mb-4">Athlete Database</h4>
        <AthleteTable data={athletes} />
      </div>
    </div>
  );
}
