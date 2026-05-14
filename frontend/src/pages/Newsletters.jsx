import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Calendar, FileText, ExternalLink } from 'lucide-react'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

const Newsletters = () => {
  const { data: newsletters, isLoading } = useQuery({
    queryKey: ['newsletters'],
    queryFn: () => api.get('/newsletters/').then(res => res.data),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary to-primary-hover">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="YEN Golf Newsletters"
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
              YEN Golf Newsletters
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-shadow"
            >
              Stay updated with our latest news and events
            </motion.p>
          </div>
        </div>
      </section>

      {/* Newsletters Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsletters?.map((newsletter, index) => (
              <motion.div
                key={newsletter.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={newsletter.cover_image_url || '/api/placeholder/400/240'}
                      alt={newsletter.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Issue Badge */}
                    <div className="absolute top-4 left-4 bg-gold text-dark px-3 py-1 rounded-full text-sm font-bold">
                      Issue {newsletter.issue_number}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-200">
                      {newsletter.title}
                    </h3>
                    
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(newsletter.published_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    
                    {newsletter.description && (
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {newsletter.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-primary font-medium text-sm">
                        Read Newsletter
                      </span>
                      <ExternalLink className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Newsletters
