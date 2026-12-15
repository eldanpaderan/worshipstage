import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="page-title">Page not found</h1>
        <p>We couldn't find that page. Check the address, or go back to the <Link to="/">home page</Link>.</p>
      </div>
    </section>
  );
}
