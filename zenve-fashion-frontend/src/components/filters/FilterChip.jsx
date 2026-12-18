function FilterChip({ label, icon: Icon, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-sm border px-5 py-2 text-[13.5px] transition duration-200 active:scale-95 ${
        isActive
          ? 'border-forest-900 bg-forest-900 text-white'
          : 'border-line bg-white text-forest-950 hover:border-forest-900'
      }`}
    >
      {Icon && <Icon size={16} />}
      {label}
    </button>
  )
}

export default FilterChip