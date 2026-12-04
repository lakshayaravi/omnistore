
import { Link, useParams } from "react-router-dom";
import "./OrderDetails.css";

const FALLBACK_IMAGE =
  "https://placehold.co/300x300/f2f4f7/333333?text=OmniStore";

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getOrders() {
  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("omnistore_orders") || "[]"
    );

    return Array.isArray(savedOrders) ? savedOrders : [];
  } catch {
    return [];
  }
}

function OrderDetails() {
  const { orderId } = useParams();
  const orders = getOrders();

  const order = orders.find(
    (item) => item?.orderId === orderId
  );

  if (!order) {
    return (
      <main className="order-not-found">
        <span className="order-not-found-icon">!</span>
        <h1>Order Not Found</h1>
        <p>
          We couldn't find this order in your order history.
        </p>
        <Link to="/orders">← Back to Orders</Link>
      </main>
    );
  }

  const customer = order.customer || {};
  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <main className="order-details-page">
      <div className="order-details-top">
        <Link to="/orders">← Back to Order History</Link>

        <button
          type="button"
          onClick={() => window.print()}
        >
          Print Invoice ↗
        </button>
      </div>

      <section className="invoice-container">
        <div className="invoice-header">
          <div>
            <h1>
              omni<span>store.</span>
            </h1>
            <p>GLOBAL PRODUCT DISCOVERY</p>
          </div>

          <div className="invoice-label">
            <span>INVOICE</span>
            <h2>{order.orderId}</h2>
          </div>
        </div>

        <div className="invoice-success">
          <span>✓</span>
          <div>
            <h2>Order placed successfully</h2>
            <p>
              This is your OmniStore demo order confirmation.
            </p>
          </div>
        </div>

        <div className="invoice-info-grid">
          <div>
            <span>ORDER DATE</span>
            <p>
              {order.orderDate &&
              !Number.isNaN(Date.parse(order.orderDate))
                ? new Date(order.orderDate).toLocaleString()
                : "Date unavailable"}
            </p>
          </div>

          <div>
            <span>ORDER STATUS</span>
            <p>{order.status || "Demo order placed"}</p>
          </div>

          <div>
            <span>PAYMENT METHOD</span>
            <p>
              {order.payment === "cod"
                ? "Cash on Delivery"
                : "Demo UPI"}
            </p>
          </div>
        </div>

        <section className="invoice-section">
          <h3>Delivery Information</h3>

          <div className="invoice-address">
            <strong>{customer.fullName || "Customer"}</strong>
            <p>{customer.address || "Address unavailable"}</p>
            <p>
              {[customer.city, customer.state]
                .filter(Boolean)
                .join(", ")}
            </p>
            <p>{customer.postalCode || ""}</p>
            <p>{customer.country || ""}</p>
            <p>{customer.email || ""}</p>
            <p>{customer.phone || ""}</p>
          </div>
        </section>

        <section className="invoice-section">
          <h3>Order Items</h3>

          <div className="invoice-table">
            <div className="invoice-table-header">
              <span>PRODUCT</span>
              <span>QTY</span>
              <span>PRICE</span>
            </div>

            {items.map((item, index) => {
              const quantity = Number(item.quantity) || 1;
              const price = Number(item.price) || 0;

              return (
                <div
                  className="invoice-table-row"
                  key={`${item.id || item.title}-${index}`}
                >
                  <div className="invoice-product-info">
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

                    <strong>{item.title || "Product"}</strong>
                  </div>

                  <span>{quantity}</span>

                  <strong>
                    {formatPrice(price * quantity)}
                  </strong>
                </div>
              );
            })}
          </div>
        </section>

        <section className="invoice-total-section">
          <div>
            <span>Subtotal</span>
            <strong>{formatPrice(order.subtotal)}</strong>
          </div>

          <div>
            <span>
              Shipping ({order.shipping || "standard"})
            </span>
            <strong>{formatPrice(order.shippingCost)}</strong>
          </div>

          <div className="invoice-grand-total">
            <span>Grand Total</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
        </section>

        <footer className="invoice-footer">
          <h3>Thank you for shopping with OmniStore.</h3>
          <p>
            This invoice is generated for demonstration purposes only.
            No real payment or shipment has been processed.
          </p>
        </footer>
      </section>
    </main>
  );
}

export default OrderDetails;
