const Spinner = ({ size = 'md', className = '' }) => {
  const sizeStyles = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  }

  return (
    <div
      className={`animate-spin rounded-full border-2 border-gray-300 border-t-primary ${sizeStyles[size]} ${className}`}
    />
  )
}

export default Spinner
