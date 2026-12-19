
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header>
      <div className="navbar">
        <div className="nav-content">
          <Link to="/" className="logo">
            Shop<span>Nest</span>
          </Link>

          <div className="delivery">
            <small>Welcome to</small>
            <strong>Your Shopping Store</strong>
          </div>

          <nav>
            <NavLink to="/">Home</NavLink>

            <NavLink to="/cart" className="cart-link">
              🛒 Cart
              <span className="cart-badge">{cartCount}</span>
            </NavLink>
          </nav>
        </div>
      </div>

      <div className="category-navbar">
        <span>☰ All Categories</span>
        <Link to="/">Today's Shopping</Link>
        <Link to="/">Electronics</Link>
        <Link to="/">Fashion</Link>
        <Link to="/">Jewellery</Link>
      </div>
    </header>
  );
}

export default Navbar;
