function Pagination({ currentPage, onPageChange }) {

  const totalVisible = 5

  const pages = []

  const start = Math.max(1, currentPage - 2)
  const end = start + totalVisible - 1

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-16">

      {/* Prev */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`px-4 py-2 rounded-lg border text-sm
          ${
            currentPage === 1
              ? "border-gray-200 text-gray-400 cursor-not-allowed"
              : "border-gray-300 hover:bg-gray-100"
          }`}
      >
        ← Prev
      </button>

      {/* Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg text-sm
            ${
              page === currentPage
                ? "bg-green-500 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 text-sm"
      >
        Next →
      </button>

    </div>
  )
}

export default Pagination