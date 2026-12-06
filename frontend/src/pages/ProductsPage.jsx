import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList.jsx';
import ProductForm from '../components/ProductForm.jsx';
import {
    createProduct,
    deleteProduct,
    fetchCategories,
    fetchProducts,
    updateProduct,
} from '../api.js';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const [productsData, categoriesData] = await Promise.all([
                    fetchProducts(),
                    fetchCategories(),
                ]);
                if (!ignore) {
                    setProducts(productsData);
                    setCategories(categoriesData);
                }
            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        load();

        return () => {
            ignore = true;
        };
    }, []);

    async function handleAdd(newProduct) {
        const created = await createProduct(newProduct);
        setProducts((prev) => [created, ...prev]);
    }

    async function handleToggleStock(id) {
        const product = products.find((p) => p.id === id);
        if (!product) return;

        const nextInStock = !product.inStock;
        const changes = {
            inStock: nextInStock,
            ...(nextInStock ? { isWishlist: false } : {}),
        };

        try {
            const updated = await updateProduct(id, changes);
            setProducts((prevProducts) =>
                prevProducts.map((p) => (p.id === id ? updated : p))
            );
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleToggleWishlist(id) {
        const product = products.find((p) => p.id === id);
        if (!product) return;

        try {
            const updated = await updateProduct(id, { isWishlist: !product.isWishlist });
            setProducts((prevProducts) =>
                prevProducts.map((p) => (p.id === id ? updated : p))
            );
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDeleteProduct(id) {
        try {
            await deleteProduct(id);
            setProducts((prevProducts) =>
                prevProducts.filter((p) => p.id !== id)
            );
        } catch (err) {
            setError(err.message);
        }
    }

    const inStockCount = products.filter((product) => product.inStock).length;
    const wishlistCount = products.filter((product) => product.isWishlist).length;
    const restockCount = products.filter(
        (product) => !product.inStock && !product.isWishlist
    ).length;

    const filteredProducts = products.filter((product) => {
        if (filter === "inStock") return product.inStock;
        if (filter === "restock") return !product.inStock && !product.isWishlist;
        if (filter === "wishlist") return product.isWishlist;
        return true;
    });

    return (
        <div className={styles.grid}>
            <section className={styles.welcomeSection}>
                <p className={styles.welcomeLabel}>YOUR PERSONAL BEAUTY SPACE</p>
                <h1>My beauty collection</h1>
                <p className={styles.welcomeText}>
                    Keep your favorite essentials organized in one place.
                </p>
            </section>

            <section className="panel">
                <h2>Add product</h2>
                <ProductForm categories={categories} onSubmit={handleAdd} />
            </section>

            <section className={styles.collectionSection}>
                <div className={styles.collectionHeading}>
                    <div>
                        <h2>My products</h2>
                        <p className={styles.summary}>
                            {products.length} products · {inStockCount} in stock · {wishlistCount} wishlist
                        </p>
                    </div>
                    <span className={styles.collectionCount}>
                        {String(filteredProducts.length).padStart(2, "0")} ITEMS
                    </span>
                </div>

                <div className={styles.filterBar} role="group" aria-label="Filter products">
                    <button
                        type="button"
                        className={`${styles.filterTab} ${filter === "all" ? styles.filterActive : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All ({products.length})
                    </button>
                    <button
                        type="button"
                        className={`${styles.filterTab} ${filter === "inStock" ? styles.filterActive : ""}`}
                        onClick={() => setFilter("inStock")}
                    >
                        In stock ({inStockCount})
                    </button>
                    <button
                        type="button"
                        className={`${styles.filterTab} ${filter === "restock" ? styles.filterActive : ""}`}
                        onClick={() => setFilter("restock")}
                    >
                        Restock ({restockCount})
                    </button>
                    <button
                        type="button"
                        className={`${styles.filterTab} ${filter === "wishlist" ? styles.filterActive : ""}`}
                        onClick={() => setFilter("wishlist")}
                    >
                        ♥ Wishlist ({wishlistCount})
                    </button>
                </div>

                {loading && (
                    <p className="info" data-testid="loading">
                        Loading cosmetic products...
                    </p>
                )}

                {error && (
                    <p className="error" data-testid="error">
                        Could not sync with server: {error}. Is the backend server running on port 3001?
                    </p>
                )}

                {!loading && (
                    <ProductList
                        products={filteredProducts}
                        onToggleStock={handleToggleStock}
                        onToggleWishlist={handleToggleWishlist}
                        onDeleteProduct={handleDeleteProduct}
                    />
                )}
            </section>
        </div>
    );
}