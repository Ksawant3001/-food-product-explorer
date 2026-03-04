import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import ProductGrid from "../components/ProductGrid"
import SkeletonCard from "../components/SkeletonCard"
import EmptyState from "../components/EmptyState"
import useDebounce from "../hooks/useDebounce"
import Footer from "../components/Footer"
import Pagination from "../components/Pagination"

import {
  fetchProducts,
  fetchProductByBarcode,
  fetchProductsByCategory
} from "../services/api"

function Home() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [searchTerm, setSearchTerm] = useState("snacks")
  const [barcode, setBarcode] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [sortOption, setSortOption] = useState("")

  const debouncedSearch = useDebounce(searchTerm, 1000)

  // Load when category changes
  useEffect(() => {
  loadProducts(page, debouncedSearch)
}, [page,debouncedSearch, selectedCategory])

 const loadProducts = async (pageNumber, term) => {
  try {
    setLoading(true)
    setError(null)

    let data

    if (selectedCategory) {
      data = await fetchProductsByCategory(
        encodeURIComponent(selectedCategory),
        pageNumber
      )
    } else {
      data = await fetchProducts(pageNumber, term)
    }

    setProducts(data || [])

  } catch {
    setError("Failed to fetch products.")
  } finally {
    setLoading(false)
  }
}

  const handleBarcodeSearch = async () => {
    if (!barcode.trim()) return

    try {
      setLoading(true)

      const product = await fetchProductByBarcode(barcode)

      if (product) {
        navigate(`/product/${barcode}`)
      } else {
        setError("Product not found.")
      }

    } catch {
      setError("Error fetching product.")
    } finally {
      setLoading(false)
    }
  }

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    setPage(1)
  }

  // Sorting
  const sortedProducts = [...products].sort((a, b) => {
    if (sortOption === "name-asc") {
      return a.name.localeCompare(b.name)
    }

    if (sortOption === "name-desc") {
      return b.name.localeCompare(a.name)
    }

    if (sortOption === "grade-asc") {
      return (a.grade || "").localeCompare(b.grade || "")
    }

    if (sortOption === "grade-desc") {
      return (b.grade || "").localeCompare(a.grade || "")
    }

    return 0
  })

  return (
    <div className="bg-[#f7f9f8] min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="text-center pt-24 pb-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Discover What's Inside Your Food
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-12">
          Access millions of food products and their nutritional secrets
          using the OpenFoodFacts database.
        </p>

        {/* Search Box */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-4 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name (e.g. Greek Yogurt)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-green-400 outline-none"
          />

          <input
            type="text"
            placeholder="Search by barcode (e.g. 301762)"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            className="flex-1 px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-green-400 outline-none"
          />

          <button
           onClick={() => {
             if (barcode.trim()) {
               handleBarcodeSearch()
             } else {
               setSelectedCategory(null)
               setPage(1)
             }
           }}
           className="px-10 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition shadow-sm"
         >
           Search
         </button>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-24 flex flex-col lg:flex-row gap-12">

        <Sidebar
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />

        <div className="flex-1">

          {/* Header */}
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">
              Popular Products
            </h2>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                Sort By:
              </span>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-green-400 outline-none"
              >
                <option value="">Nutrition Grade</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="grade-asc">Nutrition Grade (A → E)</option>
                <option value="grade-desc">Nutrition Grade (E → A)</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-center text-red-500 mb-6">
              {error}
            </p>
          )}

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Empty */}
          {!loading && sortedProducts.length === 0 && (
            <EmptyState />
          )}

          {/* Products */}
          {!loading && sortedProducts.length > 0 && (
            <ProductGrid products={sortedProducts} />
          )}

          {!error &&  (
            <Pagination
              currentPage={page}
               onPageChange={(newPage) => {
                 setPage(newPage)
                 window.scrollTo({ top: 0, behavior: "smooth" })
              }}
             />
          )}
        </div>
      </section>

     <Footer />
    </div>
  )
}

export default Home