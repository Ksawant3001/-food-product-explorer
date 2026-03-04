import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { fetchProductByBarcode } from "../services/api"
import Footer from "../components/Footer"

function ProductDetail() {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProduct()
  }, [barcode])

  const loadProduct = async () => {
    try {
      setLoading(true)
      const data = await fetchProductByBarcode(barcode)

      if (!data) {
        setError("Product not found.")
      } else {
        setProduct(data)
      }
    } catch {
      setError("Failed to fetch product.")
    } finally {
      setLoading(false)
    }
  }

  const getGradeColor = (grade) => {
    const g = (grade || "").toUpperCase()
    if (g === "A") return "bg-green-500"
    if (g === "B") return "bg-yellow-400"
    if (g === "C") return "bg-orange-500"
    return "bg-red-500"
  }

  if (loading) {
    return (
      <div className="bg-[#f7f9f8] min-h-screen">
        <Navbar />
        <div className="text-center mt-24 text-gray-500">
          Loading product...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-[#f7f9f8] min-h-screen">
        <Navbar />
        <div className="text-center mt-24 text-red-500">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#f7f9f8] min-h-screen">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-10 text-green-600 font-medium hover:underline"
        >
          ← Back
        </button>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mb-16">

          {/* Image Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 flex items-center justify-center">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[400px] object-contain"
              />
            ) : (
              <div className="text-gray-400">
                No Image Available
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>

            <div className="flex justify-between items-start mb-6">
              <h1 className="text-3xl font-bold text-gray-900">
                {product.name}
              </h1>

              <span
                className={`px-4 py-2 text-white font-bold rounded-xl ${getGradeColor(
                  product.grade
                )}`}
              >
                {product.grade?.toUpperCase()}
              </span>
            </div>

            <p className="text-gray-500 mb-8">
              {product.brand || "Unknown Brand"}
            </p>

            {/* Ingredients Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-3">
                Ingredients
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {product.ingredients || "No ingredient information available."}
              </p>
            </div>

            {/* Labels Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-3">
                Labels
              </h2>
              <p className="text-gray-600 text-sm">
                {product.labels || "No labels available."}
              </p>
            </div>

          </div>
        </div>

        {/* Nutrition Section */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold mb-8">
            Nutritional Values (per 100g)
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Energy</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["energy-kcal_100g"] || "N/A"} kcal
              </p>
            </div>

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Fat</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["fat_100g"] || "N/A"} g
              </p>
            </div>

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Carbohydrates</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["carbohydrates_100g"] || "N/A"} g
              </p>
            </div>

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Protein</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["proteins_100g"] || "N/A"} g
              </p>
            </div>

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Salt</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["salt_100g"] || "N/A"} g
              </p>
            </div>

            <div className="border border-gray-100 rounded-xl p-4 hover:border-green-600">
              <p className="text-gray-500">Sugar</p>
              <p className="font-semibold text-gray-800">
                {product.nutriments?.["sugars_100g"] || "N/A"} g
              </p>
            </div>

          </div>
        </div>

      </div>
        <Footer />
    </div>
  )
}

export default ProductDetail