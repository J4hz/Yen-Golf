import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Handshake, Building, Users, Target } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Partnerships = () => {
  const { data: partners, isLoading } = useQuery({
    queryKey: ['partners'],
    queryFn: () => api.get('/partners/').then(res => res.data),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="YEN Golf Partnerships"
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
              Partnerships
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Building relationships for golf excellence in Kenya
            </motion.p>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Valued Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Organizations supporting golf development in Kenya
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {partners?.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center justify-center"
              >
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <img
                    src={partner.logo_url || '/api/placeholder/150/80'}
                    alt={partner.name}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Partnership Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us in promoting golf excellence across Kenya
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Building className="w-8 h-8 text-primary" />,
                title: "Corporate Partners",
                description: "Partner with us for employee training programs, client events, and brand visibility."
              },
              {
                icon: <Users className="w-8 h-8 text-primary" />,
                title: "Golf Clubs",
                description: "Collaborate on tournaments, training programs, and facility sharing."
              },
              {
                icon: <Target className="w-8 h-8 text-primary" />,
                title: "Community Organizations",
                description: "Work together on youth development and community golf initiatives."
              }
            ].map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-8">
                  <div className="flex justify-center mb-6">
                    {type.icon}
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                    {type.title}
                  </h3>
                  <p className="text-gray-600">
                    {type.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                Partnership Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">For Your Organization</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Enhanced brand visibility in golf community
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Networking opportunities with golf enthusiasts
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Corporate social responsibility impact
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Employee wellness and development programs
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">For Golf Community</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Increased access to quality training
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      More tournament opportunities
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Youth development programs
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span
                      > Community growth and engagement
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="primary" size="lg">
                  <Handshake className="w-5 h-5 mr-2" />
                  Become a Partner
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Partnerships
