import SearchBar from "../components/SearchBar"
import Tabs from "../components/Tabs"
import ResultGrid from "../components/ResultGrid"
import { useSelector } from "react-redux"

const SearchPage = () => {
  const { query } = useSelector((store) => store.search)

  return (
    <div className="
      min-h-screen
      px-6 py-10
      bg-gradient-to-br from-[#0b0f19] via-[#0f172a] to-[#020617]
    ">
      
  
      <div className="max-w-3xl mx-auto">
        <SearchBar />
      </div>

     
      {query !== '' && (
        <div className="
          max-w-7xl mx-auto
          mt-10
          space-y-8
          animate-[fadeIn_0.4s_ease-out]
        ">
          <div className="flex justify-center">
            <Tabs />
          </div>

          <ResultGrid />
        </div>
      )}

     
      {query === '' && (
        <div className="text-center mt-24 text-slate-400">
          <p className="text-lg">Start searching to explore media ✨</p>
          <p className="text-sm text-slate-500 mt-2">
            Photos and videos will appear here
          </p>
        </div>
      )}

    </div>
  )
}

export default SearchPage