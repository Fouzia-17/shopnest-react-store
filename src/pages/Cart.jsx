import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import CartItem from '../components/CartItem.jsx';

export default function Cart() {
  const { items, grandTotal, itemCount, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="state-box">
        <p className="big-emoji">🛒</p>
        <h2>Your cart is empty</h2>
        <p className="muted">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Your Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
      <div className="cart-summary">
        <p className="grand-total">Grand Total: <strong>${grandTotal.toFixed(2)}</strong></p>
        <div className="cart-actions">
          <button className="btn btn-outline" onClick={clear}>Clear Cart</button>
          <Link to="/" className="btn btn-outline">Continue Shopping</Link>
        </div>
      </div>
    </section>
  );
}
