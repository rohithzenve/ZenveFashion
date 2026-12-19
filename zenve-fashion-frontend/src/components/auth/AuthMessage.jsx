const messageStyles = {
  error: 'border-red-200 bg-red-50 text-red-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  info: 'border-gold-400/50 bg-white text-forest-900',
}

function AuthMessage({ type = 'error', children }) {
  return (
    <p className={`rounded-sm border px-3 py-2 text-xs ${messageStyles[type]}`}>
      {children}
    </p>
  )
}

export default AuthMessage