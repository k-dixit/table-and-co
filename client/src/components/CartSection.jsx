import { useCart } from "../context/CartContext";

function CartSection() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <section className="cart-section" id="cart">
      <h2>YOUR <span>CART.</span></h2>

      {cart.length === 0 ? (
        <p>Your cart is empty. Add something delicious!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price} each</p>
              </div>

              <button onClick={() => updateQuantity(item._id, -1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item._id, 1)}>+</button>

              <strong>₹{item.price * item.quantity}</strong>

              <button onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{cartTotal}</h3>
        </>
      )}
    </section>
  );
}

export default CartSection;