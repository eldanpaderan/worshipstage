import type { Product } from '../types/product';

export default function ProductCard({ product }: { product: Product }) {
  const live = product.status === 'available' && Boolean(product.url);

  return (
    <li className="product-card">
      {product.image && (
        <img
          className="product-shot"
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="product-head">
        <h3>{product.name}</h3>
        <span className={live ? 'badge badge-free' : 'badge'}>
          {live ? (product.free ? 'Free' : 'Available') : 'Coming soon'}
        </span>
      </div>
      <p>{product.summary}</p>
      {live ? (
        <a className="btn btn-secondary" href={product.url} target="_blank" rel="noopener noreferrer">
          Open {product.name}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : (
        <p className="muted">Not available yet.</p>
      )}
    </li>
  );
}
