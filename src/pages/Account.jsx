
import { useState } from "react";
import { Link } from "react-router-dom";

import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./Account.css";

function getOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem("omnistore_orders") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function getInitialProfile() {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem("omnistore_profile") || "null"
    );

    if (savedProfile) return savedProfile;
  } catch {
    // Use the latest order as a fallback.
  }

  const latestOrder = getOrders()[0];

  return latestOrder?.customer || {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  };
}

function Account() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [orders] = useState(getOrders);
  const [profile, setProfile] = useState(getInitialProfile);
  const [formData, setFormData] = useState(getInitialProfile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const totalSpent = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "USD"
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSave(event) {
    event.preventDefault();

    try {
      localStorage.setItem("omnistore_profile", JSON.stringify(formData));
      setProfile({ ...formData });
      setEditing(false);
      setMessage("Your profile has been saved successfully.");

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Unable to save your profile. Please try again.");
    }
  }

  function handleCancel() {
    setFormData({ ...profile });
    setEditing(false);
  }

  return (
    <>
      <Header />

      <main className="account-page">
        <section className="account-heading">
          <span>YOUR PERSONAL SPACE</span>
          <h1>My Account</h1>
          <p>Manage your profile and keep track of your shopping.</p>
        </section>

        <section className="account-stats">
          <article className="account-stat">
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </article>

          <article className="account-stat">
            <span>Wishlist Items</span>
            <h2>{wishlistCount}</h2>
          </article>

          <article className="account-stat">
            <span>Cart Items</span>
            <h2>{cartCount}</h2>
          </article>

          <article className="account-stat">
            <span>Total Spending</span>
            <h2>{formatPrice(totalSpent)}</h2>
          </article>
        </section>

        <section className="account-profile">
          <div className="account-section-heading">
            <div>
              <span>PERSONAL INFORMATION</span>
              <h2>My Profile</h2>
            </div>

            {!editing && (
              <button
                className="account-edit-button"
                onClick={() => {
                  setFormData({ ...profile });
                  setEditing(true);
                }}
              >
                Edit Profile
              </button>
            )}
          </div>

          {message && <p className="account-message">{message}</p>}

          {editing ? (
            <form className="account-form" onSubmit={handleSave}>
              <div className="account-form-grid">
                {[
                  ["fullName", "Full Name"],
                  ["email", "Email Address"],
                  ["phone", "Phone Number"],
                  ["address", "Street Address"],
                  ["city", "City"],
                  ["state", "State"],
                  ["postalCode", "Postal Code"],
                  ["country", "Country"]
                ].map(([name, label]) => (
                  <label className="account-field" key={name}>
                    <span>{label}</span>
                    <input
                      name={name}
                      value={formData[name] || ""}
                      onChange={handleChange}
                      required={["fullName", "email"].includes(name)}
                      type={name === "email" ? "email" : "text"}
                    />
                  </label>
                ))}
              </div>

              <div className="account-form-actions">
                <button type="submit" className="account-save-button">
                  Save Changes
                </button>

                <button
                  type="button"
                  className="account-cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="account-profile-grid">
              <div>
                <span>FULL NAME</span>
                <p>{profile.fullName || "Not added yet"}</p>
              </div>

              <div>
                <span>EMAIL ADDRESS</span>
                <p>{profile.email || "Not added yet"}</p>
              </div>

              <div>
                <span>PHONE NUMBER</span>
                <p>{profile.phone || "Not added yet"}</p>
              </div>

              <div>
                <span>ADDRESS</span>
                <p>{profile.address || "Not added yet"}</p>
              </div>

              <div>
                <span>CITY</span>
                <p>{profile.city || "Not added yet"}</p>
              </div>

              <div>
                <span>STATE</span>
                <p>{profile.state || "Not added yet"}</p>
              </div>

              <div>
                <span>POSTAL CODE</span>
                <p>{profile.postalCode || "Not added yet"}</p>
              </div>

              <div>
                <span>COUNTRY</span>
                <p>{profile.country || "Not added yet"}</p>
              </div>
            </div>
          )}
        </section>

        <section className="account-orders">
          <div className="account-section-heading">
            <div>
              <span>YOUR PURCHASES</span>
              <h2>Recent Orders</h2>
            </div>

            <Link to="/orders" className="account-view-all">
              View All →
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="account-empty">
              <h3>No orders yet</h3>
              <p>Your orders will appear here after checkout.</p>
              <Link to="/">Explore Products →</Link>
            </div>
          ) : (
            <div className="account-order-list">
              {orders.slice(0, 4).map((order) => (
                <article className="account-order-card" key={order.orderId}>
                  <div>
                    <span>ORDER ID</span>
                    <h3>{order.orderId}</h3>
                  </div>

                  <div>
                    <span>DATE</span>
                    <p>
                      {new Date(order.orderDate).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <span>STATUS</span>
                    <p className="account-order-status">
                      {order.status}
                    </p>
                  </div>

                  <div>
                    <span>TOTAL</span>
                    <p>{formatPrice(order.total)}</p>
                  </div>

                  <Link to={`/orders/${order.orderId}`}>
                    Details →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="account-shortcuts">
          <Link to="/wishlist">♡ My Wishlist</Link>
          <Link to="/cart">🛍 My Cart</Link>
          <Link to="/orders">▤ Order History</Link>
        </section>
      </main>
    </>
  );
}

export default Account;
