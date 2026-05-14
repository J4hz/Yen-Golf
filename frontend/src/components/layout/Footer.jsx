import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'About YEN Golf',
      links: [
        { name: 'Our Story', href: '/about' },
        { name: 'Mission & Vision', href: '/about' },
        { name: 'Our Team', href: '/about' },
        { name: 'Partners', href: '/partnerships' },
      ]
    },
    {
      title: 'Training Packages',
      links: [
        { name: 'Windsor Golf Hotel', href: '/cohort-signup' },
        { name: 'Golf Park Kenya', href: '/packages/golf-park' },
        { name: 'Get Your Handicap', href: '/packages/handicap' },
        { name: 'Corporate Package', href: '/packages/corporate' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Past Cohorts', href: '/cohorts' },
        { name: 'Testimonials', href: '/testimonials' },
        { name: 'Newsletters', href: '/newsletters' },
        { name: 'FAQs', href: '/faq' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Disclaimer', href: '/disclaimer' },
      ]
    },
  ]

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/yengolf', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/yengolf', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com/yengolf', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com/company/yengolf', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-dark text-white">
      {/* Main Footer Content */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <span className="text-dark font-bold text-lg">YEN</span>
                </div>
                <span className="font-playfair text-xl font-semibold">Golf</span>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Professional golf training and tournaments in Kenya. 
                Transform your game with our expert instructors and world-class facilities.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a 
                  href="mailto:golf@yenafrica.net"
                  className="flex items-center space-x-2 text-gray-300 hover:text-gold transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" />
                  <span>golf@yenafrica.net</span>
                </a>
                <a 
                  href="tel:+254722123456"
                  className="flex items-center space-x-2 text-gray-300 hover:text-gold transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  <span>+254 722 123 456</span>
                </a>
                <div className="flex items-center space-x-2 text-gray-300">
                  <MapPin className="w-4 h-4" />
                  <span>Runda Mall, Kiambu Road, Nairobi</span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-playfair text-lg font-semibold mb-4 text-gold">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-gold transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-400">
                  Follow us on social media for updates and golf tips
                </p>
              </div>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-gold hover:text-dark transition-all duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/50 py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left">
            <p className="text-gray-400 text-sm mb-2 md:mb-0">
              © {currentYear} YEN Golf. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Designed with ❤️ for golf enthusiasts in Kenya
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
