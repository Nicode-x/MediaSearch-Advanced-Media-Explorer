import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'
import { clearToast } from "../redux/features/collectionSlice"

const CollectionPage = () => {
  const dispatch = useDispatch()

  const ClearCollection = function () {
    dispatch(clearCollection())
    dispatch(clearToast())
  }

  const collection = useSelector((state) => state.collection.items)

  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-[#0b0f19] via-[#0f172a] to-[#020617]">


      <div className="flex items-center justify-between max-w-7xl mx-auto mb-8">
        <h1 className="text-2xl font-semibold text-white">
          Your Collection
        </h1>

        {collection.length > 0 && (
          <button
            onClick={ClearCollection}
            className="
              rounded-xl px-5 py-2
              text-sm font-medium text-white
              bg-gradient-to-r from-rose-500 to-red-600
              hover:from-rose-600 hover:to-red-700
              hover:shadow-[0_10px_30px_rgba(244,63,94,0.45)]
              active:scale-95
              transition-all duration-300
            "
          >
            Clear Collection
          </button>
        )}
      </div>


      {collection.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center mt-32">
          <p className="text-slate-400 text-lg">
            Your collection is empty
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Start saving images and videos you like ✨
          </p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {collection.map(function (item, idx) {
            return (
              <CollectionCard key={idx} item={item} />
            )
          })}
        </div>
      )}

    </div>
  )
}

export default CollectionPage