import { Hero } from '../components/Hero'
import { MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

interface FeedbackItem {
  id: string
  name: string
  message: string
  type: string
  createdAt: Date
}

const dummyFeedbacks: FeedbackItem[] = [
  {
    id: '1',
    name: 'Shan Singh',
    message: 'Zenra-Events made our corporate event seamless and stress-free. Highly recommend!',
    type: 'positive',
    createdAt: new Date('2025-01-12'),
  },
  {
    id: '2',
    name: 'Pathum Nissanka',
    message: 'The ticketing system was smooth, and I loved the live updates during the concert!',
    type: 'positive',
    createdAt: new Date('2025-02-08'),
  },
  {
    id: '3',
    name: 'Alex Devidson',
    message: 'Amazing platform! Organizing our community festival was so much easier this year.',
    type: 'positive',
    createdAt: new Date('2025-03-20'),
  },
]

export function Home() {
  const feedbacks = dummyFeedbacks

  return (
    <>
      <Hero />

      {/* ==== Feedback Section ==== */}
      <div className="relative bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-20 overflow-hidden">
        {/* Decorative gradient circles */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 blur-3xl rounded-full -translate-x-20 -translate-y-20" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-20 blur-3xl rounded-full translate-x-20 translate-y-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <MessageSquare className="h-8 w-8 text-purple-500" />
              <h2 className="text-3xl font-bold text-gray-900">
                What People Say About Zenra-Events
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from our users about how Zenra-Events transformed their event experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {feedbacks.map((feedback, index) => (
              <motion.div
                key={feedback.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-t-2xl" />
                <p className="text-gray-700 mb-5 italic leading-relaxed">
                  “{feedback.message}”
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-900">{feedback.name}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
