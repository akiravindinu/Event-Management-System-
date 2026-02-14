import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export function AuthFooter() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-slate-900 mt-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col items-center space-y-6">
                    {/* Brand */}
                    <div className="flex items-center space-x-2 group">
                        <Sparkles className="h-6 w-6 text-amber-400 group-hover:text-amber-300 transition-colors" />
                        <span className="text-xl font-bold text-white">Zenra-Events</span>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                        <Link 
                            to="/login" 
                            className="text-slate-300 hover:text-amber-400 transition-colors duration-200 font-medium"
                        >
                            User Login
                        </Link>
                        <span className="text-slate-700">•</span>
                        <Link 
                            to="/admin/login" 
                            className="text-slate-300 hover:text-amber-400 transition-colors duration-200 font-medium"
                        >
                            Admin Login
                        </Link>
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-slate-500">
                        © {currentYear} Zenra-Events. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}