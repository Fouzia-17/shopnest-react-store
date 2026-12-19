
import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const {
    data: products,
    loading,
    error
  } = useFetch("https://fakestoreapi.com/products");

  const {
    data: categories
  } = useFetch("https://fakestoreapi.com/products/categories");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    if (search.trim()) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter(
        product => product.category === selectedCategory
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "az") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, search, selectedCategory, sort]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="home-page">
      <div className="hero">
        <div>
          <p className="hero-tag">WELCOME TO SHOPNEST</p>
          <h1>Everything you love, all in one place.</h1>
          <p>
            Discover great products for your everyday needs.
          </p>
          <a href="#products" className="hero-button">
            Explore Products →
          </a>
        </div>
        <div className="hero-icon">🛍️</div>
      </div>

      <div className="shopping-benefits">
        <div>🚚 <span>Easy Shopping</span></div>
        <div>⭐ <span>Quality Products</span></div>
        <div>💳 <span>Simple Checkout</span></div>
      </div>

      <div id="products" className="products-heading">
        <div>
          <p className="small-heading">OUR COLLECTION</p>
          <h2>Popular Products</h2>
        </div>
        <span>{filteredProducts.length} products</span>
      </div>

      <Filters
        categories={categories || []}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />

      {filteredProducts.length === 0 ? (
        <p className="empty-message">No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
