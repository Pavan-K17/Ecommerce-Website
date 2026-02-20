import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const placeOrder = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      {cart.map(item => (
        <p key={item.id}>
          {item.name} × {item.qty}
        </p>
      ))}

      <button className="btn" onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
};

export default Checkout;
