import ProductCard from './ProductCard.jsx';
import styles from './ProductList.module.css';

export default function ProductList({ products, onToggleStock, onToggleWishlist, onDeleteProduct }) {
    if (!products || products.length === 0) {
        return (
            <p className="empty" data-testid="empty">
                No cosmetic products found in your studio.
            </p>
        );
    }

    return (
        <ul className={styles.list}>
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onToggleStock={onToggleStock}
                    onToggleWishlist={onToggleWishlist}
                    onDeleteProduct={onDeleteProduct}
                />
            ))}
        </ul>
    );
}