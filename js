import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// ✅ ProductCard Component
function ProductCard({ name, price, inStock }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p
        className={inStock ? "in-stock" : "out-of-stock"}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

// ✅ App Component – passing props dynamically
function App() {
  const products = [
    { name: "Wireless Headphones", price: 2499, inStock: true },
    { name: "Smart Watch", price: 4999, inStock: false },
    { name: "Bluetooth Speaker", price: 1599, inStock: true },
  ];

  return (
    <div className="container">
      <h1>Product List</h1>
      <div className="product-grid">
        {products.map((p, index) => (
          <ProductCard
            key={index}
            name={p.name}
            price={p.price}
            inStock={p.inStock}
          />
        ))}
      </div>
    </div>
  );
}

// ✅ Render the app
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// ✅ CSS (index.css)
