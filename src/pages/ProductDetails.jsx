import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { useCart } from '../context/CartContext.jsx';
import Rating from '../components/Rating.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`https://fakestoreapi.com/products/${id}`);
  const { addToCart } = useCart();

  if (loading) return <Loader text="Loading product..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!product || !product.id) {
    return (
      <div className="state-box">
        <p>Product not found.</p>
        <Link to="/" className="btn">Back to products</Link>
      </div>
    );
  }

  return (
    <section className="details">
      <Link to="/" className="back-link">← Back to products</Link>
      <div className="details-grid">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-info">
          <span className="chip">{product.category}</span>
          <h1>{product.title}</h1>
          <Rating rate={product.rating.rate} count={product.rating.count} />
          <p className="price big">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>
          <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </section>
  );
}
