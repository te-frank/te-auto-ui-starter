import LogoSvg from '@/assets/logo.jpg?url'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'h-8 w-auto' }: LogoProps) {
  return <img src={LogoSvg} alt="Logo" className={className} />
}
