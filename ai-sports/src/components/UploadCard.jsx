import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function UploadCard({ onGenerate }) {
  const inputRef = useRef();
  const [fileName, setFileName] = useState(null);

  function handleFile(e) {
    const f = e.target.files[0];
    if (f) setFileName(f.name);
  }

  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} className="bg-white p-6 rounded-2xl shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">Upload Performance Video</h3>
          <p className="text-sm text-slate-500 mt-1">(Mock upload) Mobile-first flow. No video is sent anywhere.</p>
        </div>
        <div className="text-xs text-slate-400">On-device AI (mock)</div>
      </div>

      <div className="mt-4 border-dashed border-2 border-slate-200 rounded-lg p-6 flex flex-col md:flex-row items-center gap-4">
        <div className="flex-1 text-center md:text-left">
          <div className="text-sm text-slate-500">Choose a video file from your device</div>
          <div className="mt-3 flex items-center gap-3 justify-center md:justify-start">
            <label className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer">
              Browse
              <input ref={inputRef} onChange={handleFile} type="file" accept="video/*" className="hidden" />
            </label>
            <button onClick={() => { setFileName(null); inputRef.current && (inputRef.current.value = null); }} className="px-3 py-2 border rounded-md text-sm">Clear</button>
            <button onClick={onGenerate} className="px-4 py-2 bg-accent text-white rounded-md">Generate Scorecard</button>
          </div>
          {fileName && <div className="mt-3 text-sm text-slate-600">Selected: {fileName}</div>}
        </div>

        <div className="w-40 h-28 bg-gradient-to-br from-indigo-50 to-teal-50 rounded-md flex items-center justify-center">
          <div className="text-xs text-slate-400">Preview</div>
        </div>
      </div>
    </motion.div>
  );
}
