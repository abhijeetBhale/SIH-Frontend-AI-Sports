import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AthletePortal from "./components/AthletePortal";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/athlete" element={<AthletePortal />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Hero />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
