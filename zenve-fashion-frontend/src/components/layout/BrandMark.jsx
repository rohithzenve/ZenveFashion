import { Link } from 'react-router-dom'
import { brandName, brandTagline } from '../../data/brandContent'

function BrandMark({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-2.5">
      <img
        src="/images/logo.png"
        alt=""
        className="h-11 w-auto object-contain md:h-14"
      />
      <span className="flex h-11 flex-col justify-center sm:justify-between md:h-14">
        <span className="font-display text-2xl font-semibold leading-none tracking-wide text-white md:text-3xl">
          {brandName}
        </span>
        <span className="hidden text-[9px] uppercase leading-none tracking-[0.28em] text-gold-300 sm:block md:text-[11px]">
          {brandTagline}
        </span>
      </span>
    </Link>
  )
}

export default BrandMark