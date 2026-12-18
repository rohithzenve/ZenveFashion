import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'

function GlobalSearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedQuery = query.trim()
    if (!trimmedQuery) return

    navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`)
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="flex w-full">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for men, women, pets and twinning sets"
        className="w-full rounded-l-sm bg-white px-4 py-2.5 text-sm text-forest-950 outline-none transition focus:ring-[3px] focus:ring-gold-400/60"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex w-12 shrink-0 items-center justify-center rounded-r-sm bg-gold-400 text-forest-950 transition hover:bg-gold-300"
      >
        <Search size={18} />
      </button>
    </form>
  )
}

export default GlobalSearch