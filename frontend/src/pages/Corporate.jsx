import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Building, Users, Target, Trophy } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Corporate = () => {
  const { data: packages, isLoading } = useQuery({
    queryKey: ['corporate-packages'],
    queryFn: () => api.get('/packages/?package_type=corporate').then(res => res.data),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Corporate Golf Package"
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
              Corporate Golf Packages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Team building and executive development through golf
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
                Corporate Golf Excellence
              </h2>
              <div className="prose prose-lg text-gray-600 mb-8">
                <p className="mb-4">
                  Elevate your team with our premium corporate golf packages. Perfect for 
                  team building, executive development, and client entertainment.
                </p>
                <p className="mb-4">
                  Our corporate programs are tailored to your organization's specific needs, 
                  combining professional golf instruction with business networking opportunities.
                </p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Building className="w-5 h-5 mr-3 text-primary" />
                  <span>Customized corporate programs</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-3 text-primary" />
                  <span>Team building activities</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Target className="w-5 h-5 mr-3 text-primary" />
                  <span>Executive development focus</span>
                </div>
              </div>

              <Button variant="gold" size="lg">
                Request Corporate Package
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
                alt="Corporate Golf Training"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Package Options */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Corporate Package Options
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect package for your organization's needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Team Building',
                description: 'Perfect for departmental teams and company-wide events',
                features: ['Group instruction', 'Tournament format', 'Catering included', 'Certificates'],
                price: 'Custom Quote'
              },
              {
                title: 'Executive Development',
                description: 'Focused on leadership and business development',
                features: ['One-on-one coaching', 'Business networking', 'Premium facilities', 'Guest speakers'],
                price: 'Custom Quote'
              },
              {
                title: 'Client Entertainment',
                description: 'Impress clients with exclusive golf experiences',
                features: ['Private events', 'VIP treatment', 'Premium amenities', 'Custom branding'],
                price: 'Custom Quote'
              }
            ].map((pkg, index) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                    {pkg.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {pkg.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <Trophy className="w-4 h-4 mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-4">
                      {pkg.price}
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Learn More
                    </Button>
                  </div>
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
                Corporate Golf Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">For Your Team</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Improved team communication and collaboration
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Stress relief and mental wellness
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      New skill development in a relaxed environment
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Networking opportunities across departments
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">For Your Business</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Enhanced corporate culture and morale
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Client relationship building
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Professional development opportunities
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      Unique corporate entertainment options
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="primary" size="lg">
                  Schedule Corporate Consultation
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Corporate
