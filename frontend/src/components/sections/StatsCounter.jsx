import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Users, Trophy, Calendar, Award } from 'lucide-react'

const StatCard = ({ icon, endValue, label, duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  useEffect(() => {
    if (inView) {
      let startTime = null
      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        
        setCount(Math.floor(progress * endValue))
        
        if (progress < 1) {
          requestAnimationFrame(animateCount)
        }
      }
      
      requestAnimationFrame(animateCount)
    }
  }, [inView, endValue, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 mx-auto">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-2">
        {count.toLocaleString()}+
      </div>
      <div className="text-gray-600 font-medium">
        {label}
      </div>
    </motion.div>
  )
}

const StatsCounter = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      endValue: 2000,
      label: "Happy Participants",
      duration: 2000
    },
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      endValue: 50,
      label: "Tournaments Hosted",
      duration: 2200
    },
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      endValue: 106,
      label: "Cohorts Completed",
      duration: 2400
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      endValue: 10,
      label: "Years of Excellence",
      duration: 1800
    }
  ]

  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
            YEN Golf by the Numbers
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Our impact on Kenya's golf community over the years
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              {...stat}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
