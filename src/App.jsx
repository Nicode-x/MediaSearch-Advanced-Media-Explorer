import CollectionPage from './pages/CollectionPage'
import SearchPage from './pages/SearchPage'
import { Routes, Route } from 'react-router-dom'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div className="
      min-h-screen
      bg-gradient-to-br from-[#0b0f19] via-[#0f172a] to-[#020617]
      text-white
    ">
  
      <Navbar />

   
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/search"
          element={
            <main className="max-w-7xl mx-auto px-6 py-10">
              <SearchPage />
            </main>
          }
        />
        <Route
          path="/collection"
          element={
            <main className="max-w-7xl mx-auto px-6 py-10">
              <CollectionPage />
            </main>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

    
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </div>
  )
}

export default App