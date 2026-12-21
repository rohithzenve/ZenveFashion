import { Link, useLocation } from 'react-router-dom'

const tabs = [
  { label: 'Sign in', to: '/login' },
  { label: 'Create account', to: '/register' },
]

function AuthTabs() {
  const { pathname } = useLocation()

  return (
    <nav aria-label="Account access" className="mb-8 grid grid-cols-2 border-b border-line">
      {tabs.map((tab) => {
        const isActive = pathname === tab.to

        return (
          <Link
            key={tab.to}
            to={tab.to}
            replace
            className={`relative pb-3 text-center text-sm font-semibold uppercase tracking-[0.15em] transition ${
              isActive
                ? 'text-forest-900'
                : 'text-muted hover:text-forest-900'
            }`}
          >
            {tab.label}
            {isActive && (
              <span className="absolute inset-x-0 -bottom-px h-[3px] bg-forest-900" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}

export default AuthTabs