import React from "react"
import { FiSun, FiMoon } from "react-icons/fi"

export default function Nav({ dark, setDark }) {
  const links = ["about", "skills", "experience", "projects", "contact"]

  return (
    <header className="fixed w-full z-50 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 border-b border-slate-200/40 dark:border-slate-700/40 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="#about"
          className="font-bold text-lg text-slate-800 dark:text-slate-100 tracking-wide hover:text-primary transition"
        >
          Aadarsh Kumar Singh
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {links.map((l) => (
            <a
              key={l}
              href={"#" + l}
              className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium transition"
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}

          {/* Dark mode toggle */}
          <button
            aria-label="Toggle dark mode"
            onClick={() => {
              setDark(!dark)
              localStorage.setItem("dark", String(!dark))
            }}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            {dark ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-slate-600" />}
          </button>
        </nav>

        {/* Mobile dark mode toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button
            aria-label="Toggle dark mode"
            onClick={() => {
              setDark(!dark)
              localStorage.setItem("dark", String(!dark))
            }}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            {dark ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  )
}
