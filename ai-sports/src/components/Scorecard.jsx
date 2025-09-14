import React from "react";
import { motion } from "framer-motion";

const Progress = ({ label, value }) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <div className="text-sm">{label}</div>
        <div className="text-sm font-semibold">{value ?? "-"}</div>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value ?? 0}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-teal-400"
        />
      </div>
    </div>
  );
};

export default function Scorecard({ scores }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Scorecard (Mock AI)</h3>
          <div className="text-sm text-slate-500">Displays mock metrics produced from the uploaded video</div>
        </div>
        <div className="text-sm text-slate-400">Updated live</div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Progress label="Speed" value={scores?.speed} />
        <Progress label="Accuracy" value={scores?.accuracy} />
        <Progress label="Form" value={scores?.form} />
        <Progress label="Stamina" value={scores?.stamina} />
      </div>

      <div className="mt-6">
        <div className="text-sm text-slate-500">Overall</div>
        <div className="mt-2 text-3xl font-bold">{scores ? scores.overall : "-"}</div>
      </div>
    </div>
  );
}
