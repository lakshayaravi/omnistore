
import { Link } from "react-router-dom";
import Header from "../components/Header";
import "./OrderHistory.css";

function OrderHistory() {
  let orders = [];

  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("omnistore_orders") || "[]"
    );

    orders = Array.isArray(savedOrders) ? savedOrders : [];
  } catch {
    orders = [];
  }

  function formatPrice(price) {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "USD"
    });
  }

  return (
    <>
      <Header />

      <main className="order-history-page">
        <section className="order-history-heading">
          <span>YOUR OMNISTORE ACCOUNT</span>
          <h1>Order History</h1>
          <p>Keep track of your shopping activity.</p>
        </section>

        {orders.length === 0 ? (
          <section className="orders-empty">
            <div className="orders-empty-icon">◇</div>
            <h2>No orders yet</h2>
            <p>Your placed demo orders will appear here.</p>

            <Link to="/" className="orders-shop-button">
              Explore Products →
            </Link>
          </section>
        ) : (
          <section className="orders-list">
            <div className="orders-count">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </div>

            {orders.map((order) => (
              <article className="order-history-card" key={order.orderId}>
                <div className="order-card-header">
                  <div>
                    <span>ORDER ID</span>
                    <h3>{order.orderId}</h3>
                  </div>

                  <span className="order-status">{order.status}</span>
                </div>

                <div className="order-card-info">
                  <div>
                    <span>ORDER DATE</span>
                    <p>
                      {new Date(order.orderDate).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <span>PAYMENT METHOD</span>
                    <p>
                      {order.payment === "cod"
                        ? "Cash on Delivery"
                        : "Demo UPI"}
                    </p>
                  </div>

                  <div>
                    <span>DELIVERY</span>
                    <p>
                      {order.shipping === "express"
                        ? "Express"
                        : "Standard"}
                    </p>
                  </div>

                  <div>
                    <span>TOTAL</span>
                    <p className="order-card-total">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>

                <div className="order-card-products">
                  {order.items.map((item) => (
                    <div className="order-history-product" key={item.id}>
                      <img
                        src={item.thumbnail || item.image}
                        alt={item.title}
                      />

                      <div>
                        <h4>{item.title}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <strong>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/orders/${order.orderId}`}
                  className="view-order-details"
                >
                  View Order Details →
                </Link>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

export default OrderHistory;
