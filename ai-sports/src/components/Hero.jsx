import React from "react";
import { Link } from "react-router-dom";
import CTAButtons from "./CTAButtons";
import { motion } from "framer-motion";
import ImpactCards from "./ImpactCards";
import AccordionFAQ from "./AccordionFAQ";
import References from "./References";

export default function Hero() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.05}} className="text-3xl md:text-5xl font-extrabold leading-tight">
            AI-Powered Sports Talent Platform
          </motion.h1>
          <motion.p initial={{y:12, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.12}} className="mt-4 text-lg text-slate-600 max-w-xl">
            Democratizing sports talent scouting with AI-driven insights — mobile-first, objective, and accessible for all.
          </motion.p>

          <div className="mt-6 flex gap-3">
            <CTAButtons />
            <Link to="/athlete" className="inline-flex items-center px-4 py-2 bg-white border rounded-md shadow-sm text-sm">Athlete Portal</Link>
          </div>

          <div className="mt-8">
            <p className="text-slate-500 text-sm">Core features (UI mockup):</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>• Mock video upload and scorecard generation</li>
              <li>• Federation dashboard with heatmap & athlete DB</li>
              <li>• Scholarship & event management UI</li>
            </ul>
          </div>
        </div>

        <motion.div initial={{scale:0.98}} animate={{scale:1}} transition={{type:'spring', stiffness:100}} className="bg-white rounded-2xl p-6 shadow-md">
          <div className="flex flex-col gap-4">
            <div className="bg-gradient-to-br from-indigo-50 to-teal-50 rounded-xl p-4">
              <div className="text-sm text-slate-700 font-medium">Live Demo (Mock)</div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white shadow-sm">
                  <div className="text-xs text-slate-400">Mock Player</div>
                  <div className="text-lg font-semibold">A. Kumar</div>
                </div>
                <div className="p-3 rounded-lg bg-white shadow-sm">
                  <div className="text-xs text-slate-400">Latest Score</div>
                  <div className="text-lg font-semibold">82</div>
                </div>
              </div>
            </div>

            <ImpactCards />
          </div>
        </motion.div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Challenges & Solutions</h2>
        <AccordionFAQ />
      </section>

      <section id="references">
        <h2 className="text-2xl font-semibold mb-4">References</h2>
        <References />
      </section>
    </div>
  );
}
