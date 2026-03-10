import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice';

const Tabs = () => {
    const tabs=['photos','videos']
    const dispatch=useDispatch();
    const activeTab=useSelector((state)=>state.search.activeTab)
  return (
    <div className="
  flex gap-2 p-1
  rounded-full
  bg-gradient-to-r from-[#0b0f19] via-[#0f172a] to-[#020617]
  border border-white/10
  shadow-[0_6px_30px_rgba(2,6,23,0.7)]
  w-fit
">
  {tabs.map(function (elem, idx) {
    return (
      <button
        key={idx}
        className={`
          px-5 py-2 rounded-full text-sm font-medium
          transition-all duration-300
          ${
            activeTab == elem
              ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-lg scale-105'
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }
        `}
        onClick={function () {
          dispatch(setActiveTabs(elem))
        }}
      >
        {elem}
      </button>
    )
  })}
</div>
  )
}

export default Tabs