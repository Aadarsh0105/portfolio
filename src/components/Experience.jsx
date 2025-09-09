import React from "react"
import { resumeData } from "../data/resumeData"
import { motion } from "framer-motion"

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center text-slate-900 dark:text-white">
          Experience
        </h2>

        <div className="relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[3px] bg-slate-300 dark:bg-slate-700 rounded-full"></div>

          {resumeData.experience.map((job, idx) => {
            const isLeft = idx % 2 === 0
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true }}
                className="mb-20 flex w-full"
              >
                {/* Left card */}
                {isLeft && (
                  <div className="hidden md:flex justify-end w-1/2 pr-10">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className="relative p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-xl shadow-md hover:shadow-xl transition text-left max-w-md border border-slate-200/60 dark:border-slate-700/60"
                    >
                      {/* Arrow */}
                      <span className="absolute top-6 right-[-12px] w-0 h-0 border-y-[12px] border-y-transparent border-l-[12px] border-l-white dark:border-l-slate-800"></span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {job.company}
                      </p>
                      <ul className="list-disc list-inside mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                        {job.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                )}

                {/* Middle timeline marker */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="relative flex flex-col items-center w-10 mx-auto"
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-accent border-4 border-white dark:border-slate-900 shadow-lg z-10 transition"></span>
                  <time className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {job.duration}
                  </time>
                </motion.div>

                {/* Right card */}
                {!isLeft && (
                  <div className="hidden md:flex justify-start w-1/2 pl-10">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className="relative p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-xl shadow-md hover:shadow-xl transition text-left max-w-md border border-slate-200/60 dark:border-slate-700/60"
                    >
                      {/* Arrow */}
                      <span className="absolute top-6 left-[-12px] w-0 h-0 border-y-[12px] border-y-transparent border-r-[12px] border-r-white dark:border-r-slate-800"></span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {job.company}
                      </p>
                      <ul className="list-disc list-inside mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                        {job.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                )}

                {/* Mobile full-width card */}
                <div className="md:hidden w-full mt-6">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-xl shadow-md border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {job.title}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      {job.company}
                    </p>
                    <time className="block text-xs text-slate-800 dark:text-slate-200 mb-2 font-semibold">
                      {job.duration}
                    </time>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {job.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
