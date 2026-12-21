import { useEffect, useState } from 'react'
import { fetchFilterOptions } from '../api/filterApi'

const empty = { categories: [], brands: [], sizes: [], colours: [], price: { min: 0, max: 0 } }

// options change with audience, so a men page never lists dog sizes
function useFilterOptions({ audience, twinFor, petType }) {
  const [options, setOptions] = useState(empty)

  useEffect(() => {
    let cancelled = false
    fetchFilterOptions({ audience, twinFor, petType })
      .then((data) => { if (!cancelled) setOptions(data) })
      .catch(() => { if (!cancelled) setOptions(empty) })
    return () => { cancelled = true }
  }, [audience, twinFor, petType])

  return options
}

export default useFilterOptions
