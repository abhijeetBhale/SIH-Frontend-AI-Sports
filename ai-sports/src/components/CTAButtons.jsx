import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function CTAButtons() {
  return (
    <div className="flex gap-3">
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
        <Link to="/dashboard" className="inline-flex items-center bg-accent text-white px-4 py-2 rounded-md shadow">
          Explore Dashboard
        </Link>
      </motion.div>
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
        <Link to="/athlete" className="inline-flex items-center border border-slate-200 px-4 py-2 rounded-md">
          Athlete Portal
        </Link>
      </motion.div>
    </div>
  );
}
