import homeImage from '@/assets/images/home.png'
import insuranceImage from '@/assets/images/insurance.png'
import expensesImage from '@/assets/images/expenses.png'

interface NavigationIconProps {
  isActive?: boolean
  className?: string
  alt?: string
}

interface BaseIconProps extends NavigationIconProps {
  src: string
}

function NavigationIcon({
  src,
  isActive = false,
  className = '',
  alt = '',
}: BaseIconProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={24}
      height={24}
      className={`object-contain transition-[filter] duration-200 ${
        isActive ? 'grayscale-0' : 'grayscale'
      } ${className}`}
    />
  )
}

export function HomeIcon(props: NavigationIconProps) {
  return <NavigationIcon src={homeImage} {...props} />
}

export function InsuranceIcon(props: NavigationIconProps) {
  return <NavigationIcon src={insuranceImage} {...props} />
}

export function ExpensesIcon(props: NavigationIconProps) {
  return <NavigationIcon src={expensesImage} {...props} />
}