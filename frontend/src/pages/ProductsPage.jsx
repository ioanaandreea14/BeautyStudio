import React, { useEffect, useState } from 'react';
import ProductList from '../components/ProductList.jsx';
import ProductForm from '../components/ProductForm.jsx';
import { createProduct, deleteProduct, fetchProducts, updateProduct } from '../api.js';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const data = await fetchProducts();
                if (!ignore) {
                    setProducts(data);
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
        setProducts((prev) => [...prev, created]);
    }

    async function handleToggleStock(id) {
        const product = products.find((p) => p.id === id);
        if (!product) return;

        try {
            const updated = await updateProduct(id, { inStock: !product.inStock });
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

    return (
        <div className={styles.grid}>
            {/* Page heading */}
            <section className={styles.welcomeSection}>
                <p className={styles.welcomeLabel}>YOUR PERSONAL BEAUTY SPACE</p>
                <h1>My beauty collection</h1>
                <p className={styles.welcomeText}>
                    Keep your favorite essentials organized in one place.
                </p>
            </section>

            {/* Panoul stânga: Formular */}
            <section className="panel">
                <h2>Add product</h2>
                <ProductForm onAdd={handleAdd} />
            </section>

            {/* Panoul dreapta: Colecția de produse */}
            <section className={styles.collectionSection}>
                <div className={styles.collectionHeading}>
                    <div>
                        <h2>My products</h2>
                        <p className={styles.summary}>
                            {products.length} products · {inStockCount} in stock
                        </p>
                    </div>
                    <span className={styles.collectionCount}>
                        {String(products.length).padStart(2, "0")} ITEMS
                    </span>
                </div>

                {loading && (
                    <p className="info" data-testid="loading">
                        Loading cosmetic products...
                    </p>
                )}

                {error && (
                    <p className="error" data-testid="error">
                        Could not sync with server: {error}. Is <code>npm run api</code> running?
                    </p>
                )}

                {!loading && (
                    <ProductList
                        products={products}
                        onToggleStock={handleToggleStock}
                        onDeleteProduct={handleDeleteProduct}
                    />
                )}
            </section>
        </div>
    );
}