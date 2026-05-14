import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Star, Quote } from 'lucide-react'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Testimonials = () => {
  const { data: testimonials, isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: () => api.get('/testimonials/').then(res => res.data),
  })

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
            src="https://images.unsplash.com/photo-1593115044863-aa18c31c8d47?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Testimonials"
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
              Testimonials
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              What our participants say about YEN Golf
            </motion.p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mr-4">
                      <Quote className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-gold fill-current"
                        />
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-gray-600 mb-6 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <img
                      src={testimonial.photo_url || '/api/placeholder/60/60'}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      {testimonial.company && (
                        <div className="text-gray-600 text-sm">
                          {testimonial.company}
                        </div>
                      )}
                      {testimonial.cohort_number && (
                        <div className="text-primary text-sm">
                          Cohort {testimonial.cohort_number}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials
