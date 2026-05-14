import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Handshake, Users, Gift, Star } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const PartnerPromo = () => {
  const { data: packages, isLoading } = useQuery({
    queryKey: ['partner-promo-packages'],
    queryFn: () => api.get('/packages/?package_type=partner_promo').then(res => res.data),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Partner Promotion Package"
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
              Partner Promotion Package
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Exclusive offers for our valued partners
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
                Partner Benefits Program
              </h2>
              <div className="prose prose-lg text-gray-600 mb-8">
                <p className="mb-4">
                  Our Partner Promotion Package offers exclusive benefits and special pricing 
                  for organizations that partner with YEN Golf to promote golf development in Kenya.
                </p>
                <p className="mb-4">
                  Join our network of partners and enjoy priority access, discounted rates, 
                  and customized training programs for your members or employees.
                </p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Handshake className="w-5 h-5 mr-3 text-primary" />
                  <span>Exclusive partner benefits</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-3 text-primary" />
                  <span>Group registration priority</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Gift className="w-5 h-5 mr-3 text-primary" />
                  <span>Special promotional pricing</span>
                </div>
              </div>

              <Button variant="gold" size="lg">
                Become a Partner
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Partner Golf Training"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Benefits */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Partner Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Exclusive advantages for our valued partners
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Priority Registration',
                description: 'Early access to cohort registrations and tournaments',
                icon: <Star className="w-6 h-6" />
              },
              {
                title: 'Group Discounts',
                description: 'Special pricing for bulk registrations',
                icon: <Gift className="w-6 h-6" />
              },
              {
                title: 'Custom Programs',
                description: 'Tailored training for your organization',
                icon: <Users className="w-6 h-6" />
              },
              {
                title: 'Brand Exposure',
                description: 'Promotion through our marketing channels',
                icon: <Handshake className="w-6 h-6" />
              },
              {
                title: 'VIP Events',
                description: 'Exclusive tournaments and networking',
                icon: <Star className="w-6 h-6" />
              },
              {
                title: 'Dedicated Support',
                description: 'Personal account manager for your organization',
                icon: <Handshake className="w-6 h-6" />
              }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Types */}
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
                Partnership Opportunities
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Corporate Partners</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Employee training programs
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Client entertainment packages
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Team building events
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Brand sponsorship opportunities
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Partners</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Golf club partnerships
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span
                      > Educational institutions
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Sports organizations
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Community development programs
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="primary" size="lg">
                  Apply for Partnership
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default PartnerPromo
