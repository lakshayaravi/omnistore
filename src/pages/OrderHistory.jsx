
import { Link } from "react-router-dom";
import "./OrderHistory.css";

const FALLBACK_IMAGE =
  "https://placehold.co/300x300/f2f4f7/333333?text=OmniStore";

function getOrders() {
  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("omnistore_orders") || "[]"
    );

    if (!Array.isArray(savedOrders)) return [];

    return savedOrders.filter(
      (order) =>
        order &&
        order.orderId &&
        Array.isArray(order.items)
    );
  } catch {
    return [];
  }
}

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function OrderHistory() {
  const orders = getOrders();

  return (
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
            <article
              className="order-history-card"
              key={order.orderId}
            >
              <div className="order-card-header">
                <div>
                  <span>ORDER ID</span>
                  <h3>{order.orderId}</h3>
                </div>

                <span className="order-status">
                  {order.status || "Demo order placed"}
                </span>
              </div>

              <div className="order-card-info">
                <div>
                  <span>ORDER DATE</span>
                  <p>
                    {order.orderDate &&
                    !Number.isNaN(Date.parse(order.orderDate))
                      ? new Date(order.orderDate).toLocaleDateString()
                      : "Date unavailable"}
                  </p>
                </div>

                <div>
                  <span>PAYMENT METHOD</span>
                  <p>
                    {order.payment === "cod"
                      ? "Cash on Delivery (Demo)"
                      : "UPI (Demo)"}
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
                {order.items.map((item, index) => {
                  const quantity = Number(item.quantity) || 1;
                  const price = Number(item.price) || 0;

                  return (
                    <div
                      className="order-history-product"
                      key={`${item.id || item.title}-${index}`}
                    >
                      <img
                        src={
                          item.thumbnail ||
                          item.images?.[0] ||
                          item.image ||
                          FALLBACK_IMAGE
                        }
                        alt={item.title || "Ordered product"}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />

                      <div>
                        <h4>{item.title || "Product"}</h4>
                        <p>Quantity: {quantity}</p>
                        <strong>
                          {formatPrice(price * quantity)}
                        </strong>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                to={`/orders/${encodeURIComponent(order.orderId)}`}
                className="view-order-details"
              >
                View Order Details →
              </Link>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default OrderHistory;
