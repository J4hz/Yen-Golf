import { motion } from 'framer-motion'
import { Calendar, Users, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const CohortsGrid = ({ cohorts }) => {
  if (!cohorts || cohorts.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cohorts.map((cohort, index) => (
        <motion.div
          key={cohort.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Link
            to={`/cohorts/${cohort.id}`}
            className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            {/* Cohort Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={cohort.thumbnail_url || '/api/placeholder/400/240'}
                alt={`Cohort ${cohort.cohort_number} - ${cohort.location}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Cohort Number Badge */}
              <div className="absolute top-4 left-4 bg-gold text-dark px-4 py-2 rounded-full font-bold">
                Cohort {cohort.cohort_number}
              </div>
            </div>

            {/* Cohort Details */}
            <div className="p-6">
              <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-200">
                {cohort.location}
              </h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-primary" />
                  <span>
                    {new Date(cohort.start_date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-primary" />
                  <span>{cohort.location}</span>
                </div>
                
                <div className="flex items-center text-gray-600 text-sm">
                  <Users className="w-4 h-4 mr-2 text-primary" />
                  <span>{cohort.number_of_participants} Participants</span>
                </div>
              </div>

              {cohort.description && (
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {cohort.description}
                </p>
              )}

              <div className="flex items-center justify-between">
                <span className="text-primary font-medium text-sm">
                  View Photos
                </span>
                <svg 
                  className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}

export default CohortsGrid
