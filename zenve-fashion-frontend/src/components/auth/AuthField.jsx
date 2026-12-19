function AuthField({ id, label, icon: Icon, error, ...inputProps }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-forest-900"
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          size={17}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          {...inputProps}
          className={`w-full rounded-sm border bg-white py-3 pl-10 pr-3 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
            error ? 'border-red-400' : 'border-line'
          }`}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

export default AuthField