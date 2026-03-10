import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="
      sticky top-0 z-50 w-full
      bg-gradient-to-r from-[#0b0f19] via-[#0f172a] to-[#020617]
      backdrop-blur-xl
      border-b border-white/10
      shadow-[0_8px_40px_rgba(15,23,42,0.9)]
    ">

      <div className="
        absolute inset-0 pointer-events-none
        bg-gradient-to-r from-indigo-500/10 via-sky-500/5 to-indigo-500/10
      " />

      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


        <Link to="/">
          <h2 className="
            text-xl font-semibold tracking-tight
            transition-opacity duration-200 hover:opacity-90
          ">
            <span className="bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
              Media
            </span>
            <span className="text-white">Search</span>
          </h2>
        </Link>


        <div className="flex items-center gap-8">
          
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `
              relative text-sm font-medium
              transition-all duration-300
              ${isActive
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200'}
              `
            }
          >
            <span className="relative z-10">Search</span>

    
            <span className="
              absolute inset-0 rounded-lg
              bg-white/5 opacity-0
              hover:opacity-100
              transition-opacity duration-300
            " />
          </NavLink>

          <NavLink
            to="/collection"
            className={({ isActive }) =>
              `
              relative text-sm font-medium
              transition-all duration-300
              ${isActive
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200'}
              `
            }
          >
            <span className="relative z-10">Collection</span>

            <span className="
              absolute inset-0 rounded-lg
              bg-white/5 opacity-0
              hover:opacity-100
              transition-opacity duration-300
            " />
          </NavLink>

        </div>
      </div>
    </nav>
  )
}

export default Navbar