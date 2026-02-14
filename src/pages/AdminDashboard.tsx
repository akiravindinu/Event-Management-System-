import { useState } from 'react'
import { RefreshCw, Ticket, User, UserCheck, Calendar } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import {
  useClients,
  useAdmins,
  useBookings,
  useEvents
} from '../services/queries'
import { AdminUsers } from '../components/AdminUsers'
import { AdminBooking } from '../components/AdminBooking'
import AdminEvents from '../components/AdminEvents'

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'users' | 'admins' | 'bookings' | 'events'>('users')
  const queryClient = useQueryClient()

  const { data: userClients, isLoading: isUserLoading, error: userError } = useClients()
  const { data: adminClients, isLoading: isAdminLoading, error: adminError } = useAdmins()
  const { data: bookingClients, isLoading: isBookingLoading, error: bookingError } = useBookings()
  const { data: eventClients, isLoading: isEventLoading, error: eventError } = useEvents()

  const isLoading = isUserLoading || isAdminLoading || isBookingLoading || isEventLoading
  const error = userError || adminError || bookingError || eventError

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['clients'] })
    queryClient.invalidateQueries({ queryKey: ['admins'] })
    queryClient.invalidateQueries({ queryKey: ['bookings'] })
    queryClient.invalidateQueries({ queryKey: ['events'] })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-r from-indigo-50 via-white to-pink-50 rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <button
              onClick={handleRefresh}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-400"
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error?.message ?? String(error)}</p>
            </div>
          )}

          {/* ==== Navigation Tabs ==== */}
          <div className="mt-4 border-b border-gray-200">
            <nav className="-mb-px flex space-x-6">
              {[
                { key: 'users', label: 'Users', icon: User, count: userClients?.length || 0, color: 'from-green-400 to-teal-500' },
                { key: 'admins', label: 'Admins', icon: UserCheck, count: adminClients?.length || 0, color: 'from-pink-400 to-red-500' },
                { key: 'bookings', label: 'Bookings', icon: Ticket, count: bookingClients?.length || 0, color: 'from-yellow-400 to-orange-500' },
                { key: 'events', label: 'Events', icon: Calendar, count: eventClients?.length || 0, color: 'from-indigo-400 to-blue-500' }
              ].map(tab => {
                const Icon = tab.icon
                const isActive = activeTab === tab.key
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`whitespace-nowrap py-4 px-2 border-b-4 font-medium text-sm flex items-center transition-all duration-300
                      ${isActive
                        ? `border-transparent text-white bg-gradient-to-r ${tab.color} rounded-t-md shadow-md`
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.label} ({tab.count})
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* ==== Tab Content ==== */}
        <div className="p-6 min-h-[65vh] max-h-[65vh] overflow-y-auto">
          {activeTab === 'users' && <AdminUsers userClients={userClients ?? []} />}
          {activeTab === 'admins' && <AdminUsers userClients={adminClients ?? []} isAdmin={true} />}
          {activeTab === 'bookings' && <AdminBooking bookingClients={bookingClients ?? []} />}
          {activeTab === 'events' && <AdminEvents events={eventClients ?? []} />}
        </div>
      </div>
    </div>
  )
}
