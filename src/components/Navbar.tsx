import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, LogOut, Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'text-amber-500 font-semibold'
      : 'text-slate-700 hover:text-amber-500'
  }

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50 border-b border-slate-200 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <Sparkles className="h-6 w-6 text-amber-500 group-hover:text-amber-600 transition-colors duration-200" />
                <div className="absolute inset-0 bg-amber-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-200" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                Zenra<span className="text-amber-500">Events</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAuthPage && (
              <>
                <Link to="/" className={`${isActive('/')} transition-colors duration-200`}>
                  Home
                </Link>
                <Link to="/events" className={`${isActive('/events')} transition-colors duration-200`}>
                  Events
                </Link>
                <Link to="/mybookings" className={`${isActive('/mybookings')} transition-colors duration-200`}>
                  My Bookings
                </Link>
              </>
            )}
            {!isAuthenticated ? (
              <div className="flex items-center space-x-3 ml-4">
                <Link 
                  to="/login" 
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-200"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                onClick={logout}
                className="px-4 py-2 text-slate-700 hover:text-amber-500 hover:bg-slate-50 rounded-lg flex items-center space-x-2 transition-all duration-200 font-medium ml-4"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 text-slate-700 hover:text-amber-500 hover:bg-slate-50 rounded-lg transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-200">
            <div className="px-2 pt-3 pb-4 space-y-1 bg-slate-50">
              {!isAuthPage && (
                <>
                  <Link 
                    to="/" 
                    className={`block px-4 py-2.5 rounded-lg ${isActive('/')} transition-all duration-200`}
                    onClick={toggleMenu}
                  >
                    Home
                  </Link>
                  <Link 
                    to="/events" 
                    className={`block px-4 py-2.5 rounded-lg ${isActive('/events')} transition-all duration-200`}
                    onClick={toggleMenu}
                  >
                    Events
                  </Link>
                  <Link 
                    to="/mybookings" 
                    className={`block px-4 py-2.5 rounded-lg ${isActive('/mybookings')} transition-all duration-200`}
                    onClick={toggleMenu}
                  >
                    My Bookings
                  </Link>
                </>
              )}
              {!isAuthenticated ? (
                <div className="pt-3 space-y-2 border-t border-slate-200 mt-2">
                  <Link 
                    to="/login" 
                    className="block px-4 py-2.5 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-white transition-all duration-200 font-medium text-center"
                    onClick={toggleMenu}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/register" 
                    className="block px-4 py-2.5 rounded-lg text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 font-semibold text-center shadow-sm hover:shadow-md transition-all duration-200"
                    onClick={toggleMenu}
                  >
                    Sign Up
                  </Link>
                </div>
              ) : (
                <div className="pt-3 border-t border-slate-200 mt-2">
                  <button
                    onClick={() => {
                      logout()
                      toggleMenu()
                    }}
                    className="block px-4 py-2.5 rounded-lg text-slate-700 hover:text-amber-500 hover:bg-white w-full text-left flex items-center space-x-2 transition-all duration-200 font-medium"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}