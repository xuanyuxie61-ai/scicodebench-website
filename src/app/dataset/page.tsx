"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";
import { datasetByLanguage, stats } from "@/lib/data";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function DatasetPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-white">Dataset Overview</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          SciCodeBench sources challenging coding problems from authentic
          industrial production environments across four major programming
          languages.
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {[
          { label: "Main Problems", value: stats.mainProblems },
          { label: "Sub Problems", value: stats.subProblems },
          { label: "Languages", value: stats.languages },
          { label: "Subdomains", value: stats.subdomains },
        ].map((s) => (
          <motion.div
            key={s.label}
            variants={fadeInUp}
            className="glass rounded-2xl p-5 text-center"
          >
            <div className="text-2xl font-bold text-white">
              <AnimatedCounter value={s.value} />
            </div>
            <p className="mt-1 text-sm text-gray-400">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Language cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Distribution by Language
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {datasetByLanguage.map((lang, i) => (
            <motion.div
              key={lang.language}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  <h3 className="text-lg font-semibold text-white">
                    {lang.language}
                  </h3>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: `${lang.color}20`,
                    color: lang.color,
                  }}
                >
                  {lang.totalProblems} problems
                </span>
              </div>
              <div className="space-y-3">
                {lang.subfields.map((sf) => (
                  <div key={sf.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">{sf.name}</span>
                      <span className="text-gray-500">{sf.count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${(sf.count / lang.subfields[0].count) * 100}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Evaluation Pipeline */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Evaluation Pipeline</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              step: 1,
              title: "Generate Code",
              desc: "Run the model on each sub-problem with cumulative context from prior steps.",
            },
            {
              step: 2,
              title: "Run Tests",
              desc: "Execute generated code against I/O test cases with engineering tolerance validation.",
            },
            {
              step: 3,
              title: "Score Results",
              desc: "Combine execution-based numerical validation with LLM-Judge semantic evaluation.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-sm font-bold text-blue-400">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
