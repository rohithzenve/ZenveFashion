import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, ShoppingBag, Store, User, X } from 'lucide-react'
import useCart from '../../hooks/useCart'
import { brandName, brandTagline } from '../../data/brandContent'
import DeliveryLocation from './DeliveryLocation'
import GlobalSearch from './GlobalSearch'
import NavLinks from './NavLinks'

const actionLinks = [
  { label: 'Bag', to: '/bag', icon: ShoppingBag, showsCount: true },
  { label: 'Store', to: '/store', icon: Store },
  { label: 'Account', to: '/account', icon: User },
]

function Topbar() {
  const { itemCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 bg-forest-900">
      <div className="flex items-center gap-4 px-4 py-4 md:gap-8 md:px-10 md:py-5">
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="text-white lg:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5"
        >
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

        <div className="hidden lg:block">
          <DeliveryLocation />
        </div>

        <div className="hidden max-w-3xl flex-1 md:block">
          <GlobalSearch />
        </div>

        <nav className="ml-auto flex items-center gap-5 md:gap-7">
          {actionLinks.map((action) => {
            const Icon = action.icon
            const count = action.showsCount ? itemCount : 0

            return (
              <Link
                key={action.label}
                to={action.to}
                aria-label={action.label}
                onClick={closeMenu}
                className="text-white transition hover:text-gold-300"
              >
                <span className="relative block">
                  <Icon size={24} />
                  {count > 0 && (
                    <span className="absolute -right-2.5 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-semibold text-forest-950">
                      {count > 99 ? '99+' : count}
                    </span>
                  )}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 px-4 py-2.5 md:hidden">
        <GlobalSearch />
      </div>

      <div className="hidden border-y border-gold-400/40 bg-forest-800 lg:block">
        <div className="mx-auto max-w-[1280px] px-14">
          <NavLinks />
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/10 px-4 py-4 lg:hidden">
          <div className="mb-4">
            <DeliveryLocation />
          </div>
          <NavLinks isMobile onNavigate={closeMenu} />
        </div>
      )}
    </header>
  )
}

export default Topbar