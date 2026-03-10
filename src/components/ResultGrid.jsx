import React, { useEffect } from 'react'
import { fetchPhotos, fetchVideos } from '../api/mediaApi'
import {
  setLoading,
  setError,
  setResults,
} from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch()
  const { query, activeTab, results, loading, error } =
    useSelector((store) => store.search)

  const getData = async () => {
    try {
      dispatch(setLoading())
      let data = []

      if (activeTab === 'photos') {
        const response = await fetchPhotos(query)

        if (!response.results || response.results.length === 0) {
          throw new Error('No images found')
        }

        data = response.results.map((item) => ({
          id: item.id,
          type: 'photo',
          title: item.alt_description || 'Photo',
          thumbnail: item.urls.small,
          src: item.urls.full,
        }))
      }

      if (activeTab === 'videos') {
        const response = await fetchVideos(query)

        if (!response.videos || response.videos.length === 0) {
          throw new Error('No videos found')
        }

        data = response.videos.map((item) => ({
          id: item.id,
          type: 'video',
          title: item.user.name || 'Video',
          thumbnail: item.image,
          preview:
            item.video_files?.[1]?.link ||
            item.video_files?.[0]?.link,
          src: item.url,
        }))
      }

      return data
    } catch (error) {
      dispatch(setError(error.message))
    }
  }

  useEffect(() => {
    if (!query) return

    const loadData = async () => {
      const data = await getData()
      dispatch(setResults(data))
    }

    loadData()
  }, [query, activeTab])



  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="text-slate-400 text-sm animate-pulse">
          Fetching {activeTab}…
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-24">
        <p className="text-slate-300 text-lg">
          Nothing found 😕
        </p>
        <p className="text-slate-500 text-sm mt-2">
          Try a different keyword or switch tabs
        </p>
      </div>
    )
  }

  if (results.length === 0) {
    return null
  }



  return (
    <div className="
      grid grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-6
    ">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default ResultGrid