function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">🍏</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900">
              Food Explorer
            </h2>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed">
            Helping you make healthier food choices with transparent
            nutrition insights powered by OpenFoodFacts.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">
            Product
          </h3>

          <ul className="space-y-3 text-sm text-gray-500">
            <li className="hover:text-green-600 cursor-pointer">Browse</li>
            <li className="hover:text-green-600 cursor-pointer">Compare</li>
            <li className="hover:text-green-600 cursor-pointer">Healthy Picks</li>
            <li className="hover:text-green-600 cursor-pointer">History</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">
            Resources
          </h3>

          <ul className="space-y-3 text-sm text-gray-500">
            <li className="hover:text-green-600 cursor-pointer">Blog</li>
            <li className="hover:text-green-600 cursor-pointer">Guides</li>
            <li className="hover:text-green-600 cursor-pointer">API</li>
            <li className="hover:text-green-600 cursor-pointer">Support</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">
            Company
          </h3>

          <ul className="space-y-3 text-sm text-gray-500">
            <li className="hover:text-green-600 cursor-pointer">About</li>
            <li className="hover:text-green-600 cursor-pointer">Careers</li>
            <li className="hover:text-green-600 cursor-pointer">Privacy</li>
            <li className="hover:text-green-600 cursor-pointer">Terms</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Food Explorer. All rights reserved.</p>

          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-green-600">🌐</span>
            <span className="cursor-pointer hover:text-green-600">🐦</span>
            <span className="cursor-pointer hover:text-green-600">📸</span>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer