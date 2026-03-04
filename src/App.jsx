import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ProductDetail from "./pages/ProductDetail"
import HealthyPicks from "./pages/HealthyPicks"

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:barcode" element={<ProductDetail />} />
        <Route path="/healthy" element={<HealthyPicks />} />
      </Routes>
    </div>
  )
}

export default App