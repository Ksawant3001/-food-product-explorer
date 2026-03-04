export default function EmptyState() {
  return (
    <div className="text-center py-20">
      <div className="text-5xl mb-4">🍔</div>
      <h2 className="text-xl font-semibold mb-2">
        No Products Found
      </h2>
      <p className="text-gray-500">
        Try changing filters or search term.
      </p>
    </div>
  );
}