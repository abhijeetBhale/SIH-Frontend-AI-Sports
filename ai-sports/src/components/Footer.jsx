import React from "react";

export default function Footer() {
  return (
    <footer className="border-t bg-white/50 py-6">
      <div className="container mx-auto px-4 md:px-6 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} AI-Powered Sports Talent Platform — UI mockup. Built with React + Tailwind v4.1
      </div>
    </footer>
  );
}
