import { useEffect, useState } from "react"
import { fetchCategories } from "../services/api"

function Sidebar({ selectedCategory, onSelectCategory }) {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      setLoading(true)
      const data = await fetchCategories()
      setCategories(data || [])
    } catch {
      console.error("Failed to fetch categories")
    } finally {
      setLoading(false)
    }
  }

  return (
    <aside className="w-full lg:w-64">

      <div className="mb-6 flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <h3 className="font-semibold text-gray-900 text-lg">
          Categories
        </h3>
      </div>

      {loading && (
        <p className="text-sm text-gray-500 mb-4">
          Loading categories...
        </p>
      )}

      <div className="flex flex-wrap lg:flex-col gap-2 mb-10">

        {/* All Products */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition text-left
            ${
              !selectedCategory
                ? "bg-green-500 text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
        >
          All Products
        </button>

        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => onSelectCategory(category.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition text-left
              ${
                selectedCategory === category.value
                  ? "bg-green-500 text-white shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
          >
            {category.label}
          </button>
        ))}

      </div>

      <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
        <p className="text-xs font-semibold text-green-600 mb-2 uppercase">
          Pro Tip
        </p>

        <p className="text-sm text-gray-600 leading-relaxed">
          Nutri-Score <span className="font-semibold">'A'</span> represents the
          healthiest choices within a food category.
        </p>
      </div>

    </aside>
  )
}

export default Sidebar