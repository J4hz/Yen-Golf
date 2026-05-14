import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Calendar, Users, Star } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Tours = () => {
  const tours = [
    {
      id: 1,
      title: "Windsor Golf Hotel Tour",
      description: "Experience our premium training facility at Windsor Golf Hotel with guided tours and demonstration sessions.",
      location: "Windsor Golf Hotel, Nairobi",
      duration: "2 hours",
      price: "Free",
      image: "https://images.unsplash.com/photo-1535131684832-9219178c7c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Facility tour", "Training demonstration", "Q&A session", "Equipment showcase"]
    },
    {
      id: 2,
      title: "Golf Park Kenya Experience",
      description: "Discover our affordable training facility at Golf Park Kenya and learn about our weekend programs.",
      location: "Golf Park Kenya, Nairobi",
      duration: "1.5 hours",
      price: "Free",
      image: "https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Facility overview", "Program introduction", "Meet instructors", "Trial session"]
    },
    {
      id: 3,
      title: "Virtual Golf Tour",
      description: "Can't visit in person? Take a virtual tour of our facilities and learn about our programs online.",
      location: "Online",
      duration: "30 minutes",
      price: "Free",
      image: "https://images.unsplash.com/photo-1611270629969-0b1c1f8c8c4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Virtual facility tour", "Program overview", "Live Q&A", "Registration assistance"]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="YEN Golf Tours"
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
              Facility Tours
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Visit our world-class golf training facilities
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tours Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Discover YEN Golf Facilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us for a guided tour of our premier golf training locations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 bg-gold text-dark px-3 py-1 rounded-full text-sm font-bold">
                      {tour.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                      {tour.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {tour.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        {tour.location}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {tour.duration}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">What's Included:</h4>
                      <ul className="space-y-1">
                        {tour.features.map((feature, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-center">
                            <Star className="w-3 h-3 mr-2 text-primary fill-current" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button variant="gold" size="sm" className="w-full">
                      Book Tour
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Information */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                Tour Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">What to Expect</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Guided tour of our training facilities
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Meet our professional instructors
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Learn about our training programs
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Q&A session with our team
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Tours available Monday - Saturday
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span
                      > Advance booking required
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Group tours available (up to 10 people)
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Comfortable walking shoes recommended
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="primary" size="lg">
                  Schedule Your Tour
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Tours
