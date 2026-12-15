import { Link } from 'react-router-dom';
import { SITE } from '../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <nav aria-label="Footer">
          <ul className="footer-list">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><span className="pending">Contact (coming soon)</span></li>
            <li><span className="pending">Privacy Policy (coming soon)</span></li>
            <li><span className="pending">Terms of Use (coming soon)</span></li>
          </ul>
        </nav>
        <p className="copyright">© {SITE.year} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
