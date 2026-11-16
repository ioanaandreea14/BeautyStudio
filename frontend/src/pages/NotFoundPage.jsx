import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <section className="panel" style={{ maxWidth: '600px', margin: '20px auto' }} data-testid="not-found">
            <h2>Page not found</h2>
            <p className="info">The requested URL does not exist in BeautyStudio.</p>
            <Link to="/" style={{ color: 'var(--accent-dark)', fontWeight: 600 }}>
                ← Back to products
            </Link>
        </section>
    );
}