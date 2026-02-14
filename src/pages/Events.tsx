import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchEvents } from '../services/eventService'

type EventItem = {
  _id: string
  title: string
  shortDescription?: string
  price: number
  originalPrice?: number
  image?: string 
  category?: string
}

export function Events() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [filteredEvents, setFilteredEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchEvents()
      .then(data => {
        if (mounted) {
          // eventService already normalizes image URLs
          setEvents(data)
          setFilteredEvents(data)
        }
      })
      .catch(err => { if (mounted) setError(err.message) })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let filtered = events
    if (search) {
      filtered = filtered.filter(ev => ev.title.toLowerCase().includes(search.toLowerCase()))
    }
    if (category !== 'All') {
      filtered = filtered.filter(ev => ev.category === category)
    }
    setFilteredEvents(filtered)
  }, [search, category, events])

  if (loading) return <div className="p-6 text-center">Loading events...</div>
  if (error) return <div className="p-6 text-center text-red-600">Error: {error}</div>

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-yellow-500 text-white py-16 px-6 text-center rounded-b-3xl">
        <h1 className="text-4xl font-bold mb-2">Discover Amazing Events</h1>
        <p className="text-lg max-w-xl mx-auto">Find events near you or online, explore packages, and enjoy exclusive discounts.</p>
      </section>

      {/* Search & Filter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full md:w-1/2 border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full md:w-1/4 border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Music">Music</option>
            <option value="Sports">Sports</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.length === 0 && (
            <div className="col-span-full text-center text-gray-500">No events found.</div>
          )}
          {filteredEvents.map(ev => {
            const discount = ev.originalPrice && ev.originalPrice > ev.price
              ? Math.round(((ev.originalPrice - ev.price) / ev.originalPrice) * 100)
              : 0
            return (
              <Link to={`/events/${ev._id}`} key={ev._id}>
                <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-1 duration-300">
                  {ev.image && (
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        // Show a subtle placeholder if image fails
                        const el = e.currentTarget as HTMLImageElement
                        el.onerror = null
                        console.warn('Image failed to load:', el.src)
                        el.src =
                          'data:image/svg+xml;utf8,' +
                          encodeURIComponent(
                            `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="100%" height="100%" fill="#f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="14">Image not available</text></svg>`
                          )
                      }}
                    />
                  )}
                  <div className="p-4">
                    <h3 className="text-lg font-semibold">{ev.title}</h3>
                    {ev.shortDescription && <p className="text-gray-600 mt-1 line-clamp-2">{ev.shortDescription}</p>}
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xl font-bold text-yellow-600">Rs. {ev.price}</span>
                      {discount > 0 && (
                        <span className="text-sm text-gray-400 line-through">Rs. {ev.originalPrice}</span>
                      )}
                    </div>
                    {discount > 0 && <div className="text-sm text-green-600 mt-1">-{discount}% off</div>}
                    {ev.category && <div className="mt-2 inline-block bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded">{ev.category}</div>}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
