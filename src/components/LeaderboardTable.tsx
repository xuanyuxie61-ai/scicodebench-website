"use client";

import { motion } from "framer-motion";
import type { ModelResult } from "@/lib/data";

export default function LeaderboardTable({
  data,
  title,
}: {
  data: ModelResult[];
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-2xl border border-white/5 bg-gray-900/40 backdrop-blur-sm"
    >
      <div className="border-b border-white/5 px-6 py-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-left text-gray-400">
              <th className="px-6 py-3.5 font-medium">Rank</th>
              <th className="px-6 py-3.5 font-medium">Model</th>
              <th className="px-6 py-3.5 text-right font-medium">
                Sub Problem (%)
              </th>
              <th className="px-6 py-3.5 text-right font-medium">
                Main Problem (%)
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <motion.tr
                key={row.model}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group border-b border-white/[0.03] transition-colors hover:bg-white/[0.03]"
              >
                <td className="px-6 py-3.5">
                  {i === 0 ? (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/20 text-xs text-yellow-400">
                      1
                    </span>
                  ) : i === 1 ? (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-400/20 text-xs text-gray-300">
                      2
                    </span>
                  ) : i === 2 ? (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/20 text-xs text-orange-400">
                      3
                    </span>
                  ) : (
                    <span className="text-gray-500">{row.rank}</span>
                  )}
                </td>
                <td className="px-6 py-3.5 font-medium text-white">
                  {row.model}
                </td>
                <td className="px-6 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.subProblem}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05 + 0.3 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400"
                      />
                    </div>
                    <span className="w-12 text-right text-gray-300">
                      {row.subProblem}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.mainProblem}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05 + 0.3 }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-400"
                      />
                    </div>
                    <span className="w-12 text-right text-gray-300">
                      {row.mainProblem}
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
