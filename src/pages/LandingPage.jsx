import React from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <section className="
      relative min-h-[calc(100vh-80px)]
      flex items-center justify-center
      overflow-hidden
      bg-gradient-to-br from-[#0b0f19] via-[#0f172a] to-[#020617]
    ">
      
  
      <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] bg-indigo-500/15 rounded-full blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-sky-500/15 rounded-full blur-[120px] animate-[pulse_7s_ease-in-out_infinite]" />

   
      <div className="
        relative w-full max-w-3xl
        px-10 py-24 text-center
        backdrop-blur-2xl
        bg-white/[0.04]
        border border-white/10
        rounded-3xl
        shadow-[0_0_120px_rgba(99,102,241,0.18)]
      ">
        
   
        <div className="
          mx-auto mb-10
          h-[3px] w-24
          rounded-full
          bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-400
        " />

    
        <h1 className="
          text-4xl md:text-6xl
          font-bold tracking-tight
          text-white
          mb-8 leading-tight
        ">
          Welcome to{" "}
          <span className="
            bg-gradient-to-r from-indigo-400 to-sky-400
            bg-clip-text text-transparent
          ">
            MediaSearch
          </span>
        </h1>

       
        <p className="
          mx-auto max-w-xl
          text-base md:text-lg
          text-slate-300
          leading-relaxed
          mb-16
        ">
          Search stunning images and videos or curate your personal collection —
          all inside a calm, distraction-free creative space.
        </p>

      
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          
          <Link
            to="/search"
            className="
              group relative
              px-10 py-4
              rounded-xl
              bg-gradient-to-r from-indigo-500 to-sky-500
              text-white font-semibold
              transition-all duration-300
              hover:scale-[1.04]
              hover:shadow-[0_15px_50px_rgba(99,102,241,0.55)]
              focus:outline-none
            "
          >
            <span className="
              absolute inset-0 rounded-xl
              bg-white/20
              opacity-0 group-hover:opacity-100
              transition
            " />
            <span className="relative">Start Searching</span>
          </Link>

          <Link
            to="/collection"
            className="
              px-10 py-4
              rounded-xl
              border border-white/20
              text-slate-200 font-semibold
              backdrop-blur-md
              transition-all duration-300
              hover:bg-white/10
              hover:text-white
              hover:scale-[1.04]
              focus:outline-none
            "
          >
            View Collection
          </Link>

        </div>

      </div>
    </section>
  )
}

export default LandingPage