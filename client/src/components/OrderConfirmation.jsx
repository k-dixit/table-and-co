
function OrderConfirmation({ order, onBackHome }) {
  return (
    <section className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-icon">✓</div>

        <p className="eyebrow">ORDER CONFIRMED</p>
        <h1>
          THANK YOU, <span>{order.customer.fullName}!</span>
        </h1>

        <p className="confirmation-description">
          Your demo order has been placed successfully.
        </p>

        <div className="confirmation-details">
          <p>
            Order ID: <strong>{order.id}</strong>
          </p>
          <p>
            Total: <strong>₹{order.total}</strong>
          </p>
          <p>
            Delivery Address:{" "}
            <strong>
              {order.customer.address}, {order.customer.city} -{" "}
              {order.customer.pincode}
            </strong>
          </p>
        </div>

        <button className="place-order-btn" onClick={onBackHome}>
          Back to Home →
        </button>
      </div>
    </section>
  );
}

export default OrderConfirmation;
