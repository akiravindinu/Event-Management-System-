import { Link, useLocation } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export function AuthHeader() {
  const location = useLocation()
  const isLogin = location.pathname === '/login'
  
  return (
    <div className="fixed top-0 left-0 right-0 bg-slate-900 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Sparkles className="h-8 w-8 text-amber-400 group-hover:text-amber-300 transition-colors" />
            <span className="text-xl font-bold text-white">Zenra-Events</span>
          </Link>
          
          {/* Action Link */}
          <div className="flex items-center space-x-4">
            <Link
              to={isLogin ? '/register' : '/login'}
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              {isLogin ? 'Create Account' : 'Sign In'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}