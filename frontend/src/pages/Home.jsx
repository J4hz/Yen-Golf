import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Users, 
  Trophy, 
  Calendar,
  Star,
  ArrowRight,
  Phone,
  Mail,
  MapPin
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { api } from '@/api/axios'

// Import sections
import HeroSlider from '@/components/sections/HeroSlider'
import StatsCounter from '@/components/sections/StatsCounter'
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel'
import MediaStrip from '@/components/sections/MediaStrip'
import CohortsGrid from '@/components/sections/CohortsGrid'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Mock data for testing without API
  const testimonials = [
    {
      id: 1,
      name: "John Mwangi",
      company: "Tech Solutions Ltd",
      quote: "The YEN Golf program transformed my game completely. Professional instructors and excellent facilities!",
      photo_url: "/api/placeholder/60/60",
      cohort_number: 95
    },
    {
      id: 2,
      name: "Sarah Kamau",
      company: "Marketing Agency",
      quote: "Best golf training experience in Kenya! The weekend program fit perfectly with my work schedule.",
      photo_url: "/api/placeholder/60/60",
      cohort_number: 98
    }
  ]

  const mediaArticles = [
    {
      id: 1,
      title: "YEN Golf Launches New Training Program",
      publication: "Daily Nation",
      publication_date: "2024-01-15",
      excerpt: "Kenya's premier golf academy announces innovative training approach for beginners and professionals.",
      external_url: "https://nation.africa"
    },
    {
      id: 2,
      title: "Golf Excellence: YEN Golf Academy Success Story",
      publication: "Standard Media",
      publication_date: "2024-01-10",
      excerpt: "How YEN Golf is transforming Kenya's golf landscape with world-class training programs.",
      external_url: "https://standardmedia.co.ke"
    }
  ]

  const pastCohorts = [
    {
      id: 1,
      cohort_number: 100,
      location: "Windsor Golf Hotel",
      start_date: "2024-01-06",
      end_date: "2024-01-07",
      number_of_participants: 24,
      description: "Excellent weekend training with enthusiastic participants.",
      thumbnail_url: "/api/placeholder/400/240"
    },
    {
      id: 2,
      cohort_number: 99,
      location: "Golf Park Kenya",
      start_date: "2023-12-16",
      end_date: "2023-12-17",
      number_of_participants: 18,
      description: "Great turnout for our affordable weekend program.",
      thumbnail_url: "/api/placeholder/400/240"
    }
  ]

  const partners = [
    {
      id: 1,
      name: "Windsor Golf Hotel",
      logo_url: "/api/placeholder/150/80"
    },
    {
      id: 2,
      name: "Golf Park Kenya",
      logo_url: "/api/placeholder/150/80"
    }
  ]

  // Original API calls (commented out for testing)
  /*
  const { data: testimonials } = useQuery({
    queryKey: ['testimonials'],
    queryFn: () => api.get('/testimonials/featured=true').then(res => res.data),
  })

  const { data: mediaArticles } = useQuery({
    queryKey: ['media-articles'],
    queryFn: () => api.get('/media/featured=true').then(res => res.data),
  })

  const { data: pastCohorts } = useQuery({
    queryKey: ['past-cohorts'],
    queryFn: () => api.get('/past-cohorts/').then(res => res.data),
  })

  const { data: partners } = useQuery({
    queryKey: ['partners'],
    queryFn: () => api.get('/partners/').then(res => res.data),
  })
  */

  // Mock data for newsletters and settings
  const newsletters = [
    {
      id: 1,
      title: "YEN Golf Newsletter - January 2024",
      issue_number: 12,
      published_date: "2024-01-01",
      description: "New year, new golf goals! Check out our latest training programs and upcoming events.",
      cover_image_url: "/api/placeholder/400/240"
    },
    {
      id: 2,
      title: "YEN Golf Newsletter - December 2023",
      issue_number: 11,
      published_date: "2023-12-01",
      description: "Year in review: Celebrating 100 cohorts and counting!",
      cover_image_url: "/api/placeholder/400/240"
    }
  ]

  const siteSettings = {
    contact_email: "golf@yenafrica.net",
    contact_phone: "+254 722 123 456",
    contact_address: "Runda Mall, Kiambu Road, Nairobi, Kenya"
  }

  // Original API calls (commented out for testing)
  /*
  const { data: newsletters } = useQuery({
    queryKey: ['newsletters'],
    queryFn: () => api.get('/newsletters/').then(res => res.data),
  })

  const { data: siteSettings } = useQuery({
    queryKey: ['site-settings'],
    queryFn: () => api.get('/settings/').then(res => res.data),
  })
  */

  // Hero slides data
  const heroSlides = [
    {
      id: 1,
      title: "Transform Your Golf Game",
      subtitle: "Professional Training at Windsor Golf Hotel",
      description: "Join Cohort 106 and learn from Kenya's best golf instructors",
      backgroundImage: "https://images.unsplash.com/photo-1593115044863-aa18c31c8d47?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=2000&q=80",
      cta: "Join Cohort 106",
      ctaLink: "/cohort-signup"
    },
    {
      id: 2,
      title: "Corporate Golf Packages",
      subtitle: "Team Building & Executive Training",
      description: "Elevate your team with premium golf experiences",
      backgroundImage: "https://images.unsplash.com/photo-1546456083-0252be5b50e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=2000&q=80",
      cta: "Learn More",
      ctaLink: "/packages/corporate"
    },
    {
      id: 3,
      title: "Upcoming Tournaments",
      subtitle: "Bible Society of Kenya Charity Event",
      description: "Register for our May 29th tournament at Windsor Golf Hotel",
      backgroundImage: "https://images.unsplash.com/photo-1611270629969-0b1c1f8c8c4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=2000&q=80",
      cta: "Register Now",
      ctaLink: "/events"
    }
  ]

  const quickLinks = [
    {
      title: "Cohort Training",
      description: "Join our weekend golf training programs",
      image: "https://images.unsplash.com/photo-1593115044863-aa18c31c8d47?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      link: "/cohort-signup"
    },
    {
      title: "Foundation",
      description: "Support youth golf development in Kenya",
      image: "https://images.unsplash.com/photo-1547153760-18fc67324c98?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      link: "/about"
    },
    {
      title: "Charity Tournament",
      description: "Participate in our fundraising events",
      image: "https://images.unsplash.com/photo-1611270629969-0b1c1f8c8c4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      link: "/events"
    },
    {
      title: "Get Your Handicap",
      description: "Official handicap certification",
      image: "https://images.unsplash.com/photo-1587466269995-9cf0491605f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      link: "/packages/handicap"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider slides={heroSlides} />

      {/* Quick Links Section */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
              Get Started with YEN Golf
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your path to golf excellence with our specialized programs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover className="overflow-hidden group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={link.image}
                      alt={link.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-2">
                      {link.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {link.description}
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-6">
                Welcome to YEN Golf
              </h2>
              <div className="prose prose-lg text-gray-600 mb-8">
                <p className="mb-4">
                  YEN Golf is Kenya's premier golf training academy, dedicated to transforming 
                  beginners into confident golfers and helping experienced players reach their full potential.
                </p>
                <p className="mb-4">
                  With world-class facilities at Windsor Golf Hotel and Golf Park Kenya, our expert 
                  instructors provide personalized training programs that cater to all skill levels.
                </p>
                <p>
                  Join our community of golf enthusiasts and discover why YEN Golf is the trusted 
                  choice for golf training in Kenya.
                </p>
              </div>
              <Button variant="gold" size="lg">
                About YEN Golf
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1535131684832-9219178c7c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="YEN Golf Training"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold text-dark px-6 py-3 rounded-full font-bold shadow-lg">
                10+ Years of Excellence
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <StatsCounter />

      {/* Past Cohorts Gallery */}
      {pastCohorts && pastCohorts.length > 0 && (
        <section className="section-padding bg-bg-light">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
                Our Past Cohorts
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See the journey of our successful training programs
              </p>
            </motion.div>

            <CohortsGrid cohorts={pastCohorts.slice(0, 6)} />
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <TestimonialsCarousel testimonials={testimonials} />
      )}

      {/* Media Strip */}
      {mediaArticles && mediaArticles.length > 0 && (
        <MediaStrip articles={mediaArticles} />
      )}

      {/* Partners */}
      {partners && partners.length > 0 && (
        <section className="section-padding bg-bg-light">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
                Our Partners
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Trusted organizations supporting golf excellence in Kenya
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center justify-center"
                >
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                    <img
                      src={partner.logo_url || '/api/placeholder/150/80'}
                      alt={partner.name}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      {siteSettings && (
        <section className="bg-gradient-to-r from-primary to-primary-hover text-white">
          <div className="container-custom section-padding">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto"
              >
                <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
                  Cohort {siteSettings.current_cohort_number} Now Open!
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Join our weekend training program and transform your golf game
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
                    <Phone className="w-5 h-5 mr-2" />
                    Call +254 722 123 456
                  </Button>
                  <Button variant="gold" size="lg" className="text-dark">
                    Sign Up Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home
