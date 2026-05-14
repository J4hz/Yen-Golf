import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { ChevronRight, Check, CreditCard, Users } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const CohortSignup = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    company: '',
    profession: '',
    referralSource: '',
    preferredDay: '',
    additionalNotes: ''
  })

  const { data: packages, isLoading } = useQuery({
    queryKey: ['cohort-packages'],
    queryFn: () => api.get('/packages/').then(res => res.data),
  })

  const steps = [
    { id: 1, title: 'Choose Package', description: 'Select your training program' },
    { id: 2, title: 'Your Details', description: 'Tell us about yourself' },
    { id: 3, title: 'Payment', description: 'Complete your registration' }
  ]

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg)
    setCurrentStep(2)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    // Handle form submission and payment
    setCurrentStep(3)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-hover text-white py-16">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-shadow"
          >
            Join Cohort 106
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-shadow"
          >
            Transform your golf game with our weekend training program
          </motion.p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center justify-center mb-12">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full font-medium ${
                  currentStep >= step.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.id
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-gray-600">
              {steps[currentStep - 1].description}
            </p>
          </div>

          {/* Step 1: Package Selection */}
          {currentStep === 1 && packages && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {packages.map((pkg) => (
                  <Card
                    key={pkg.id}
                    className={`cursor-pointer border-2 transition-all duration-300 ${
                      selectedPackage?.id === pkg.id
                        ? 'border-primary shadow-xl'
                        : 'border-transparent hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedPackage(pkg)}
                  >
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-playfair font-semibold text-gray-900">
                          {pkg.name}
                        </h3>
                        <div className="text-3xl font-bold text-primary">
                          KES {pkg.price_kes.toLocaleString()}
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-600">
                          <Users className="w-4 h-4 mr-2 text-primary" />
                          <span>Max {pkg.slots_per_day} participants per day</span>
                        </div>
                        <div className="text-gray-600">
                          <strong>Days:</strong> {pkg.days_available}
                        </div>
                        <div className="text-gray-600">
                          <strong>Location:</strong> {pkg.location}
                        </div>
                      </div>

                      <p className="text-gray-600 mb-6 line-clamp-3">
                        {pkg.description}
                      </p>

                      <Button
                        variant={selectedPackage?.id === pkg.id ? 'primary' : 'outline'}
                        className="w-full"
                        onClick={() => handlePackageSelect(pkg)}
                      >
                        {selectedPackage?.id === pkg.id ? 'Selected' : 'Select Package'}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Personal Details */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="p-8">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                        placeholder="+254 XXX XXX XXX"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Preferred Day *
                      </label>
                      <select
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.preferredDay}
                        onChange={(e) => setFormData({...formData, preferredDay: e.target.value})}
                      >
                        <option value="">Select a day</option>
                        {selectedPackage?.days_available?.split(', ').map(day => (
                          <option key={day.trim()} value={day.trim()}>
                            {day.trim()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        placeholder="Your company name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Profession
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                        value={formData.profession}
                        onChange={(e) => setFormData({...formData, profession: e.target.value})}
                        placeholder="Your profession"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      How did you hear about us?
                    </label>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      value={formData.referralSource}
                      onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                    >
                      <option value="">Select an option</option>
                      <option value="social_media">Social Media</option>
                      <option value="friend">Friend/Colleague</option>
                      <option value="website">Website</option>
                      <option value="email">Email Newsletter</option>
                      <option value="event">Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({...formData, additionalNotes: e.target.value})}
                      placeholder="Any special requirements or questions..."
                    />
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                    >
                      Back
                    </Button>
                    <Button type="submit">
                      Continue to Payment
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && selectedPackage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="p-8 text-center">
                <div className="mb-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-playfair font-semibold text-gray-900 mb-4">
                    Complete Your Registration
                  </h3>
                  <div className="text-gray-600 mb-6">
                    <p className="text-lg mb-2">
                      <strong>Package:</strong> {selectedPackage.name}
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      KES {selectedPackage.price_kes.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Registration Summary</h4>
                    <div className="space-y-2 text-left">
                      <div className="flex justify-between">
                        <span>Name:</span>
                        <span className="font-medium">{formData.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Email:</span>
                        <span className="font-medium">{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phone:</span>
                        <span className="font-medium">{formData.phoneNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Preferred Day:</span>
                        <span className="font-medium">{formData.preferredDay}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="gold"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      // Handle M-Pesa payment integration here
                      console.log('Initiate M-Pesa payment')
                    }}
                  >
                    Pay with M-Pesa
                    <CreditCard className="w-5 h-5 ml-2" />
                  </Button>
                </div>

                <div className="mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                  >
                    Back to Details
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}

export default CohortSignup
