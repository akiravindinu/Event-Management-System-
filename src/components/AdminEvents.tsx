import { useState } from 'react'
import { Edit, Trash2, Plus, X } from 'lucide-react'
import { useCreateEvent, useUpdateEvent, useDeleteEvent } from '../services/queries'

interface PackageItem {
  name: string
  price: number
  description: string
}

interface AddOnItem {
  name: string
  price: number
  description: string
}

interface EventItem {
  id: string
  title: string
  description: string
  shortDescription?: string
  price: number
  originalPrice: number
  location?: string
  imageUrl?: string
  packages: PackageItem[]
  addOns: AddOnItem[]
}

interface AdminEventsProps {
  events: EventItem[]
}

export default function AdminEvents({ events }: AdminEventsProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState<FormData | null>(null)
  const [packages, setPackages] = useState<PackageItem[]>([])
  const [addOns, setAddOns] = useState<AddOnItem[]>([])
  const [packageForm, setPackageForm] = useState<PackageItem>({ name: '', price: 0, description: '' })
  const [addOnForm, setAddOnForm] = useState<AddOnItem>({ name: '', price: 0, description: '' })
  const [price, setPrice] = useState<number>(0)
  const [originalPrice, setOriginalPrice] = useState<number>(0)

  const createEvent = useCreateEvent()
  const updateEvent = useUpdateEvent()
  const deleteEvent = useDeleteEvent()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = formData || new FormData()
    fd.set('image', file) // set the file for Multer
    setFormData(fd)
  }

  const handleAddPackage = () => {
    if (!packageForm.name || packageForm.price <= 0) return
    setPackages(prev => [...prev, packageForm])
    setPackageForm({ name: '', price: 0, description: '' })
  }

  const handleAddAddOn = () => {
    if (!addOnForm.name || addOnForm.price <= 0) return
    setAddOns(prev => [...prev, addOnForm])
    setAddOnForm({ name: '', price: 0, description: '' })
  }

  const openModal = (event?: EventItem) => {
    if (event) {
      setSelectedEvent(event)
      setPrice(event.price)
      setOriginalPrice(event.originalPrice)
      setPackages(event.packages || [])
      setAddOns(event.addOns || [])
    } else {
      setSelectedEvent(null)
      setPrice(0)
      setOriginalPrice(0)
      setPackages([])
      setAddOns([])
    }
    setFormData(null)
    setShowModal(true)
  }

  const handleCreateOrUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = formData || new FormData()
    const form = e.currentTarget
    const title = (form.elements.namedItem('title') as HTMLInputElement).value
    const description = (form.elements.namedItem('description') as HTMLTextAreaElement).value
    const location = (form.elements.namedItem('location') as HTMLInputElement).value
    const shortDescription = (form.elements.namedItem('shortDescription') as HTMLInputElement).value

    if (!title || !description || !price) {
      alert('Please fill all required fields')
      return
    }

    // append all fields to FormData
    fd.set('title', title)
    fd.set('description', description)
    fd.set('price', String(price))
    fd.set('originalPrice', String(originalPrice || price))
    fd.set('location', location)
    fd.set('shortDescription', shortDescription)
    fd.set('packages', JSON.stringify(packages))
    fd.set('addOns', JSON.stringify(addOns))

    if (selectedEvent) {
      updateEvent.mutate({ id: selectedEvent.id, formData: fd })
    } else {
      createEvent.mutate(fd)
    }

    // Reset form
    setShowModal(false)
    setFormData(null)
    setPackages([])
    setAddOns([])
    setSelectedEvent(null)
    setPrice(0)
    setOriginalPrice(0)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) deleteEvent.mutate(id)
  }

  const discount = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Events</h2>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
        >
          <Plus className="w-5 h-5" /> Add Event
        </button>
      </div>

      {/* Event Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map(event => (
          <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
            {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />}
            <div className="p-4">
              <h3 className="text-lg font-semibold">{event.title}</h3>
              <p className="text-gray-500 text-sm">{event.location}</p>
              <p className="text-gray-700 mt-2 line-clamp-3">{event.description}</p>
              <div className="flex justify-between mt-3 items-center">
                <span className="font-bold text-yellow-600">Rs. {event.price}</span>
                {event.originalPrice > event.price && (
                  <span className="text-sm text-gray-400 line-through">Rs. {event.originalPrice}</span>
                )}
              </div>
              {event.originalPrice > event.price && (
                <div className="text-sm text-green-600 mt-1">
                  -{discount}% off
                </div>
              )}
              <div className="flex justify-end mt-4 gap-2">
                <button
                  onClick={() => openModal(event)}
                  className="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200"
                >
                  <Edit className="w-4 h-4 text-yellow-600" />
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="p-2 rounded-full bg-red-100 hover:bg-red-200"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex justify-center items-start overflow-y-auto bg-black/50 pt-10 pb-10">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-6 relative overflow-y-auto max-h-[90vh] animate-fadeIn">
            <button
              className="absolute top-4 right-4 p-2 hover:bg-gray-200 rounded-full"
              onClick={() => setShowModal(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-4">{selectedEvent ? 'Edit Event' : 'Add Event'}</h2>

            <form onSubmit={handleCreateOrUpdate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Title"
                  name="title"
                  defaultValue={selectedEvent?.title}
                  className="border rounded px-3 py-2"
                  required
                />
                <input
                  placeholder="Price"
                  type="number"
                  value={price}
                  onChange={e => setPrice(Number(e.target.value))}
                  className="border rounded px-3 py-2"
                  required
                />
                <input
                  placeholder="Original Price"
                  type="number"
                  value={originalPrice}
                  onChange={e => setOriginalPrice(Number(e.target.value))}
                  className="border rounded px-3 py-2"
                />
                <div className="col-span-2">
                  <label className="text-sm text-gray-500">Discount: {discount}%</label>
                </div>
                <input
                  placeholder="Location"
                  name="location"
                  defaultValue={selectedEvent?.location}
                  className="border rounded px-3 py-2"
                />
                <input
                  placeholder="Short Description"
                  name="shortDescription"
                  defaultValue={selectedEvent?.shortDescription}
                  className="border rounded px-3 py-2"
                />
                <textarea
                  placeholder="Description"
                  name="description"
                  defaultValue={selectedEvent?.description}
                  className="border rounded px-3 py-2 col-span-2"
                  required
                />
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </div>

              {/* Packages */}
              <div className="mt-4 space-y-3">
                <h3 className="font-semibold">Packages</h3>
                <div className="flex gap-2">
                  <input
                    placeholder="Name"
                    value={packageForm.name}
                    onChange={e => setPackageForm({ ...packageForm, name: e.target.value })}
                    className="border rounded px-2 py-1"
                  />
                  <input
                    placeholder="Price"
                    type="number"
                    value={packageForm.price}
                    onChange={e => setPackageForm({ ...packageForm, price: Number(e.target.value) })}
                    className="border rounded px-2 py-1"
                  />
                  <input
                    placeholder="Description"
                    value={packageForm.description}
                    onChange={e => setPackageForm({ ...packageForm, description: e.target.value })}
                    className="border rounded px-2 py-1"
                  />
                  <button type="button" onClick={handleAddPackage} className="bg-yellow-500 px-2 rounded text-white">Add</button>
                </div>
                <ul>
                  {packages.map((pkg, idx) => (
                    <li key={idx} className="flex justify-between border p-1 mb-1 rounded">
                      <span>{pkg.name} - ${pkg.price}</span>
                      <button type="button" onClick={() => setPackages(prev => prev.filter((_, i) => i !== idx))}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Add-Ons */}
                <h3 className="font-semibold mt-3">Add-Ons</h3>
                <div className="flex gap-2">
                  <input
                    placeholder="Name"
                    value={addOnForm.name}
                    onChange={e => setAddOnForm({ ...addOnForm, name: e.target.value })}
                    className="border rounded px-2 py-1"
                  />
                  <input
                    placeholder="Price"
                    type="number"
                    value={addOnForm.price}
                    onChange={e => setAddOnForm({ ...addOnForm, price: Number(e.target.value) })}
                    className="border rounded px-2 py-1"
                  />
                  <input
                    placeholder="Description"
                    value={addOnForm.description}
                    onChange={e => setAddOnForm({ ...addOnForm, description: e.target.value })}
                    className="border rounded px-2 py-1"
                  />
                  <button type="button" onClick={handleAddAddOn} className="bg-yellow-500 px-2 rounded text-white">Add</button>
                </div>
                <ul>
                  {addOns.map((addon, idx) => (
                    <li key={idx} className="flex justify-between border p-1 mb-1 rounded">
                      <span>{addon.name} - ${addon.price}</span>
                      <button type="button" onClick={() => setAddOns(prev => prev.filter((_, i) => i !== idx))}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Buttons */}
              <div className="mt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">{selectedEvent ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
