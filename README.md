
<div align="center">

# 🍏 Food Product Explorer

> A responsive React web application that allows users to explore food products using the OpenFoodFacts API with advanced search, filtering, and detailed nutritional insights.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Now-brightgreen?style=for-the-badge&logo=netlify)](https://food-explorer-nutri.netlify.app/)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## 📋 Table of Contents

- [✨ Overview](#overview)
- [🚀 Quick Start](#quick-start)
- [🛠️ Tech Stack](#tech-stack)
- [✅ Features](#features)
- [📊 Project Architecture](#project-architecture)
- [⚡ Performance](#performance)
- [🔗 API Integration](#api-integration)
- [🚧 Known Limitations](#known-limitations)
- [🔮 Future Roadmap](#future-roadmap)
- [👨‍💻 Author](#author)

---

## ✨ Overview

**Food Product Explorer** is a modern, full-featured web application built with React that enables users to discover and analyze food products. Whether you're searching by product name, barcode, or browsing by category, this app provides comprehensive nutritional information with an intuitive and responsive user interface.

### Key Highlights
- 🔍 **Smart Search** with debounced API calls
- 🏷️ **Barcode Lookup** for quick product identification
- 🎯 **Dynamic Filtering** by category
- ⚡ **Intelligent Caching** for optimal performance
- 📱 **Fully Responsive** design for all devices
- 🎨 **Beautiful UI** with TailwindCSS

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Ksawant3001/-food-product-explorer.git
cd food-product-explorer

# Install dependencies
npm install

# Start development server
npm run dev

# Open in your browser
# http://localhost:5173
```

### Build for Production
```bash
npm run build
```

---

## 🛠️ Tech Stack

<div align="center">

| Category | Technologies |
|----------|--------------|
| **Frontend** | React (Vite), React Router, Axios |
| **Styling** | TailwindCSS, Responsive Design |
| **API** | OpenFoodFacts Public API |
| **Deployment** | Netlify |
| **Performance** | Debouncing, Caching, Pagination |

</div>

---

## ✅ Features

### 1. 🏠 Homepage Product Listing
Displays a responsive grid of food products fetched from OpenFoodFacts API.

**Product Information:**
- Product Image
- Product Name & Brand
- Category
- Ingredients Overview
- NutriScore Grade
- Responsive Grid Layout

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Product   │  │   Product   │  │   Product   │
│   Card 1    │  │   Card 2    │  │   Card 3    │
└─────────────┘  └─────────────┘  └─────────────┘
```

---

### 2. 🔍 Search by Product Name
Find products instantly with a powerful search feature.

**Features:**
- Real-time search with debouncing
- Optimized API requests
- Fast performance

**Example Searches:**
```
snacks  →  chocolate  →  milk  →  yogurt
```

**API Endpoint:**
```
https://world.openfoodfacts.org/cgi/search.pl
```

---

### 3. 📱 Barcode Search
Look up specific products using their barcode.

**How it works:**
1. Enter barcode (e.g., `737628064502`)
2. App queries OpenFoodFacts API
3. Automatically redirects to Product Detail Page

**API Endpoint:**
```
https://world.openfoodfacts.org/api/v0/product/{barcode}.json
```

---

### 4. 🎯 Category Filter
Browse products by category with a dynamic sidebar filter.

**Available Categories:**
- 🥤 Beverages
- 🍿 Snacks
- 🥛 Dairy
- 🍰 Desserts
- 🧀 Cheeses

**API Endpoint:**
```
https://world.openfoodfacts.org/category/{category}.json
```

---

### 5. 📊 Sorting Options
Sort products by your preference with multiple options.

**Sort By:**
| Option | Description |
|--------|-------------|
| A → Z | Product Name (Ascending) |
| Z → A | Product Name (Descending) |
| A → E | NutriScore (Best to Worst) |
| E → A | NutriScore (Worst to Best) |

*Sorting performed client-side for instant results*

---

### 6. 📄 Product Detail Page
View comprehensive product information.

**Displays:**
- 🖼️ High-quality Product Image
- 📝 Product Name, Brand & Category
- 🌾 Ingredients List
- 🏷️ Labels (Vegan, Vegetarian, etc.)
- ⭐ NutriScore Grade
- 📋 Nutritional Values per 100g:
  - Energy (kcal)
  - Fat (g)
  - Carbohydrates (g)
  - Protein (g)
  - Sugar (g)
  - Salt (g)

---

### 7. 📖 Pagination
Browse through large datasets efficiently.

**Details:**
- 12 products per page
- Easy navigation between pages
- Prevents large dataset loading

---

### 8. 📱 Responsive Design
Optimized for all screen sizes.

```
🖥️  Desktop (1920px+)
💻  Laptop (1024px+)
📱  Tablet (768px+)
📲  Mobile (320px+)
```

All layouts built with **TailwindCSS** utilities for consistent, adaptive design.

---

## 📊 Project Architecture

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation header
│   ├── Sidebar.jsx         # Category filter
│   ├── ProductCard.jsx     # Product card component
│   ├── ProductGrid.jsx     # Grid layout container
│   ├── Pagination.jsx      # Page navigation
│   ├── SkeletonCard.jsx    # Loading skeleton
│   ├── EmptyState.jsx      # No results state
│   └── Footer.jsx          # Footer section
│
├── pages/
│   ├── Home.jsx            # Homepage
│   └── ProductDetail.jsx   # Product details page
│
├── services/
│   └── api.js              # API integration & caching
│
├── hooks/
│   └── useDebounce.js      # Debounce hook
│
├── App.jsx                 # Main app component
└── main.jsx                # Entry point
```

---

## ⚡ Performance

### Caching Strategy

We implement a **3-tier caching system** to minimize API calls and maximize performance:

| Cache Type | Purpose | Key |
|-----------|---------|-----|
| **Product Cache** | Store barcode-fetched products | `productCache` |
| **List Cache** | Store search results | `listCache` |
| **Category Cache** | Store category products | `categoryCache` |

**Benefits:**
- ✅ Reduced API requests
- ✅ Faster navigation
- ✅ Improved user experience
- ✅ Lower bandwidth usage

### Data Mapping

**Multilingual Field Handling:**
The OpenFoodFacts API returns data in multiple languages. We prioritize English with fallback logic:

```javascript
// English-first approach
name: product_name_en || product_name
ingredients: ingredients_text_en || ingredients_text
```

This ensures readable product information even when English translations are unavailable.

---

## 🔗 API Integration

### Base URL
```
https://world.openfoodfacts.org/
```

### Endpoints Used

#### 🔍 Search Products
```
GET /cgi/search.pl?query={search_term}
```

#### 📱 Get Product by Barcode
```
GET /api/v0/product/{barcode}.json
```

#### 🎯 Get Products by Category
```
GET /category/{category}.json
```

---

## 🚧 Known Limitations

⚠️ **OpenFoodFacts** is a community-maintained dataset. Please be aware of:

| Issue | Impact | Solution |
|-------|--------|----------|
| Missing Fields | Some products lack complete data | Graceful fallbacks implemented |
| Non-English Data | Text may not be in English | English-first mapping with fallbacks |
| Slow Responses | Some endpoints respond slowly | Caching & debouncing implemented |

---

## 🔮 Future Roadmap

Planned enhancements to make this project even better:

- [ ] 📜 **Infinite Scroll** - Replace pagination with smooth scrolling
- [ ] 🔗 **Advanced Category API** - More granular filtering options
- [ ] 🔄 **Product Comparison** - Compare nutritional values side-by-side
- [ ] 📊 **Nutrition Charts** - Visual representation of nutritional data
- [ ] 💾 **Offline Support** - Cache products for offline viewing
- [ ] 🌐 **Multi-language** - Support multiple languages
- [ ] ⭐ **Favorites** - Save favorite products locally
- [ ] 📈 **Analytics** - Track user search patterns

---

## ⏱️ Development Timeline

**Total Development Time: 12-15 hours**

| Task | Hours |
|------|-------|
| UI Development | 4-5h |
| API Integration | 3-4h |
| Caching & Optimization | 2-3h |
| Pagination & Sorting | 1-2h |
| Responsive Design | 2-3h |
| Debugging & Testing | 2-3h |

---

## 👨‍💻 Author

**Kunal Sawant**

Frontend Developer passionate about React, JavaScript, and creating beautiful user experiences.

### Connect
[![GitHub](https://img.shields.io/badge/GitHub-Ksawant3001-black?style=flat-square&logo=github)](https://github.com/Ksawant3001)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue?style=flat-square)](https://github.com/Ksawant3001)

---

<div align="center">

### ⭐ If you found this project helpful, please give it a star!

Made with ❤️ by [Ksawant3001](https://github.com/Ksawant3001)

</div>
=======
(add website logo)
