import React, { useState } from "react";
import { motion } from "framer-motion";

const items = [
  { q: "How do you handle low-quality videos?", a: "UI suggests best capture tips; backend-level model trimming would be required in production." },
  { q: "How to improve adoption in rural areas?", a: "Phased rollout, simple UI, offline-first features, partnerships with Khelo India." }
];

export default function AccordionFAQ() {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-2">
      {items.map((it, idx) => (
        <div key={idx} className="bg-white p-4 rounded-lg shadow">
          <button onClick={() => setOpen(open === idx ? null : idx)} className="w-full text-left flex justify-between items-center">
            <div className="font-medium">{it.q}</div>
            <div className="text-slate-400">{open === idx ? "−" : "+"}</div>
          </button>
          <motion.div initial={{opacity:0, height:0}} animate={open===idx ? {opacity:1, height:"auto"} : {opacity:0, height:0}} transition={{duration:0.25}} className="overflow-hidden">
            <div className="mt-3 text-sm text-slate-600">{it.a}</div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
