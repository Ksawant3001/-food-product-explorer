import { useNavigate } from "react-router-dom"

function ProductCard({ product }) {
  const navigate = useNavigate()

  const getGradeColor = (grade) => {
    const g = (grade || "").toUpperCase()
    if (g === "A") return "bg-green-500"
    if (g === "B") return "bg-yellow-400"
    if (g === "C") return "bg-orange-500"
    return "bg-red-500"
  }

  return (
    <div
      onClick={() => navigate(`/product/${product.code}`)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition cursor-pointer overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {/* Grade Badge */}
        <span
          className={`absolute top-4 right-4 px-3 py-1 text-white font-bold rounded-lg ${getGradeColor(product.grade)}`}
        >
          {product.grade?.toUpperCase()}
        </span>
      </div>

      <div className="p-5">

        <p className="text-green-600 text-xs font-semibold mb-2 uppercase">
          {product.categories || "Category"}
        </p>

        <h3 className="font-bold text-lg mb-2 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
          {product.ingredients || "No ingredient data available"}
        </p>

        <div className="flex justify-end">
          <span className="text-green-600 font-semibold">
            Details →
          </span>
        </div>

      </div>
    </div>
  )
}

export default ProductCard