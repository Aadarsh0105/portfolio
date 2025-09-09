import React from "react";
import { resumeData } from "../data/resumeData";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center text-slate-900 dark:text-white">
          Projects
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {resumeData.projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-xl shadow-md hover:shadow-xl border border-slate-200/60 dark:border-slate-700/60 transition"
            >
              <h3 className="font-semibold text-xl text-slate-900 dark:text-white">
                {p.name}
              </h3>
              <p className="text-sm text-primary mt-1">{p.tech}</p>
              <p className="mt-3 text-slate-700 dark:text-slate-300">{p.desc}</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded bg-primary text-white text-sm font-medium hover:bg-primary/90 transition"
                >
                  Live
                </a>
                <a
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded border border-slate-300 dark:border-slate-600 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                >
                  Code
                </a>
              </div>
              {/* Decorative circle for extra flair */}
              <span className="absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-tr from-primary to-accent shadow-lg"></span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
