import React, { useState } from "react";
import UploadCard from "./UploadCard";
import Scorecard from "./Scorecard";
import ProfileCard from "./ProfileCard";
import { athletes } from "../data/athletes";

export default function AthletePortal() {
  const [mockScores, setMockScores] = useState(null);

  function handleGenerate() {
    // produce random mock scores
    const s = () => Math.floor(60 + Math.random() * 40);
    setMockScores({
      speed: s(),
      accuracy: s(),
      form: s(),
      stamina: s(),
      overall: Math.floor((s() + s() + s() + s()) / 4)
    });
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <UploadCard onGenerate={handleGenerate} />
          <Scorecard scores={mockScores} />
        </div>

        <aside className="space-y-4">
          <h3 className="text-lg font-semibold">Profile</h3>
          <ProfileCard athlete={athletes[0]} />
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="text-sm text-slate-500 mb-2">Past Results</h4>
            <div className="space-y-2">
              {athletes[0].history.map((h, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <div>{h.event}</div>
                  <div className="font-medium">{h.score}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
