import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Award, Users, Target, Clock } from 'lucide-react'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const About = () => {
  // Mock data for testing without API
  const siteSettings = {
    contact_email: "golf@yenafrica.net",
    contact_phone: "+254 722 123 456",
    contact_address: "Runda Mall, Kiambu Road, Nairobi, Kenya"
  }

  // Original API call (commented out for testing)
  /*
  const { data: siteSettings } = useQuery({
    queryKey: ['site-settings'],
    queryFn: () => api.get('/settings/').then(res => res.data),
  })
  */

  const values = [
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Excellence",
      description: "We maintain the highest standards in golf instruction and facility management."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Community",
      description: "Building a supportive golf community that fosters growth and camaraderie."
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Professionalism",
      description: "Expert instructors with proven track records in golf training and development."
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Consistency",
      description: "Over 10 years of delivering quality golf training programs in Kenya."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1535131684832-9219178c7c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="About YEN Golf"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-playfair font-bold mb-4 text-shadow"
            >
              About YEN Golf
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl max-w-3xl mx-auto text-shadow"
            >
              Kenya's Premier Golf Training Academy
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-6">
                Our Mission
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  To transform golf enthusiasts into confident, skilled players through 
                  professional training, world-class facilities, and a supportive community. 
                  We are committed to making golf accessible and enjoyable for people of 
                  all skill levels in Kenya.
                </p>
                <p>
                  Our mission extends beyond teaching golf techniques – we aim to instill 
                  confidence, sportsmanship, and a lifelong love for the game.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-6">
                Our Vision
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  To be Kenya's leading golf academy, recognized for excellence in 
                  training, innovation in teaching methods, and producing skilled golfers 
                  who represent Kenya at national and international levels.
                </p>
                <p>
                  We envision a future where Kenya is known as a golf powerhouse, 
                  with YEN Golf graduates leading the way in both amateur and professional circuits.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at YEN Golf
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-8">
                  <div className="flex justify-center mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Over a decade of golf excellence in Kenya
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20" />

              {/* Timeline Events */}
              <div className="space-y-12">
                {[
                  { year: '2016', title: 'YEN Golf Founded', description: 'Started with a vision to make golf accessible in Kenya' },
                  { year: '2018', title: 'First Cohort', description: 'Launched our first structured training program' },
                  { year: '2020', title: 'Windsor Partnership', description: 'Partnered with Windsor Golf Hotel for premium training' },
                  { year: '2022', title: '1000+ Graduates', description: 'Milestone of training over 1000 golf enthusiasts' },
                  { year: '2024', title: 'Cohort 100', description: 'Celebrated 100 successful training cohorts' },
                  { year: '2026', title: 'Continuing Excellence', description: 'Serving Kenya\'s golf community with passion' },
                ].map((event, index) => (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className={`inline-block ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'}`}>
                        <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold mb-2 inline-block">
                          {event.year}
                        </div>
                        <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-2">
                          {event.title}
                        </h3>
                        <p className="text-gray-600 max-w-sm">
                          {event.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Timeline Dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-lg" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
