import { motion } from 'framer-motion'

const Privacy = () => {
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
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            How we collect, use, and protect your information
          </motion.p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Information We Collect</h2>
            <p className="mb-6">
              We collect information you provide directly to us, such as when you register for our programs, 
              contact us, or participate in tournaments.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">How We Use Your Information</h2>
            <p className="mb-6">
              We use the information we collect to provide, maintain, and improve our services, 
              process registrations, communicate with you, and personalize your experience.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Information Sharing</h2>
            <p className="mb-6">
              We do not sell, trade, or otherwise transfer your personal information to third parties 
              without your consent, except as described in this policy.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Data Security</h2>
            <p className="mb-6">
              We implement appropriate security measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Your Rights</h2>
            <p className="mb-6">
              You have the right to access, update, or delete your personal information. 
              Contact us to exercise these rights.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">Contact Information</h2>
            <p className="mb-6">
              For privacy-related questions, please contact us at golf@yenafrica.net or call +254 722 123 456.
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

export default Privacy
