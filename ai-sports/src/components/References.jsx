import React from "react";

const refs = [
  { title: "MediaPipe Pose Landmarker", url: "#" },
  { title: "TensorFlow MoveNet Tutorial", url: "#" },
  { title: "Khelo India - Govt Initiative", url: "#" }
];

export default function References() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {refs.map((r, i) => (
        <a key={i} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition" href={r.url}>
          <div className="font-semibold">{r.title}</div>
          <div className="text-xs text-slate-500 mt-1">Open resource</div>
        </a>
      ))}
    </div>
  );
}
