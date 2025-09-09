import React from "react"
import { resumeData } from "../data/resumeData"
import { motion } from "framer-motion"
import { Code2, Layers, Monitor, Zap, Wrench, Palette } from "lucide-react"

const iconMap = {
  JavaScript: <Zap className="w-6 h-6 text-yellow-500" />,
  TypeScript: <Code2 className="w-6 h-6 text-blue-600" />,
  "HTML & CSS": <Palette className="w-6 h-6 text-pink-500" />,
  React: <Code2 className="w-6 h-6 text-cyan-500" />,
  Angular: <Layers className="w-6 h-6 text-red-600" />,
  "Tailwind CSS": <Wrench className="w-6 h-6 text-sky-400" />,
  Git: <Monitor className="w-6 h-6 text-orange-500" />,
  "VS Code": <Monitor className="w-6 h-6 text-indigo-500" />,
  Bootstrap: <Wrench className="w-6 h-6 text-purple-600" />,
  "Material UI": <Wrench className="w-6 h-6 text-teal-500" />,
  Default: <Monitor className="w-6 h-6 text-gray-500" />
}

function SkillGroup({ title, skills }) {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-100">
        {title}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-900 backdrop-blur rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="mb-3">{iconMap[skill] || iconMap.Default}</div>
            <h4 className="font-medium text-slate-700 dark:text-slate-200">
              {skill}
            </h4>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white">
          Skills
        </h2>

        <div className="space-y-16">
          <SkillGroup title="Languages" skills={resumeData.skills.languages} />
          <SkillGroup
            title="Libraries & Frameworks"
            skills={resumeData.skills.libraries}
          />
          <SkillGroup title="Tools" skills={resumeData.skills.tools} />
        </div>
      </div>
    </section>
  )
}
