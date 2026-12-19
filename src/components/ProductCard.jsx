
import { Link } from "react-router-dom";
import Rating from "./Rating";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <h3>
          <Link to={`/product/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        <Rating rating={product.rating} />

        <div className="product-bottom">
          <p className="price">${product.price.toFixed(2)}</p>

          <button
            className="primary-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
