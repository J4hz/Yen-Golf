import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Award, FileText, Target, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Handicap = () => {
  const { data: packages, isLoading } = useQuery({
    queryKey: ['handicap-packages'],
    queryFn: () => api.get('/packages/?package_type=handicap').then(res => res.data),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1587466269995-9cf0491605f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Get Your Handicap"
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
              Get Your Official Handicap
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Official Kenya Golf Union handicap certification
            </motion.p>
          </div>
        </div>
      </section>

      {/* Program Overview */}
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
                Official Handicap Certification
              </h2>
              <div className="prose prose-lg text-gray-600 mb-8">
                <p className="mb-4">
                  Get your official Kenya Golf Union handicap certificate through our comprehensive 
                  assessment program. Perfect for tournament participation and personal tracking.
                </p>
                <p className="mb-4">
                  Our certified handicap assessors will guide you through the complete process, 
                  from initial assessment to official certification.
                </p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Award className="w-5 h-5 mr-3 text-primary" />
                  <span>Official KGU certification</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FileText className="w-5 h-5 mr-3 text-primary" />
                  <span>Comprehensive assessment process</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Target className="w-5 h-5 mr-3 text-primary" />
                  <span>Tournament eligibility</span>
                </div>
              </div>

              <Button variant="gold" size="lg">
                Start Handicap Process
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1587466269995-9cf0491605f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Handicap Assessment"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Handicap Assessment Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete your official handicap certification in 4 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: 1, 
                title: 'Initial Assessment', 
                description: 'Complete skills evaluation and baseline testing',
                icon: <Target className="w-6 h-6" />
              },
              { 
                step: 2, 
                title: 'Score Recording', 
                description: 'Submit 5-10 rounds of golf scores',
                icon: <FileText className="w-6 h-6" />
              },
              { 
                step: 3, 
                title: 'Review Process', 
                description: 'KGU official review and verification',
                icon: <Award className="w-6 h-6" />
              },
              { 
                step: 4, 
                title: 'Certification', 
                description: 'Receive official handicap certificate',
                icon: <Clock className="w-6 h-6" />
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {item.icon}
                  </div>
                  <div className="w-8 h-8 bg-gold text-dark rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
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
                Requirements & Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Basic golf knowledge and experience
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Ability to complete 18-hole rounds
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Valid identification documents
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      KGU membership (can be arranged)
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Official tournament eligibility
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Personal progress tracking
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                              International handicap recognition
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Access to exclusive tournaments
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="primary" size="lg">
                  Apply for Handicap Certification
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Handicap
