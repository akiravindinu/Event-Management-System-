import { Link } from 'react-router-dom'
import { CalendarDays, Ticket, Users, Globe, Mail, Phone, MapPin, Lightbulb } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* About Zenra-Events */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <CalendarDays className="h-6 w-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">About Zenra-Events</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              A modern event management platform that simplifies planning, ticketing, and attendee engagement.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Ticket className="h-6 w-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            </div>
            <ul className="space-y-2">
              {["Upcoming Events", "For Organizers", "Get Tickets", "Support"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Community</h3>
            </div>
            <ul className="space-y-2">
              {["Partners", "Blog & Updates", "FAQs"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/admin/login" className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-6 w-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-slate-400 hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                <Mail className="h-4 w-4 text-amber-400 flex-shrink-0" />
                <span>support@zenra-events.com</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-400 hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                <Phone className="h-4 w-4 text-amber-400 flex-shrink-0" />
                <span>+94 11 098 0982</span>
              </li>
              <li className="flex items-start space-x-2 text-slate-400 hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                <MapPin className="h-4 w-4 text-amber-400 flex-shrink-0 mt-1" />
                <span>SLIIT, Malabe<br />Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500">
              © {currentYear} Zenra-Events. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0 text-slate-400">
              <span>Making every event unforgettable with</span>
              <Lightbulb className="h-4 w-4 text-amber-400 animate-pulse" />
              <span className="font-medium text-white">Zenra-Events</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
