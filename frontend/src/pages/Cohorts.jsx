import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Calendar, Users, MapPin } from 'lucide-react'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Cohorts = () => {
  // Mock data for testing without API
  const cohorts = [
    {
      id: 1,
      cohort_number: 100,
      location: "Windsor Golf Hotel",
      start_date: "2024-01-06",
      end_date: "2024-01-07",
      number_of_participants: 24,
      description: "Excellent weekend training with enthusiastic participants.",
      thumbnail_url: "/api/placeholder/400/240"
    },
    {
      id: 2,
      cohort_number: 99,
      location: "Golf Park Kenya",
      start_date: "2023-12-16",
      end_date: "2023-12-17",
      number_of_participants: 18,
      description: "Great turnout for our affordable weekend program.",
      thumbnail_url: "/api/placeholder/400/240"
    },
    {
      id: 3,
      cohort_number: 98,
      location: "Windsor Golf Hotel",
      start_date: "2023-11-18",
      end_date: "2023-11-19",
      number_of_participants: 22,
      description: "Perfect weather and great progress from all participants.",
      thumbnail_url: "/api/placeholder/400/240"
    }
  ]
  const isLoading = false

  // Original API call (commented out for testing)
  /*
  const { data: cohorts, isLoading } = useQuery({
    queryKey: ['past-cohorts'],
    queryFn: () => api.get('/past-cohorts/').then(res => res.data),
  })
  */

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Past Cohorts
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our successful training programs and see the journey of our participants
          </p>
        </motion.div>

        {cohorts && cohorts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cohorts.map((cohort, index) => (
              <motion.div
                key={cohort.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={cohort.thumbnail_url || '/api/placeholder/400/240'}
                      alt={`Cohort ${cohort.cohort_number} - ${cohort.location}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 left-4 bg-gold text-dark px-4 py-2 rounded-full font-bold">
                      Cohort {cohort.cohort_number}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-200">
                      {cohort.location}
                    </h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {new Date(cohort.start_date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        {cohort.location}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Users className="w-4 h-4 mr-2 text-primary" />
                        {cohort.number_of_participants} Participants
                      </div>
                    </div>
                    {cohort.description && (
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {cohort.description}
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No cohorts available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cohorts
