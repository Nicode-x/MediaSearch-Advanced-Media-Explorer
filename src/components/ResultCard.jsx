import React from "react";
import {useDispatch} from "react-redux"
import { addCollection,addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch=useDispatch();

    const addToCollection=function(item){
      dispatch(addCollection(item))
      dispatch(addedToast())

    }


  return (
    <div>
  <a
    href={item.src}
    target="_blank"
    rel="noopener noreferrer"
    className="
      group block
      rounded-2xl overflow-hidden
      bg-gradient-to-br from-[#0b0f19] via-[#0f172a] to-[#020617]
      border border-white/10
      shadow-[0_10px_40px_rgba(2,6,23,0.8)]
      hover:shadow-[0_20px_60px_rgba(99,102,241,0.35)]
      transition-all duration-500
    "
  >
    
    <div className="relative w-full h-56 overflow-hidden bg-black">
      {item.type === "photo" ? (
        <img
          src={item.thumbnail}
          alt={item.title}
          className="
            w-full h-full object-cover
            scale-105 group-hover:scale-115
            transition-transform duration-700 ease-out
          "
          loading="lazy"
        />
      ) : (
        <video
          src={item.preview}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
      )}

  
      {item.type === "video" && (
        <div className="
          absolute top-3 right-3
          px-3 py-1 text-xs font-medium
          rounded-full
          bg-black/70 backdrop-blur-md
          text-white
        ">
          ▶ Preview
        </div>
      )}

     
      <div className="
        absolute inset-0
        bg-gradient-to-t from-black/70 via-black/20 to-transparent
        opacity-0 group-hover:opacity-100
        transition-opacity duration-500
      " />
    </div>

   
    <div className="p-4">
      <h3 className="text-sm font-semibold text-white truncate">
        {item.title}
      </h3>
      <p className="text-xs text-slate-400 mt-1 capitalize">
        {item.type}
      </p>
    </div>
  </a>


  <button
    onClick={function () {
      addToCollection(item);
    }}
    className="
      mt-3 w-full
      rounded-xl px-4 py-2
      text-sm font-medium text-white
      bg-gradient-to-r from-indigo-500 to-sky-500
      hover:from-indigo-600 hover:to-sky-600
      hover:shadow-[0_10px_30px_rgba(99,102,241,0.45)]
      active:scale-95
      transition-all duration-300
    "
  >
    Save
  </button>
</div>
  );
};

export default ResultCard;