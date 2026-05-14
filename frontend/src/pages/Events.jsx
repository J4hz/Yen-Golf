import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Calendar, MapPin, Users, Trophy } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import { api } from '@/api/axios'

const Events = () => {
  const [selectedTournament, setSelectedTournament] = useState(null)
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)

  const { data: tournaments, isLoading } = useQuery({
    queryKey: ['tournaments'],
    queryFn: () => api.get('/tournaments/').then(res => res.data),
  })

  const handleRegisterClick = (tournament) => {
    setSelectedTournament(tournament)
    setShowRegistrationModal(true)
  }

  const closeModal = () => {
    setShowRegistrationModal(false)
    setSelectedTournament(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1591270629969-0b1c1f8c8c4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="YEN Golf Tournaments"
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
              Golf Tournaments
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Join our competitive events and test your skills
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tournaments List */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Upcoming Tournaments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Register for our exciting golf events and competitions
            </p>
          </motion.div>

          {tournaments && tournaments.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {tournaments.map((tournament, index) => (
                <motion.div
                  key={tournament.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tournament.image_url || '/api/placeholder/600/320'}
                        alt={tournament.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      
                      {/* Tournament Badge */}
                      <div className="absolute top-4 right-4 bg-gold text-dark px-3 py-1 rounded-full text-sm font-bold">
                        KES {tournament.entry_fee.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                        {tournament.name}
                      </h3>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-600 text-sm">
                          <Calendar className="w-4 h-4 mr-2 text-primary" />
                          <span>
                            {new Date(tournament.date).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        
                        <div className="flex items-center text-gray-600 text-sm">
                          <MapPin className="w-4 h-4 mr-2 text-primary" />
                          <span>{tournament.location}</span>
                        </div>
                        
                        <div className="flex items-center text-gray-600 text-sm">
                          <Users className="w-4 h-4 mr-2 text-primary" />
                          <span>{tournament.current_participants}/{tournament.max_participants} Participants</span>
                        </div>
                        
                        <div className="flex items-center text-gray-600 text-sm">
                          <Trophy className="w-4 h-4 mr-2 text-primary" />
                          <span>{tournament.format}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-6 line-clamp-3">
                        {tournament.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          {tournament.registration_deadline && (
                            <span>
                              Registration closes: {new Date(tournament.registration_deadline).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        
                        <Button
                          variant="gold"
                          size="sm"
                          onClick={() => handleRegisterClick(tournament)}
                          disabled={tournament.is_full || tournament.registration_closed}
                        >
                          {tournament.is_full ? 'Full' : tournament.registration_closed ? 'Closed' : 'Register Now'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No tournaments available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      <Modal
        isOpen={showRegistrationModal}
        onClose={closeModal}
        title="Tournament Registration"
        size="lg"
      >
        {selectedTournament && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                {selectedTournament.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">
                    {new Date(selectedTournament.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{selectedTournament.location}</span>
                </div>
                <div>
                  <span className="text-gray-600">Format:</span>
                  <span className="font-medium">{selectedTournament.format}</span>
                </div>
                <div>
                  <span className="text-gray-600">Entry Fee:</span>
                  <span className="font-medium text-primary">KES {selectedTournament.entry_fee.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-6">
                Registration form would go here with M-Pesa payment integration
              </p>
              <Button variant="gold" size="lg">
                Proceed to Registration
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Events
