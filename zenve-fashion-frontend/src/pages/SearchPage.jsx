import { useSearchParams } from 'react-router-dom'
import ComingSoonPage from './ComingSoonPage'

function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const message = query
    ? `Search results for "${query}" will appear here soon.`
    : 'Type something in the search bar to find products.'

  return <ComingSoonPage title="Search results" message={message} />
}

export default SearchPage