import { Link, Navigate, useNavigate } from 'react-router-dom'
import { LogOut, Package, User } from 'lucide-react'
import useAuth from '../hooks/useAuth'
import { outlineDarkButton, primaryButton } from '../utils/uiStyles'

function AccountPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-14 md:py-16">
      <div className="mx-auto max-w-xl border border-line bg-white p-7 md:p-9">
        <div className="flex items-center gap-3 border-b border-line pb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-forest-900">
            <User size={22} />
          </div>
          <div>
            <h1 className="font-display text-3xl font-medium text-forest-900">
              {user.fullName || 'My account'}
            </h1>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Full name</dt>
            <dd className="font-medium text-forest-900">{user.fullName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Email</dt>
            <dd className="font-medium text-forest-900">{user.email}</dd>
          </div>
          {user.phone && (
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Phone</dt>
              <dd className="font-medium text-forest-900">{user.phone}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Link to="/orders" className={`${primaryButton} text-center`}>
            <span className="flex items-center justify-center gap-2">
              <Package size={16} />
              <span>My orders</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className={`${outlineDarkButton} w-full`}
          >
            <span className="flex items-center justify-center gap-2">
              <LogOut size={16} />
              <span>Sign out</span>
            </span>
          </button>
        </div>
      </div>
    </main>
  )
}

export default AccountPage