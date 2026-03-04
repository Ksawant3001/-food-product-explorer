🍏 Food Product Explorer

A responsive React web application that allows users to explore food products using the OpenFoodFacts API.

Users can search for products by name or barcode, filter by category, sort products by various criteria, and view detailed nutritional information.

This project was built as part of a frontend development assignment to demonstrate API integration, component-based architecture, performance optimization, and responsive UI development.

🌐 Live Demo

https://food-explorer-nutri.netlify.app/

🛠 Tech Stack
Frontend

React (Vite)

React Router

Axios

Styling

TailwindCSS

API

OpenFoodFacts Public API

Deployment

Netlify

✨ Features Implemented
1. Homepage Product Listing

The homepage displays food products fetched from the OpenFoodFacts API.

Each product card displays:

Product Image

Product Name

Brand

Category

Ingredients

Nutrition Grade (NutriScore)

Products are displayed in a responsive grid layout.

2. Search by Product Name

Users can search for food products using a search bar.

Example searches:

snacks

chocolate

milk

yogurt

The search feature calls the OpenFoodFacts API:

https://world.openfoodfacts.org/cgi/search.pl

To improve performance, debouncing is implemented to prevent excessive API requests while typing.

3. Barcode Search

Users can search for a specific product using its barcode.

Example barcode:

737628064502

API used:

https://world.openfoodfacts.org/api/v0/product/{barcode}.json

If the product exists, the user is redirected to the Product Detail Page.

4. Category Filter

Products can be filtered by category using a sidebar filter.

Categories are dynamically extracted from the API response.

Example categories:

beverages

snacks

dairy

desserts

cheeses

When a category is selected, products are fetched using:

https://world.openfoodfacts.org/category/{category}.json
5. Sorting

Users can sort products using the sorting dropdown.

Sorting options include:

Product Name (A → Z)

Product Name (Z → A)

Nutrition Grade (A → E)

Nutrition Grade (E → A)

Sorting is performed client-side for faster performance.

6. Product Detail Page

Clicking on a product opens a detailed product page.

The page displays:

Product Image

Product Name

Brand

Ingredients

Labels (e.g. vegan, vegetarian)

Nutrition Grade

Nutritional values per 100g:

Energy

Fat

Carbohydrates

Protein

Sugar

Salt

7. Pagination

Products are paginated to avoid loading large datasets at once.

Each request fetches:

12 products per page

Users can navigate between pages using the pagination component.

8. Responsive Design

The application is fully responsive and optimized for:

Desktop

Tablet

Mobile devices

TailwindCSS utilities were used to implement responsive layouts.

⚡ Performance Optimizations

To improve performance and reduce unnecessary API calls, caching is implemented.

Three caches are used:

Product Cache

Stores product details fetched by barcode.

productCache
Product List Cache

Stores search results.

listCache
Category Product Cache

Stores products fetched by category.

categoryCache

These caches prevent repeated API requests when navigating between pages.

📊 Data Mapping Strategy

The OpenFoodFacts dataset contains multilingual fields.

To ensure English-first rendering, fallback logic is used:

name:
product_name_en || product_name

ingredients:
ingredients_text_en || ingredients_text

This ensures readable product information even when English translations are missing.

🔗 API Endpoints Used
Search Products
https://world.openfoodfacts.org/cgi/search.pl
Get Product by Barcode
https://world.openfoodfacts.org/api/v0/product/{barcode}.json
Get Products by Category
https://world.openfoodfacts.org/category/{category}.json

Base API URL:

https://world.openfoodfacts.org/
📂 Project Structure
src
│
├── components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── Pagination.jsx
│   ├── SkeletonCard.jsx
│   ├── EmptyState.jsx
│   └── Footer.jsx
│
├── pages
│   ├── Home.jsx
│   └── ProductDetail.jsx
│
├── services
│   └── api.js
│
├── hooks
│   └── useDebounce.js
│
├── App.jsx
└── main.jsx
⚠️ Known API Limitations

OpenFoodFacts is a community-maintained dataset.

Because of this:

Some products may have missing fields

Some products may contain non-English data

Some endpoints may occasionally respond slowly

Fallback logic is implemented to handle these situations gracefully.

🚀 How To Run The Project

Clone the repository

git clone <repo-link>

Install dependencies

npm install

Start development server

npm run dev

Open in browser

http://localhost:5173
⏱ Time Taken

Approximate development time:

12 – 15 hours

This includes:

UI development

API integration

caching optimization

pagination

sorting

debugging API inconsistencies

🔮 Future Improvements

Potential improvements include:

Infinite scroll instead of pagination

Advanced category API integration

Product comparison feature

Nutrition visualization charts

Offline caching support

👨‍💻 Author

Frontend Developer
React • JavaScript • UI Development

GitHub
https://github.com/Ksawant3001
