"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import LeaderboardTable from "@/components/LeaderboardTable";
import { proprietaryModels, openWeightsModels } from "@/lib/data";

export default function LeaderboardPage() {
  const [tab, setTab] = useState<"proprietary" | "open">("proprietary");

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-white">Leaderboard</h1>
        <p className="mt-3 text-gray-400">
          Pass@1 accuracy (%) on SciCodeBench sub-problems and main problems.
          Models are ranked by sub-problem accuracy.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-2"
      >
        <button
          onClick={() => setTab("proprietary")}
          className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
            tab === "proprietary"
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
              : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
          }`}
        >
          Proprietary Models
        </button>
        <button
          onClick={() => setTab("open")}
          className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
            tab === "open"
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
              : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
          }`}
        >
          Open Weights Models
        </button>
      </motion.div>

      {tab === "proprietary" ? (
        <LeaderboardTable data={proprietaryModels} title="Proprietary Models" />
      ) : (
        <LeaderboardTable data={openWeightsModels} title="Open Weights Models" />
      )}
    </div>
  );
}
