import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { fetchSearchSuggestions } from '../../api/productApi'

const labelOf = (item) => (typeof item === 'string' ? item : item.keyword ?? item.name ?? item.title ?? '')

function GlobalSearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const word = query.trim()
    const timer = setTimeout(() => {
      if (word.length < 2) return setSuggestions([])
      fetchSearchSuggestions(word, 6)
        .then((data) => setSuggestions((Array.isArray(data) ? data : data?.suggestions || []).map(labelOf).filter(Boolean)))
        .catch(() => setSuggestions([]))
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  const go = (text) => {
    const word = text.trim()
    if (!word) return
    setQuery(word)
    setOpen(false)
    navigate(`/search?q=${encodeURIComponent(word)}`)
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); go(query) }} role="search" className="relative flex w-full">
      <input
        type="search"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        placeholder="Search for men, women, pets and twinning sets"
        className="w-full rounded-l-sm bg-white px-4 py-2.5 text-sm text-forest-950 outline-none transition focus:ring-[3px] focus:ring-gold-400/60"
      />
      <button type="submit" aria-label="Search" className="flex w-12 shrink-0 items-center justify-center rounded-r-sm bg-gold-400 text-forest-950 transition hover:bg-gold-300">
        <Search size={18} />
      </button>

      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-40 mt-1 border border-line bg-white py-1 text-forest-950 shadow-xl">
          {suggestions.map((s) => (
            <li key={s}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => go(s)} className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-ivory">
                <Search size={14} className="text-muted" /> {s}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default GlobalSearch
