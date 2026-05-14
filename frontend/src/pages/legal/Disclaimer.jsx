import { motion } from 'framer-motion'

const Disclaimer = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-hover text-white py-16">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-shadow"
          >
            Disclaimer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            Important information about our services and website
          </motion.p>
        </div>
      </section>

      {/* Disclaimer Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">General Disclaimer</h2>
            <p className="mb-6">
              The information provided on this website is for general informational purposes only. 
              While we strive to provide accurate and up-to-date information, we make no warranties 
              about the completeness, reliability, or accuracy of this information.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Training Programs</h2>
            <p className="mb-6">
              Our golf training programs are designed to improve golf skills, but individual results 
              may vary. Participation in our programs involves inherent risks associated with golf activities.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Payment Processing</h2>
            <p className="mb-6">
              All payments are processed through M-Pesa via Kotani Pay. We are not responsible for 
              any issues related to the payment processing service, though we will assist in resolving 
              any payment-related problems to the best of our ability.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Website Availability</h2>
            <p className="mb-6">
              We do not guarantee that the website will be available at all times or without interruptions. 
              The website may be temporarily unavailable due to technical issues beyond our control.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Third-Party Links</h2>
            <p className="mb-6">
              Our website may contain links to third-party websites. We are not responsible for the 
              content, privacy policies, or practices of any third-party websites.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Limitation of Liability</h2>
            <p className="mb-6">
              In no event shall YEN Golf be liable for any direct, indirect, incidental, or consequential 
              damages arising out of or in connection with the use of our services or website.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Changes to Disclaimer</h2>
            <p className="mb-6">
              We reserve the right to modify this disclaimer at any time. Changes will be effective 
              immediately upon posting on this website.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Contact Information</h2>
            <p className="mb-6">
              For questions about this disclaimer, please contact us at golf@yenafrica.net or call +254 722 123 456.
            </p>

            <div className="mt-12 p-6 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 text-center">
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Disclaimer
