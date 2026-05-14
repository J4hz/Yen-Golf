import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'
import Button from '@/components/ui/Card'

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set())

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  const faqData = [
    {
      category: 'Windsor Golf Hotel',
      questions: [
        {
          q: 'What is included in the Windsor Golf Hotel package?',
          a: 'The package includes 3 days of intensive training, equipment rental, lunch, and access to the Windsor Golf Hotel facilities.'
        },
        {
          q: 'What skill levels are accepted?',
          a: 'We accept all skill levels from complete beginners to experienced players looking to improve their game.'
        },
        {
          q: 'What should I bring to the training?',
          a: 'Bring comfortable golf attire, golf shoes if you have them, sunscreen, and a water bottle. All other equipment is provided.'
        }
      ]
    },
    {
      category: 'Golf Park Kenya',
      questions: [
        {
          q: 'How is Golf Park Kenya different from Windsor?',
          a: 'Golf Park Kenya offers a more affordable training option with 2-day programs and focuses on fundamentals and group learning.'
        },
        {
          q: 'Is equipment included?',
          a: 'Yes, basic golf equipment is included. You can bring your own clubs if you prefer.'
        },
        {
          q: 'What are the training hours?',
          a: 'Training runs from 8 AM to 4 PM on both Saturday and Sunday with a lunch break included.'
        }
      ]
    },
    {
      category: 'General',
      questions: [
        {
          q: 'How do I register for a cohort?',
          a: 'You can register through our website by filling out the registration form and completing the M-Pesa payment.'
        },
        {
          q: 'What is the refund policy?',
          a: 'Full refunds are available up to 7 days before the cohort starts. After that, a 50% refund is available.'
        },
        {
          q: 'Do you offer corporate packages?',
          a: 'Yes, we offer customized corporate training packages for team building and executive development.'
        }
      ]
    }
  ]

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
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            Everything you need to know about YEN Golf programs
          </motion.p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {faqData.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="mb-12"
              >
                <h2 className="text-2xl md:text-3xl font-playfair font-bold text-primary mb-8 pb-2 border-b-2 border-gold inline-block">
                  {category.category}
                </h2>
                
                <div className="space-y-4">
                  {category.questions.map((item, questionIndex) => (
                    <div key={questionIndex} className="bg-white rounded-lg shadow-md overflow-hidden">
                      <button
                        onClick={() => toggleItem(`${categoryIndex}-${questionIndex}`)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                      >
                        <span className="font-medium text-gray-900 pr-4">
                          {item.q}
                        </span>
                        <div className="flex-shrink-0">
                          {openItems.has(`${categoryIndex}-${questionIndex}`) ? (
                            <ChevronUp className="w-5 h-5 text-primary" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </button>
                      
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: openItems.has(`${categoryIndex}-${questionIndex}`) ? 'auto' : 0,
                          opacity: openItems.has(`${categoryIndex}-${questionIndex}`) ? 1 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="max-w-2xl mx-auto">
              <div className="mb-8">
                <HelpCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              </div>
              <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Can't find the answer you're looking for? Get in touch with our team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg">
                  Contact Support
                </Button>
                <Button variant="gold" size="lg">
                  Call +254 722 123 456
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
