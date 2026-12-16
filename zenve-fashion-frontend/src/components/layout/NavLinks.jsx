import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { mainNavLinks } from '../../data/navigationContent'

const labelClasses =
  'text-[13px] font-medium uppercase tracking-[0.18em] transition'

function NavLinks({ isMobile = false, onNavigate }) {
  const location = useLocation()
  const currentPath = `${location.pathname}${location.search}`

  if (isMobile) {
    return (
      <ul className="space-y-1">
        {mainNavLinks.map((link) =>
          link.children ? (
            <li key={link.label}>
              <p className={`${labelClasses} py-2.5 text-muted`}>
                {link.label}
              </p>
              <ul className="mb-1 ml-4 border-l border-line pl-4">
                {link.children.map((child) => (
                  <li key={child.label}>
                    <Link
                      to={child.to}
                      onClick={onNavigate}
                      className="block py-2 text-sm text-forest-950"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={link.label}>
              <Link
                to={link.to}
                onClick={onNavigate}
                className={`${labelClasses} block py-2.5 ${
                  currentPath === link.to ? 'text-forest-900' : 'text-muted'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    )
  }

  return (
    <ul className="flex items-center justify-center gap-10">
      {mainNavLinks.map((link) =>
        link.children ? (
          <li key={link.label} className="group relative">
            <button
              type="button"
              className={`${labelClasses} flex items-center gap-1 py-3.5 text-muted group-hover:text-forest-900`}
            >
              {link.label}
              <ChevronDown size={14} />
            </button>

            <ul className="invisible absolute left-0 top-full z-50 min-w-40 border border-line bg-white py-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {link.children.map((child) => (
                <li key={child.label}>
                  <Link
                    to={child.to}
                    className="block px-5 py-2 text-sm text-forest-950 transition hover:bg-ivory"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={link.label}>
            <Link
              to={link.to}
              className={`${labelClasses} block border-b-2 py-3.5 ${
                currentPath === link.to
                  ? 'border-gold-400 text-forest-900'
                  : 'border-transparent text-muted hover:text-forest-900'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ),
      )}
    </ul>
  )
}

export default NavLinks