
import { useState } from "react";
import { useCart } from "../context/CartContext";

function Checkout({ onBack, onOrderPlaced }) {
  const { cart, cartTotal } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (Object.values(form).some((value) => !value.trim())) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    const order = {
      id: `BD-${Date.now()}`,
      customer: { ...form },
      items: cart.map((item) => ({ ...item })),
      total: cartTotal
    };

    onOrderPlaced(order);
  };

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <button className="checkout-back" onClick={onBack}>
          ← Back to Menu
        </button>

        <p className="eyebrow">ALMOST THERE</p>
        <h1>
          COMPLETE YOUR <span>ORDER.</span>
        </h1>
        <p>Fresh burgers are just one step away.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Details</h2>

          <div className="checkout-fields">
            <label>
              Full Name
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </label>

            <label>
              Email Address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Phone Number
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                maxLength={10}
              />
            </label>

            <label>
              Delivery Address
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House number, street, locality"
              />
            </label>

            <label>
              City
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />
            </label>

            <label>
              Pincode
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                maxLength={6}
              />
            </label>
          </div>

          {error && <p className="checkout-error">{error}</p>}

          <button type="submit" className="place-order-btn">
            Place Order →
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-summary-item" key={item._id}>
              <div>
                <h3>{item.name}</h3>
                <p>Qty: {item.quantity}</p>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="checkout-summary-total">
            <span>Subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <p className="checkout-note">
            Demo checkout — no payment or real order will be processed.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
