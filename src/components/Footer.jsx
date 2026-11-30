
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">O.</span>
            <span>OMNISTORE</span>
          </Link>

          <p>
            Discover a world of carefully selected products.
            Explore more, shop smarter and find something
            special at OmniStore.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/?category=all">Discover</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/account">My Account</Link>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <a href="mailto:support@omnistore.example">Contact Us</a>
          <a href="mailto:support@omnistore.example?subject=Help%20and%20Support">Help & Support</a>
          <Link to="/orders">Order Tracking</Link>
          <a href="mailto:support@omnistore.example?subject=Shipping%20Enquiry">Shipping Information</a>
          <a href="mailto:support@omnistore.example?subject=Return%20Enquiry">Returns & Refunds</a>
        </div>

        {/* STORE INFORMATION */}
        <div className="footer-column footer-newsletter">
          <h3>Stay Connected</h3>
          <p>
            Follow OmniStore for new discoveries,
            product inspiration and updates.
          </p>

          <Link to="/" className="footer-explore-button">
            Explore Collection →
          </Link>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} OmniStore. All rights reserved.</p>

        <div>
          <Link to="/account">Privacy</Link>
          <Link to="/account">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
