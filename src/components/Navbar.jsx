import { Link } from "react-router-dom"

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left Section - Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">🍏</span>
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Food Explorer
          </h2>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-green-600 transition">
            History
          </Link>
          <Link to="/healthy" className="hover:text-green-600 transition">
            Healthy Picks
          </Link>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          <button className="px-5 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition">
            Sign Up
          </button>

          {/* Profile Circle */}
          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200">
            <span className="text-gray-500 text-sm">👤</span>
          </div>

        </div>
      </div>
    </header>
  )
}

export default Navbar