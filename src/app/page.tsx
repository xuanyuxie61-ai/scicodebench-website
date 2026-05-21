"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";
import LeaderboardTable from "@/components/LeaderboardTable";
import VideoHero from "@/components/VideoHero";
import { proprietaryModels, stats } from "@/lib/data";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  return (
    <div>
      {/* Full-screen Video Hero — no width constraints */}
      <VideoHero>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-gray-300 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Benchmarking the Future of Industrial AI
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-6xl font-bold tracking-tight md:text-8xl"
            >
              <span className="gradient-text">SciCodeBench</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mx-auto max-w-2xl text-lg text-gray-300 md:text-xl"
            >
              A comprehensive benchmark evaluating LLM capabilities in
              generating production-grade industrial code across{" "}
              <span className="text-blue-400">{stats.sectors} sectors</span>,{" "}
              <span className="text-purple-400">
                {stats.subdomains} subdomains
              </span>
              , and{" "}
              <span className="text-indigo-400">
                {stats.languages} programming languages
              </span>
              .
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="flex justify-center gap-4 pt-4"
            >
              <Link
                href="/leaderboard"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 hover:brightness-110"
              >
                View Leaderboard
              </Link>
              <a
                href="https://huggingface.co/datasets/dataeval2026/Industrycode"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10"
              >
                Get Dataset
              </a>
            </motion.div>
          </motion.div>
      </VideoHero>

      {/* Rest of the page — constrained width */}
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-24 space-y-24">
        {/* Stats Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            { label: "Main Problems", value: stats.mainProblems },
            { label: "Sub Problems", value: stats.subProblems },
            { label: "Languages", value: stats.languages },
            { label: "Subdomains", value: stats.subdomains },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-white md:text-4xl">
                <AnimatedCounter value={stat.value} />
              </div>
              <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.section>

        {/* Industry Sectors */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-center text-3xl font-bold text-white">
            Industry Coverage
          </h2>
          <p className="text-center text-gray-400">
            Real-world coding challenges from production environments
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.sectorNames.map((sector, i) => (
              <motion.div
                key={sector}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(99, 102, 241, 0.5)",
                }}
                className="glass flex flex-col items-center gap-3 rounded-2xl p-6 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                  <span className="text-xl">
                    {i === 0
                      ? "💰"
                      : i === 1
                      ? "⚙️"
                      : i === 2
                      ? "🚀"
                      : "🛰️"}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-300">
                  {sector}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Leaderboard Preview */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">Leaderboard</h2>
              <p className="mt-2 text-gray-400">
                Top performing models on SciCodeBench
              </p>
            </div>
            <Link
              href="/leaderboard"
              className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              View all results →
            </Link>
          </div>
          <LeaderboardTable
            data={proprietaryModels.slice(0, 5)}
            title="Top 5 Models"
          />
        </motion.section>
      </div>
    </div>
  );
}
