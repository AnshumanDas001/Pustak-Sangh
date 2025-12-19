import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import getBaseUrl from '../../utils/baseURL'
import DonationCard from '../../components/DonationCard'
import PageFade from '../../components/PageFade'

const Home = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    async function run() {
      setLoading(true)
      setError('')
      try {
        const { data } = await axios.get(`${getBaseUrl()}/api/donations/recent`, { params: { limit: 12 } })
        if (mounted) setItems(data)
      } catch (e) {
        if (mounted) setError(e?.response?.data?.message || 'Failed to load')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    run()
    return () => { mounted = false }
  }, [])

  return (
    <PageFade>
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 text-white p-8 md:p-12 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">Give books a second life. Find free books near you.</h1>
          <p className="mt-3 text-white/90">List the books you wont read again, or discover donations in your neighborhood.</p>
          <div className="mt-5 flex gap-3">
            <Link to="/donate" className="px-4 py-2 rounded bg-white text-indigo-700 font-medium">Donate a book</Link>
            <Link to="/nearby" className="px-4 py-2 rounded bg-indigo-900/40 ring-1 ring-white/40">Find nearby</Link>
          </div>
        </div>
        <div className="flex-1 hidden md:block">
          <div className="aspect-video rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
            <span className="opacity-80">Share. Discover. Read.</span>
          </div>
        </div>
      </section>

      {/* Recent donations */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent donations</h2>
          <Link to="/nearby" className="text-sm text-indigo-600">Browse all</Link>
        </div>

        {loading && <div className="text-sm text-gray-600">Loading...</div>}
        {error && <div className="text-sm text-red-600">{error}</div>}

        {!loading && !error && (
          items.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {items.map(item => (
                <DonationCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded border p-6 text-sm text-gray-600">No donations yet. Be the first to <Link to="/donate" className="underline">donate a book</Link>.</div>
          )
        )}
      </section>
    </div>
    </PageFade>
  )
}

export default Home
