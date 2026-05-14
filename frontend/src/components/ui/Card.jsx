import { motion } from 'framer-motion'
import clsx from 'clsx'

const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'normal',
  shadow = 'normal',
  ...props
}) => {
  const baseStyles = 'bg-white rounded-lg'
  
  const paddingStyles = {
    none: '',
    small: 'p-4',
    normal: 'p-6',
    large: 'p-8',
  }
  
  const shadowStyles = {
    none: '',
    small: 'shadow-sm',
    normal: 'shadow-md',
    large: 'shadow-lg',
    xl: 'shadow-xl',
  }
  
  const cardStyles = clsx(
    baseStyles,
    paddingStyles[padding],
    shadowStyles[shadow],
    hover && 'hover:shadow-xl transition-shadow duration-300',
    className
  )

  return (
    <motion.div
      className={cardStyles}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card
