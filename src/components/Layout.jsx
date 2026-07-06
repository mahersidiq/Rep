import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowIcon, CartIcon, MenuIcon, CloseIcon } from "./Icons";
import CartDrawer from "./CartDrawer";

const REVEAL_SELECTOR = [
  ".section-heading",
  ".technical-heading",
  ".benefit-card",
  ".product-card",
  ".why-item",
  ".why-visual",
  ".ritual-visual",
  ".ritual-step",
  ".timeline__step",
  ".formula-card",
  ".testimonial-card",
  ".faq-item",
  ".comparison-card",
].join(", ");

export default function Layout({ children, cartApi }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const itemCount = cartApi.cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px", threshold: 0.1 },
    );
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children] : [el];
      el.style.setProperty("--reveal-delay", `${(siblings.indexOf(el) % 4) * 70}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const sectionLink = (id) => (location.pathname === "/" ? `#${id}` : `/#${id}`);

  return (
    <div className="site-shell">
      <div className="notice-bar">
        <span>Free shipping on orders $50+</span>
        <span className="notice-bar__warning">
          REP Plus contains nicotine. Nicotine is an addictive chemical. 21+ only.
        </span>
      </div>

      <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container navbar__inner">
          <Link aria-label="REP home" className="logo" to="/">
            REP<span>.</span>
          </Link>

          <nav className={`nav-links ${mobileOpen ? "is-open" : ""}`}>
            <NavLink to="/products">Products</NavLink>
            <a href={sectionLink("formula")}>Formula</a>
            <a href={sectionLink("how-it-works")}>How It Works</a>
            <a href={sectionLink("faq")}>FAQ</a>
          </nav>

          <div className="navbar__actions">
            <button
              aria-label={`Open cart with ${itemCount} items`}
              className="cart-button"
              onClick={() => cartApi.setCartOpen(true)}
            >
              <CartIcon />
              <span>Cart</span>
              <b>{itemCount}</b>
            </button>
            <Link className="button button--primary navbar__buy" to="/products">
              Buy now
            </Link>
            <button
              aria-label="Toggle menu"
              className="icon-button mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <Footer sectionLink={sectionLink} />

      <CartDrawer
        cart={cartApi.cart}
        isOpen={cartApi.cartOpen}
        onClose={() => cartApi.setCartOpen(false)}
        removeFromCart={cartApi.removeFromCart}
        updateQuantity={cartApi.updateQuantity}
      />
    </div>
  );
}

function Footer({ sectionLink }) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="footer">
      <div className="container footer__signup">
        <div>
          <p className="eyebrow">The training brief</p>
          <h2>Get drop alerts and training notes.</h2>
        </div>
        {subscribed ? (
          <p className="footer__signup-done">You&rsquo;re on the list. Go lift something.</p>
        ) : (
          <form
            className="footer__form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
            }}
          >
            <label className="visually-hidden" htmlFor="footer-email">
              Email address
            </label>
            <input
              id="footer-email"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
            <button aria-label="Subscribe" className="button button--primary" type="submit">
              <ArrowIcon size={20} />
            </button>
          </form>
        )}
      </div>

      <div className="container footer__main">
        <div className="footer__brand">
          <Link className="logo" to="/">
            REP<span>.</span>
          </Link>
          <p>
            Workout-specific performance pouches. No mixing, no bloat, no
            shaker — clean energy that trains with you.
          </p>
        </div>
        <nav aria-label="Shop" className="footer__col">
          <strong>Shop</strong>
          <Link to="/products">All products</Link>
          <Link to="/products/original-citrus">REP Original</Link>
          <Link to="/products/plus-citrus">REP Plus</Link>
        </nav>
        <nav aria-label="Learn" className="footer__col">
          <strong>Learn</strong>
          <a href={sectionLink("formula")}>Formula</a>
          <a href={sectionLink("how-it-works")}>How it works</a>
          <a href={sectionLink("how-to-use")}>How to use</a>
          <a href={sectionLink("faq")}>FAQ</a>
        </nav>
        <nav aria-label="Support" className="footer__col">
          <strong>Support</strong>
          <a href="mailto:support@rep.example">Contact the team</a>
          <a href={sectionLink("faq")}>Shipping &amp; delivery</a>
          <a href={sectionLink("faq")}>Nicotine &amp; safety</a>
        </nav>
      </div>

      <div className="container footer__compliance">
        <p>
          <strong>WARNING:</strong> REP Plus contains nicotine. Nicotine is an
          addictive chemical. REP Plus is intended for adults 21 years of age
          or older. Keep out of reach of children and pets. This product is not
          a smoking cessation device. These statements have not been evaluated
          by the Food and Drug Administration.
        </p>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 REP. All rights reserved.</span>
        <strong>EVERY REP COUNTS.</strong>
        <span>Made for training. Not for compromise.</span>
      </div>
    </footer>
  );
}
