import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Calendar, Users, MapPin, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import { api } from '@/api/axios'

const CohortDetail = () => {
  const { id } = useParams()
  
  const { data: cohort, isLoading } = useQuery({
    queryKey: ['cohort', id],
    queryFn: () => api.get(`/past-cohorts/${id}`).then(res => res.data),
    enabled: !!id
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!cohort) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Cohort Not Found</h1>
          <p className="text-gray-600 mb-6">The cohort you're looking for doesn't exist.</p>
          <Link to="/cohorts">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cohorts
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src={cohort.thumbnail_url || '/api/placeholder/1920/400'}
            alt={`Cohort ${cohort.cohort_number}`}
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-shadow"
            >
              Cohort {cohort.cohort_number}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              {cohort.location}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Cohort Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                  About This Cohort
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {cohort.description || 'An amazing cohort training program at YEN Golf, bringing together golf enthusiasts for an intensive learning experience.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Schedule</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-5 h-5 mr-2 text-primary" />
                        <span>
                          {new Date(cohort.start_date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })} - {new Date(cohort.end_date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <MapPin className="w-5 h-5 mr-2 text-primary" />
                        <span>{cohort.location}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Participants</h3>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-5 h-5 mr-2 text-primary" />
                      <span>{cohort.number_of_participants} golf enthusiasts participated in this cohort</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                {/* CTA Card */}
                <div className="bg-primary text-white rounded-xl p-6">
                  <h3 className="text-xl font-playfair font-semibold mb-4">
                    Join Next Cohort
                  </h3>
                  <p className="mb-6 opacity-90">
                    Be part of our upcoming training program
                  </p>
                  <Link to="/cohort-signup">
                    <Button variant="secondary" className="w-full bg-white text-primary hover:bg-gray-100">
                      Sign Up Now
                    </Button>
                  </Link>
                </div>

                {/* Quick Info */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Info
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-600 text-sm">Cohort Number:</span>
                      <div className="font-semibold text-primary">#{cohort.cohort_number}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 text-sm">Duration:</span>
                      <div className="font-semibold">Weekend Program</div>
                    </div>
                    <div>
                      <span className="text-gray-600 text-sm">Skill Level:</span>
                      <div className="font-semibold">All Levels</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Cohort Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Moments from our training sessions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="aspect-video bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={`https://picsum.photos/400/300?random=${index}`}
                  alt={`Cohort ${cohort.cohort_number} photo ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CohortDetail
