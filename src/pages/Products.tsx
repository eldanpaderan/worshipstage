import ProductList from '../components/ProductList';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Products() {
  usePageTitle('Products');
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">Products</h1>
        <p className="lead">Lyrics and Metronome are live and free. The rest are coming soon.</p>
        <ProductList />
      </div>
    </section>
  );
}
