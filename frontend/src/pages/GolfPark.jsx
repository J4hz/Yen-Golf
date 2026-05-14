import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Calendar, Users, MapPin, Target } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const GolfPark = () => {
  const { data: packages, isLoading } = useQuery({
    queryKey: ['golf-park-packages'],
    queryFn: () => api.get('/packages/?package_type=golf_park').then(res => res.data),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Golf Park Kenya"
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
              Golf Park Kenya Package
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Affordable golf training for all skill levels
            </motion.p>
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-6">
                Weekend Golf Excellence
              </h2>
              <div className="prose prose-lg text-gray-600 mb-8">
                <p className="mb-4">
                  Our Golf Park Kenya package offers comprehensive weekend training at an affordable price point. 
                  Perfect for beginners and intermediate players looking to improve their game.
                </p>
                <p className="mb-4">
                  Located in the heart of Nairobi, Golf Park Kenya provides excellent facilities and 
                  expert instruction in a friendly, supportive environment.
                </p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-3 text-primary" />
                  <span>Weekend Training (Saturday & Sunday)</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-3 text-primary" />
                  <span>12 participants per day for personalized attention</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Target className="w-5 h-5 mr-3 text-primary" />
                  <span>All skill levels welcome</span>
                </div>
              </div>

              <Button variant="gold" size="lg">
                Join Weekend Training
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1593115044863-aa18c31c8d47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Golf Park Kenya Training"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Package Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to improve your golf game
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Expert Instruction', description: 'Professional golf instructors with years of experience' },
              { title: 'Equipment Included', description: 'All golf equipment provided at no extra cost' },
              { title: 'Small Groups', description: '12 participants max for personalized attention' },
              { title: 'Weekend Schedule', description: 'Perfect for working professionals' },
              { title: 'All Levels Welcome', description: 'From complete beginners to experienced players' },
              { title: 'Certificate', description: 'Receive completion certificate' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default GolfPark