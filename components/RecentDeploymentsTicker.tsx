"use client";

import { RECENT_DEPLOYMENTS } from "@/constants/data";
import { useEffect, useState } from "react";

export const RecentDeploymentsTicker = () => {
  const [deployments, setDeployments] = useState(RECENT_DEPLOYMENTS);

  useEffect(() => {
    // Simulate new deployments every 30 seconds
    const interval = setInterval(() => {
      setDeployments((prev) => [
        ...prev.slice(1),
        {
          project: `${["Rawdah", "Yelo", "360 Data", "SunnahHive"][Math.floor(Math.random() * 4)]} Update`,
          status: "live",
          time: "now",
        },
      ]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-lg p-4 max-h-48 overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </div>
        <span className="text-[#8888AA] text-sm font-mono">LIVE ACTIVITY</span>
      </div>

      <div className="space-y-2">
        {deployments.map((dep, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2 px-3 bg-[#161625] rounded text-xs"
          >
            <span className="text-[#F0F0FF]">{dep.project}</span>
            <span className="text-green-400 font-mono">{dep.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
