import ProductCard from "./ProductCard"

function ProductGrid({ products = [] }) {
  if (!products.length) return null

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        2xl:grid-cols-4
        gap-6
        transition-all
      "
    >
      {products.map((product) => (
        <ProductCard
          key={product.code}
          product={product}
        />
      ))}
    </div>
  )
}

export default ProductGrid