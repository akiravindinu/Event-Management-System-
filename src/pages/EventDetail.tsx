import { useState, useEffect, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSelectedItem } from '../store/slices/commonSlice'
import { fetchEventById } from '../services/eventService'

interface PackageItem {
  name: string
  price: number
  description?: string
}

interface AddOnItem {
  name: string
  price: number
  description?: string
}

interface EventItem {
  _id: string
  title: string
  description: string
  shortDescription?: string
  price: number
  originalPrice?: number
  location?: string
  image?: string
  packages?: PackageItem[]
  addOns?: AddOnItem[]
}

export function EventDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // --- STATE ---
  const [event, setEvent] = useState<EventItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedPackageIndex, setSelectedPackageIndex] = useState<number | null>(null)
  const [selectedAddOns, setSelectedAddOns] = useState<number[]>([])

  // --- FETCH EVENT ---
  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetchEventById(id)
      .then(data => setEvent(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  // --- RESET selections when event changes ---
  useEffect(() => {
    setSelectedPackageIndex(null)
    setSelectedAddOns([])
  }, [event])

  // --- CALCULATE TOTAL PRICE ---
  const totalPrice = useMemo(() => {
    if (!event) return 0
    const base = Number(event.price) || 0
    const packagePrice =
      selectedPackageIndex !== null && event.packages
        ? Number(event.packages[selectedPackageIndex]?.price) || 0
        : 0
    const addOnsPrice = selectedAddOns.reduce((sum, idx) => {
      const val = event.addOns?.[idx]?.price
      return sum + (Number(val) || 0)
    }, 0)
    return base + packagePrice + addOnsPrice
  }, [selectedPackageIndex, selectedAddOns, event])

  // --- TOGGLE ADD-ON ---
  const toggleAddOn = (idx: number) => {
    setSelectedAddOns(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    )
  }

  // --- HANDLE BOOK NOW ---
  const handleBookNow = () => {
    if (!event) return
    const selectedPackage =
      selectedPackageIndex !== null ? event.packages?.[selectedPackageIndex] : null
    const selectedAddOnsList = selectedAddOns.map(i => event.addOns?.[i]).filter(Boolean)

    dispatch(
      setSelectedItem({
        id: event._id,
        name: event.title,
        basePrice: event.price,
        selectedPackage,
        selectedAddOns: selectedAddOnsList,
        totalPrice,
      })
    )
    navigate('/bookingform')
  }

  // --- LOADING / ERROR STATES ---
  if (loading) return <div className="p-10 text-center text-gray-500">Loading event...</div>
  if (error) return <div className="p-10 text-center text-red-500">Error: {error}</div>
  if (!event) return <div className="p-10 text-center text-gray-500">Event not found</div>

  const discount = (() => {
    const op = Number(event.originalPrice)
    const p = Number(event.price)
    if (op && p && op > p) {
      return Math.round(((op - p) / op) * 100)
    }
    return 0
  })()

  // --- RENDER ---
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/events" className="inline-flex items-center text-yellow-600 hover:text-yellow-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Events
      </Link>

      {/* Event Hero */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-6">
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-96 object-cover"
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement
              el.onerror = null
              console.warn('Image failed to load:', el.src)
              el.src =
                'data:image/svg+xml;utf8,' +
                encodeURIComponent(
                  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="384"><rect width="100%" height="100%" fill="#f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="18">Image not available</text></svg>`
                )
            }}
          />
        )}
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
          {event.location && <p className="text-gray-600 mb-2">{event.location}</p>}
          {event.shortDescription && <p className="text-gray-500 mb-4">{event.shortDescription}</p>}
          <p className="text-gray-700 mb-4">{event.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-yellow-600">Rs. {Number(event.price) || 0}</span>
            {discount > 0 && (
              <>
                <span className="line-through text-gray-400">Rs. {Number(event.originalPrice) || Number(event.price) || 0}</span>
                <span className="text-green-600">-{discount}%</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Packages */}
      {event.packages && event.packages.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">Packages</h2>
          <ul className="space-y-2">
            {event.packages.map((pkg, idx) => (
              <li
                key={idx}
                className={`p-3 rounded-md border flex justify-between items-center cursor-pointer ${
                  selectedPackageIndex === idx ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-gray-50'
                }`}
                onClick={() => setSelectedPackageIndex(idx)}
              >
                <span className="font-medium">{pkg.name}</span>
                <span>Rs. {pkg.price}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Add-Ons */}
      {event.addOns && event.addOns.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">Add-Ons</h2>
          <ul className="space-y-2">
            {event.addOns.map((addon, idx) => (
              <li
                key={idx}
                className={`p-3 rounded-md border flex justify-between items-center cursor-pointer ${
                  selectedAddOns.includes(idx) ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-gray-50'
                }`}
                onClick={() => toggleAddOn(idx)}
              >
                <span className="font-medium">{addon.name}</span>
                <span>Rs. {addon.price}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Total & Book Now */}
      <div className="bg-white shadow rounded-lg p-6 flex justify-between items-center">
  <div className="text-xl font-bold">Total: Rs. {totalPrice}</div>
        <button
          onClick={handleBookNow}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          disabled={totalPrice === 0}
        >
          Book Now
        </button>
      </div>
    </div>
  )
}
