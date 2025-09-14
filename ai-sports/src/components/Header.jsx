import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const NavItem = ({ to, children }) => {
  const path = useLocation().pathname;
  const active = path === to;
  return (
    <Link to={to} className={`px-3 py-2 rounded-md ${active ? "bg-accent/10 text-accent" : "text-slate-700"}`}>
      {children}
    </Link>
  );
};

export default function Header() {
  return (
    <header className="bg-white/60 backdrop-blur-sm sticky top-0 z-50 border-b">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        <motion.div initial={{scale:0.95}} animate={{scale:1}} transition={{type:'spring', stiffness:120}} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-teal-400 flex items-center justify-center text-white font-bold">AI</div>
          <div>
            <Link to="/" className="font-semibold">AI Sports</Link>
            <div className="text-xs text-slate-400 -mt-0.5">Talent Assessment</div>
          </div>
        </motion.div>

        <nav className="hidden md:flex items-center gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
          <NavItem to="/athlete">Athlete Portal</NavItem>
          <a className="px-3 py-2 text-sm text-slate-600 rounded-md" href="#references">References</a>
        </nav>

        <div className="md:hidden">
          <Link to="/athlete" className="bg-accent/10 text-accent px-3 py-1.5 rounded-md text-sm">Athlete</Link>
        </div>
      </div>
    </header>
  );
}
