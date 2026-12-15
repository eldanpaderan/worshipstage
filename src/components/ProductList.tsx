import { PRODUCTS } from '../config/products';
import ProductCard from './ProductCard';

export default function ProductList({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const items = featuredOnly ? PRODUCTS.filter((p) => p.status === 'available') : PRODUCTS;
  return (
    <ul className="product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ul>
  );
}
