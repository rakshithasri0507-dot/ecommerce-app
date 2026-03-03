import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, total } =
    useContext(CartContext);

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item._id} className="cart-item">
          <h4>{item.name}</h4>
          <div>
            <button onClick={() => decreaseQty(item._id)}>-</button>
            {item.quantity}
            <button onClick={() => increaseQty(item._id)}>+</button>
          </div>
          <p>₹{item.price * item.quantity}</p>
          <button onClick={() => removeFromCart(item._id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;