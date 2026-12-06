import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct, updateProduct } from '../api.js';
import { ROUTINE_SLOTS, ROUTINE_SLOT_LABELS, TARGET_AREA_LABELS } from '../constants.js';
import styles from './ProductDetailPage.module.css';

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let ignore = false;

        fetchProduct(id)
            .then((data) => {
                if (!ignore) {
                    setProduct(data);
                    setError(null);
                }
            })
            .catch((err) => {
                if (!ignore) {
                    setError(err.message);
                }
            })
            .finally(() => {
                if (!ignore) {
                    setLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, [id]);

    async function handleRoutineChange(e) {
        const nextSlot = e.target.value;
        setSaving(true);
        try {
            const updated = await updateProduct(id, { routineSlot: nextSlot });
            setProduct(updated);
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleWishlistToggle() {
        setSaving(true);
        try {
            const updated = await updateProduct(id, { isWishlist: !product.isWishlist });
            setProduct(updated);
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Loading product details...
            </p>
        );
    }

    if (error) {
        return (
            <section className={`panel ${styles.detail}`}>
                <p className="error" data-testid="error">
                    Could not load product: {error}
                </p>
                <Link to="/" className={styles.back}>
                    ← Back to collection
                </Link>
            </section>
        );
    }

    return (
        <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>
                ← Back to collection
            </Link>

            <h2
                className={!product.inStock ? styles.outOfStock : undefined}
                data-testid="detail-title"
            >
                {product.productName}
            </h2>

            <dl className={styles.fields}>
                <dt>Category</dt>
                <dd>{product.category}</dd>

                <dt>Target area</dt>
                <dd>
                    <span className={`badge badge-${product.targetArea.toLowerCase()}`}>
                        {TARGET_AREA_LABELS[product.targetArea] || product.targetArea}
                    </span>
                </dd>

                <dt>Status</dt>
                <dd className={product.inStock ? styles.available : styles.unavailable}>
                    {product.inStock ? "In stock" : "Out of stock"}
                </dd>

                <dt>Wishlist</dt>
                <dd>
                    <button
                        type="button"
                        className={styles.wishPill}
                        onClick={handleWishlistToggle}
                        disabled={saving}
                    >
                        {product.isWishlist ? "♥ Saved in Wishlist" : "♡ Add to Wishlist"}
                    </button>
                </dd>

                <dt>Routine slot</dt>
                <dd>
                    <select
                        className={styles.routineSelect}
                        value={product.routineSlot || "None"}
                        onChange={handleRoutineChange}
                        disabled={saving}
                    >
                        {ROUTINE_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                                {ROUTINE_SLOT_LABELS[slot]}
                            </option>
                        ))}
                    </select>
                </dd>

                <dt>Owner</dt>
                <dd>{product.user || "Ioana"}</dd>

                <dt>Product ID</dt>
                <dd>#{product.id}</dd>
            </dl>
        </section>
    );
}