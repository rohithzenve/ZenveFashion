import { ChevronLeft, ChevronRight } from 'lucide-react'

const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  if (start > 2) pages.push('start-gap')
  for (let page = start; page <= end; page++) pages.push(page)
  if (end < totalPages - 1) pages.push('end-gap')

  pages.push(totalPages)
  return pages
}

const arrowButtonClasses =
  'flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-white text-forest-900 transition hover:border-forest-900 disabled:cursor-not-allowed disabled:opacity-40'

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const pageNumbers = getPageNumbers(currentPage, totalPages)

  return (
    <nav className="mt-14 flex items-center justify-center gap-2">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={arrowButtonClasses}
      >
        <ChevronLeft size={16} />
      </button>

      {pageNumbers.map((page) =>
        typeof page === 'string' ? (
          <span key={page} className="px-1 text-muted">
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`h-10 w-10 rounded-sm border text-sm transition active:scale-95 ${
              page === currentPage
                ? 'border-forest-900 bg-forest-900 text-white'
                : 'border-line bg-white text-forest-950 hover:border-forest-900'
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={arrowButtonClasses}
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  )
}

export default Pagination