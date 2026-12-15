import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { SITE } from '../config/site';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{SITE.tagline}</h1>
          <p className="lead">
            {SITE.name} is a growing set of practical tools for worship musicians, keyboardists and church music
            teams. Lyrics, metronome and more, built for the stage and the rehearsal room.
          </p>
          <p className="free-note">The core tools are free to use.</p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/products">Explore the tools</Link>
            <Link className="btn btn-secondary" to="/about">Our mission</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Available now</h2>
          <ProductList featuredOnly />
          <p className="section-link">
            More tools are on the way. <Link to="/products">See the full product list</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
