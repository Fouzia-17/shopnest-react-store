import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CartItem({ item }) {
  const { increase, decrease, remove } = useCart();
  return (
    <li className="cart-item">
      <img src={item.image} alt={item.title} />
      <div className="cart-info">
        <Link to={`/product/${item.id}`} className="card-title">{item.title}</Link>
        <p className="muted">${item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button onClick={() => decrease(item.id)} aria-label={`Decrease quantity of ${item.title}`}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => increase(item.id)} aria-label={`Increase quantity of ${item.title}`}>+</button>
      </div>
      <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
      <button className="btn-remove" onClick={() => remove(item.id)} aria-label={`Remove ${item.title}`}>🗑️</button>
    </li>
  );
}
