import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import ProductGrid from "../components/ProductGrid"
import SkeletonCard from "../components/SkeletonCard"
import EmptyState from "../components/EmptyState"
import Footer from "../components/Footer"

import { fetchProducts } from "../services/api"

function HealthyPicks() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    loadHealthyProducts()
  }, [])

  const loadHealthyProducts = async () => {
    try {
      setLoading(true)

      const data = await fetchProducts(1, "snacks")

      const healthy = data.filter((p) =>
        ["a", "b"].includes(p.grade?.toLowerCase())
      )

      setProducts(healthy)

    } catch {
      console.error("Failed to fetch healthy products")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#f7f9f8] min-h-screen">

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 pt-24 pb-24">

         <button
         onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition"
        >
         ← Back To Home
        </button>

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            🥗 Healthy Picks
          </h1>

          <p className="text-gray-600">
            Products with NutriScore A & B — the healthiest options.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && <EmptyState />}

        {!loading && products.length > 0 && (
          <ProductGrid products={products} />
        )}

      </section>

      <Footer />

    </div>
  )
}

export default HealthyPicks