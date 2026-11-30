
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import "./OrderDetails.css";

function OrderDetails() {
  const { orderId } = useParams();

  let orders = [];

  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("omnistore_orders") || "[]"
    );

    orders = Array.isArray(savedOrders) ? savedOrders : [];
  } catch {
    orders = [];
  }

  const order = orders.find((item) => item.orderId === orderId);

  function formatPrice(price) {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "USD"
    });
  }

  if (!order) {
    return (
      <>
        <Header />
        <main className="order-not-found">
          <h1>Order Not Found</h1>
          <p>We couldn't find this order in your order history.</p>
          <Link to="/orders">← Back to Orders</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="order-details-page">
        <div className="order-details-top">
          <Link to="/orders">← Back to Order History</Link>
          <button onClick={() => window.print()}>
            Print Invoice ↗
          </button>
        </div>

        <section className="invoice-container">
          <div className="invoice-header">
            <div>
              <h1>omni<span>store.</span></h1>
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
              <p>This is a demonstration order confirmation.</p>
            </div>
          </div>

          <div className="invoice-info-grid">
            <div>
              <span>ORDER DATE</span>
              <p>{new Date(order.orderDate).toLocaleString()}</p>
            </div>

            <div>
              <span>ORDER STATUS</span>
              <p>{order.status}</p>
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
              <strong>{order.customer.fullName}</strong>
              <p>{order.customer.address}</p>
              <p>
                {order.customer.city}, {order.customer.state}
              </p>
              <p>{order.customer.postalCode}</p>
              <p>{order.customer.country}</p>
              <p>{order.customer.email}</p>
              <p>{order.customer.phone}</p>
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

              {order.items.map((item) => (
                <div className="invoice-table-row" key={item.id}>
                  <div className="invoice-product-info">
                    <img
                      src={item.thumbnail || item.image}
                      alt={item.title}
                    />
                    <strong>{item.title}</strong>
                  </div>

                  <span>{item.quantity}</span>

                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>
          </section>

          <section className="invoice-total-section">
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(order.subtotal)}</strong>
            </div>

            <div>
              <span>Shipping ({order.shipping})</span>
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
    </>
  );
}

export default OrderDetails;
