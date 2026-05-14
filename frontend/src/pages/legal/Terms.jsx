import { motion } from 'framer-motion'

const Terms = () => {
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
            Terms of Service
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            Please read these terms carefully before using our services
          </motion.p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">1. Acceptance of Terms</h2>
            <p className="mb-6">
              By accessing and using YEN Golf services, you accept and agree to be bound by these Terms of Service.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">2. Services Description</h2>
            <p className="mb-6">
              YEN Golf provides professional golf training programs, tournament organization, and related services in Kenya.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">3. Payment Terms</h2>
            <p className="mb-6">
              All payments for our services are processed through M-Pesa via Kotani Pay. Payment must be completed before participation in any program.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">4. Cancellation Policy</h2>
            <p className="mb-6">
              Cancellations made up to 7 days before the program start date are eligible for a full refund. Cancellations within 7 days are subject to a 50% cancellation fee.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">5. Liability</h2>
            <p className="mb-6">
              Participants assume all risks associated with golf activities. YEN Golf is not liable for injuries or personal property damage during training sessions.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">6. Privacy Policy</h2>
            <p className="mb-6">
              We respect your privacy and handle personal information in accordance with our Privacy Policy.
            </p>

            <h2 className="text-2xl font-playfair font-semibold text-primary mb-6">7. Contact Information</h2>
            <p className="mb-6">
              For questions about these Terms of Service, please contact us at golf@yenafrica.net or call +254 722 123 456.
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

export default Terms
