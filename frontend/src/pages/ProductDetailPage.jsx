import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm.jsx';
import {
    deleteProduct,
    fetchCategories,
    fetchProduct,
    updateProduct,
} from '../api.js';
import { ROUTINE_SLOT_LABELS, TARGET_AREA_LABELS } from '../constants.js';
import styles from './ProductDetailPage.module.css';

export default function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        let ignore = false;

        Promise.all([fetchProduct(id), fetchCategories()])
            .then(([productData, categoriesData]) => {
                if (!ignore) {
                    setProduct(productData);
                    setCategories(categoriesData);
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

    async function handleSave(changes) {
        const updated = await updateProduct(product.id, changes);
        setProduct(updated);
        setEditing(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Delete "${product.productName}"?`)) return;
        try {
            await deleteProduct(product.id);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Loading product details...
            </p>
        );
    }

    if (error && !product) {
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

            {editing ? (
                <>
                    <h2>Edit product</h2>
                    <ProductForm
                        categories={categories}
                        initial={product}
                        onSubmit={handleSave}
                        submitLabel="Save changes"
                        resetAfterSave={false}
                        showStockToggle
                    />
                    <button
                        type="button"
                        className={styles.cancel}
                        onClick={() => setEditing(false)}
                    >
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    <h2
                        className={!product.inStock ? styles.outOfStock : undefined}
                        data-testid="detail-title"
                    >
                        {product.productName}
                    </h2>

                    <dl className={styles.fields}>
                        <dt>Category</dt>
                        <dd>{product.category_name ?? "No category"}</dd>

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
                        <dd>{product.isWishlist ? "♥ Saved in Wishlist" : "No"}</dd>

                        <dt>Routine slot</dt>
                        <dd>
                            {ROUTINE_SLOT_LABELS[product.routineSlot] || product.routineSlot}
                        </dd>

                        <dt>Owner</dt>
                        <dd>{product.user || "Ioana"}</dd>

                        {product.created_at && (
                            <>
                                <dt>Added on</dt>
                                <dd>{new Date(product.created_at).toLocaleString("ro-RO")}</dd>
                            </>
                        )}
                    </dl>

                    {error && (
                        <p className="error" data-testid="error">
                            {error}
                        </p>
                    )}

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.editBtn}
                            onClick={() => setEditing(true)}
                            data-testid="detail-edit"
                        >
                            Edit
                        </button>
                        <button
                            type="button"
                            className={styles.deleteBtn}
                            onClick={handleDelete}
                            data-testid="detail-delete"
                        >
                            Delete
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}