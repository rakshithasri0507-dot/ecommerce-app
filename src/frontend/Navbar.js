import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Rakshitha Store 🛍️</Link>
      <Link to="/cart" className="cart-btn">
        Cart ({cart.length})
      </Link>
    </nav>
  );
}

export default Navbar;