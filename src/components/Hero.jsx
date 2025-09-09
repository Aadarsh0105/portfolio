import React from "react"
import { motion } from "framer-motion"
import { resumeData } from "../data/resumeData"

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* Left side text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Hi, I’m {resumeData.name}.
            <span className="text-primary"> Frontend Developer</span>
          </h1>

          <p className="mt-6 text-lg text-slate-700 dark:text-slate-300">
            {resumeData.about}
          </p>

          <div className="mt-6 flex gap-4">
            {/* Primary button */}
            <a
              href="#projects"
              className="inline-flex items-center px-5 py-3 bg-primary text-white font-medium rounded-lg shadow hover:scale-[1.02] hover:shadow-lg transition"
            >
              View Projects
            </a>

            {/* Secondary button */}
            <a
              href={resumeData.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-5 py-3 border border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-medium rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right side avatar */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto"
        >
          <div className="w-56 h-56 rounded-2xl bg-gradient-to-tr from-primary/60 to-accent/60 flex items-center justify-center text-6xl font-bold text-white shadow-xl">
            AS
          </div>
        </motion.div>
      </div>
    </section>
  )
}
