import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="
        relative flex items-center
        max-w-2xl mx-auto
        rounded-2xl
        bg-[#020617]/80
        backdrop-blur-xl
        border border-white/10
        px-5 py-3
        shadow-[0_10px_40px_rgba(2,6,23,0.9)]
        focus-within:shadow-[0_20px_60px_rgba(99,102,241,0.35)]
        transition-all duration-300
      "
    >

      <div className="
        absolute inset-0 rounded-2xl
        bg-gradient-to-r from-indigo-500/30 to-sky-500/30
        opacity-0 focus-within:opacity-100
        blur-md
        transition-opacity duration-300
        pointer-events-none
      " />

      <input
        required
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search images & videos"
        className="
          relative z-10
          w-full bg-transparent
          px-4 py-2
          text-sm text-white
          placeholder-slate-400
          focus:outline-none
        "
      />

      <button
        type="submit"
        className="
          relative z-10
          ml-3
          flex items-center justify-center
          h-10 w-10
          rounded-xl
          bg-gradient-to-r from-indigo-500 to-sky-500
          text-white
          hover:from-indigo-600 hover:to-sky-600
          active:scale-95
          transition-all duration-200
        "
        aria-label="Search"
      >
        🔍
      </button>
    </form>
  );
};

export default SearchBar;