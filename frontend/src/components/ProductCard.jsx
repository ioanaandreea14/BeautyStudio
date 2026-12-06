import { Link } from 'react-router-dom';
import { ROUTINE_SLOT_LABELS, TARGET_AREA_LABELS } from '../constants.js';
import styles from './ProductCard.module.css';

export default function ProductCard({
                                        product,
                                        onToggleStock,
                                        onToggleWishlist,
                                        onDeleteProduct,
                                    }) {
    const hasRoutine = product.routineSlot && product.routineSlot !== "None";

    return (
        <li
            className={`${styles.card} ${!product.inStock ? styles.outOfStock : ""}`}
            data-testid="item"
            data-id={product.id}
        >
            <div className={styles.main}>
                <input
                    type="checkbox"
                    checked={product.inStock}
                    onChange={() => onToggleStock(product.id)}
                    aria-label={`Toggle stock for ${product.productName}`}
                    data-testid="item-toggle"
                />

                <div className={styles.info}>
                    <Link
                        to={`/products/${product.id}`}
                        className={styles.title}
                        data-testid="item-link"
                    >
                        {product.productName}
                    </Link>

                    <div className={styles.details}>
                        <span className={`badge badge-${product.targetArea.toLowerCase()}`}>
                            {TARGET_AREA_LABELS[product.targetArea] || product.targetArea}
                        </span>

                        {product.category_name && (
                            <>
                                <span className={styles.separator}>·</span>
                                <span className={styles.category}>{product.category_name}</span>
                            </>
                        )}

                        {hasRoutine && (
                            <>
                                <span className={styles.separator}>·</span>
                                <span className={styles.routineTag}>
                                    {ROUTINE_SLOT_LABELS[product.routineSlot] || product.routineSlot}
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className={styles.actions}>
                {onToggleWishlist && (
                    <button
                        type="button"
                        className={`${styles.wishButton} ${product.isWishlist ? styles.wishActive : ""}`}
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={product.isWishlist ? "Remove from wishlist" : "Add to wishlist"}
                        title={product.isWishlist ? "In wishlist" : "Add to wishlist"}
                    >
                        {product.isWishlist ? "♥" : "♡"}
                    </button>
                )}

                <span className={`${styles.stockStatus} ${product.inStock ? styles.available : styles.unavailable}`}>
                    {product.inStock ? "In stock" : "Out of stock"}
                </span>

                <button
                    className={styles.deleteButton}
                    onClick={() => onDeleteProduct(product.id)}
                    aria-label={`Delete ${product.productName}`}
                    title="Delete product"
                    data-testid="item-delete"
                >
                    <span>×</span>
                </button>
            </div>
        </li>
    );
}