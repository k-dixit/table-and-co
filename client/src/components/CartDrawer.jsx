
import { useCart } from "../context/CartContext";

function CartDrawer({ isOpen, onClose, onCheckout }) {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer-header">
          <div>
            <p className="eyebrow">YOUR SELECTION</p>
            <h2>YOUR CART.</h2>
            <span>{cartCount} items</span>
          </div>

          <button className="cart-close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty.</p>
            <span>Add something delicious!</span>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cart.map((item) => (
                <div className="drawer-item" key={item._id}>
                  <div className="drawer-item-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} each</p>

                    <div className="drawer-quantity">
                      <button
                        onClick={() => updateQuantity(item._id, -1)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item._id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="drawer-item-right">
                    <strong>
                      ₹{item.price * item.quantity}
                    </strong>

                    <button
                      className="drawer-remove"
                      onClick={() => removeFromCart(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Subtotal</span>
                <strong>₹{cartTotal}</strong>
              </div>

              <button className="drawer-checkout-btn" onClick={onCheckout}>
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
