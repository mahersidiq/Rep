import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckIcon } from "../components/Icons";
import ProductCard from "../components/ProductCard";
import ProductVisual from "../components/ProductVisual";
import {
  getLineCounterpart,
  getProduct,
  getRelatedProducts,
  getSiblingFlavors,
  products,
} from "../data/products";

const usageSteps = [
  ["Tear", "Open the can and grab a single pouch."],
  ["Tuck", "Park it between your lip and gum. No water needed."],
  ["Train", "Feel it in ~5 minutes. Toss the pouch after 30–45."],
];

export default function ProductDetail({ addToCart }) {
  const { productId } = useParams();
  const product = getProduct(productId) || products[0];
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product.id]);

  const siblings = getSiblingFlavors(product);
  const counterpart = getLineCounterpart(product);
  const related = getRelatedProducts(product);

  return (
    <div className="page">
      <section className="product-detail">
        <div className="container product-detail__grid">
          <div className={`product-detail__visual product-detail__visual--${product.flavor.toLowerCase()}`}>
            <span className="product-detail__index">REP / {product.line.toUpperCase()}</span>
            <ProductVisual
              eager
              flavor={product.flavor}
              line={product.line}
              size="detail"
            />
          </div>
          <div className="product-detail__copy">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link to="/products">Products</Link>
              <span aria-hidden="true">/</span>
              <span>{product.name}</span>
            </nav>
            <p className={`eyebrow eyebrow--${product.flavor.toLowerCase()}`}>
              {product.callout}
            </p>
            <h1>{product.name}</h1>
            <p className="product-detail__price">
              ${product.price.toFixed(2)}
              <span> / can of {product.pouches}</span>
            </p>
            <p className="product-detail__lead">{product.description}</p>

            <div className="option-group">
              <span className="option-group__label">Flavor</span>
              <div className="option-row">
                {siblings.map((item) => (
                  <Link
                    aria-current={item.id === product.id ? "page" : undefined}
                    className={`option-chip option-chip--${item.flavor.toLowerCase()} ${
                      item.id === product.id ? "is-active" : ""
                    }`}
                    key={item.id}
                    to={`/products/${item.id}`}
                  >
                    <i aria-hidden="true" />
                    {item.flavor}
                  </Link>
                ))}
              </div>
            </div>

            {counterpart && (
              <div className="option-group">
                <span className="option-group__label">Line</span>
                <div className="option-row">
                  <span className="option-chip is-active">
                    {product.line} · {product.nicotine.toLowerCase()}
                  </span>
                  <Link className="option-chip" to={`/products/${counterpart.id}`}>
                    {counterpart.line} · {counterpart.nicotine.toLowerCase()}
                  </Link>
                </div>
              </div>
            )}

            <ul className="detail-list">
              <li><CheckIcon size={17} /> {product.caffeine}</li>
              <li><CheckIcon size={17} /> {product.nicotine}</li>
              <li><CheckIcon size={17} /> {product.pouches} pouches per can</li>
              <li><CheckIcon size={17} /> Redosable mid-workout</li>
            </ul>

            {product.restricted && (
              <div className="compliance-box">
                <strong>21+ PRODUCT</strong>
                <p>
                  This product contains nicotine. Nicotine is an addictive chemical.
                  Age verification is required.
                </p>
              </div>
            )}

            <div className="detail-purchase">
              <div className="quantity quantity--large">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => value + 1)}
                >
                  +
                </button>
              </div>
              <button
                className="button button--primary button--full"
                onClick={() => addToCart(product, quantity)}
              >
                Add to cart — ${(product.price * quantity).toFixed(2)}
              </button>
            </div>
            <p className="shipping-note">
              Free shipping on orders $50+. Ships in 1–2 business days.
            </p>

            <div className="detail-accordions">
              <details className="faq-item" open>
                <summary>How to use</summary>
                <ol className="usage-list">
                  {usageSteps.map(([step, text]) => (
                    <li key={step}>
                      <strong>{step}</strong>
                      <span>{text}</span>
                    </li>
                  ))}
                </ol>
              </details>
              <details className="faq-item">
                <summary>What&rsquo;s inside</summary>
                <p>
                  Caffeine, L-Theanine, Alpha-GPC, L-Tyrosine, Taurine,
                  Theobromine, Agmatine Sulfate, and Niacin B3
                  {product.restricted
                    ? ", plus 3mg of pharmaceutical-grade, tobacco-free nicotine."
                    : ". 100% nicotine-free."}{" "}
                  See the full <Link to="/#formula">formula breakdown</Link>.
                </p>
              </details>
              <details className="faq-item">
                <summary>Shipping &amp; delivery</summary>
                <p>
                  Orders ship in 1–2 business days. Free shipping on orders $50+.
                  {product.restricted &&
                    " REP Plus requires adult signature on delivery — 21+ only."}
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="section related-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Keep stacking</p>
              <h2>Round out the rotation.</h2>
            </div>
            <Link className="text-link" to="/products">
              Shop all six
            </Link>
          </div>
          <div className="product-grid product-grid--related">
            {related.map((item) => (
              <ProductCard addToCart={addToCart} key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
