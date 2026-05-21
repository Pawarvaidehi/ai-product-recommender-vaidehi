import { useState } from "react";

const products = [
  {
    id: 1,
    name: "iPhone 13",
    category: "Phone",
    price: 799,
  },
  {
    id: 2,
    name: "Samsung Galaxy A54",
    category: "Phone",
    price: 450,
  },
  {
    id: 3,
    name: "MacBook Air M2",
    category: "Laptop",
    price: 1200,
  },
  {
    id: 4,
    name: "Dell Inspiron 15",
    category: "Laptop",
    price: 650,
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 399,
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = () => {
    setLoading(true);

    let filteredProducts = [];

    // Phone under $500
    if (
      query.toLowerCase().includes("phone") &&
      query.includes("500")
    ) {
      filteredProducts = products.filter(
        (product) =>
          product.category === "Phone" &&
          product.price < 500
      );
    }

    // Laptop
    else if (
      query.toLowerCase().includes("laptop")
    ) {
      filteredProducts = products.filter(
        (product) =>
          product.category === "Laptop"
      );
    }

    // Headphones
    else if (
      query
        .toLowerCase()
        .includes("headphone")
    ) {
      filteredProducts = products.filter(
        (product) =>
          product.category === "Headphones"
      );
    }

    // Default Search
    else {
      filteredProducts = products.filter(
        (product) =>
          product.name
            .toLowerCase()
            .includes(
              query.toLowerCase()
            ) ||
          product.category
            .toLowerCase()
            .includes(
              query.toLowerCase()
            )
      );
    }

    setRecommendations(filteredProducts);

    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h1>AI Product Recommendation System</h1>

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="I want a phone under $500"
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          style={{
            padding: "12px",
            width: "70%",
            marginRight: "10px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />

        <button
          onClick={getRecommendations}
          style={{
            padding: "12px 20px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {loading
            ? "Loading..."
            : "Recommend"}
        </button>
      </div>

      <h2>All Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{product.name}</h3>

            <p>
              Category: {product.category}
            </p>

            <p>
              Price: ${product.price}
            </p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recommended Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {recommendations.length > 0 ? (
          recommendations.map((product) => (
            <div
              key={product.id}
              style={{
                border: "2px solid green",
                padding: "15px",
                borderRadius: "10px",
                backgroundColor: "#f0fff4",
              }}
            >
              <h3>{product.name}</h3>

              <p>
                Category: {product.category}
              </p>

              <p>
                Price: ${product.price}
              </p>
            </div>
          ))
        ) : (
          <p>No recommendations yet</p>
        )}
      </div>
    </div>
  );
}