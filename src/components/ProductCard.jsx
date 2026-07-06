import { Link } from "react-router-dom";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product, addToCart }) {
  return (
    <article className={`product-card product-card--${product.flavor.toLowerCase()}`}>
      <Link
        aria-label={`View ${product.name}`}
        className="product-card__visual"
        to={`/products/${product.id}`}
      >
        <ProductVisual flavor={product.flavor} line={product.line} size="card" />
        <span className="product-card__flavor">{product.flavor}</span>
        {product.restricted && <span className="product-card__age">21+</span>}
      </Link>
      <div className="product-card__body">
        <p className="product-card__callout">{product.callout}</p>
        <div className="product-card__row">
          <Link className="product-card__title" to={`/products/${product.id}`}>
            {product.name}
          </Link>
          <strong className="product-card__price">${product.price.toFixed(2)}</strong>
        </div>
        <p className="product-card__note">{product.note}</p>
        <div className="product-card__meta">
          <span>{product.pouches} pouches · {product.caffeine.toLowerCase()}</span>
        </div>
        <button
          className="button button--quiet button--full"
          onClick={() => addToCart(product)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
