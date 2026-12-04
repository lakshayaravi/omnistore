
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="OmniStore home">
            <span className="footer-logo-icon">O.</span>
            <span>OMNISTORE</span>
          </Link>

          <p>
            Your everyday destination for smarter shopping.
            Discover quality products, explore new collections
            and enjoy a seamless shopping experience.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              Facebook
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              Pinterest
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="footer-column">
          <h3>Shop & Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/?category=all">All Products</Link>
          <Link to="/wishlist">My Wishlist</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        {/* CUSTOMER CARE */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <a href="mailto:support@omnistore.com">Contact Us</a>
          <a href="mailto:support@omnistore.com?subject=Help%20and%20Support">
            Help & Support
          </a>
          <Link to="/orders">Track My Orders</Link>
          <a href="mailto:support@omnistore.com?subject=Shipping%20Enquiry">
            Shipping Information
          </a>
          <a href="mailto:support@omnistore.com?subject=Returns%20Enquiry">
            Returns & Refunds
          </a>
        </div>

        {/* INFORMATION */}
        <div className="footer-column footer-newsletter">
          <h3>Discover More</h3>

          <p>
            Find something you love. Explore our latest
            products and make every shopping experience count.
          </p>

          <Link to="/" className="footer-explore-button">
            Explore Collection <span>→</span>
          </Link>

          <div className="footer-trust">
            <span>✓</span>
            A smarter way to shop
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {currentYear} OmniStore. All rights reserved.
        </p>

        <div>
          <Link to="/account">Privacy</Link>
          <Link to="/account">Terms & Conditions</Link>
        </div>

        <span className="footer-made">
          Designed for everyday discovery.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
