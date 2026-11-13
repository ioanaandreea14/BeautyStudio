import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList.jsx';
//import { fetchProducts } from './api.js';
import ProductForm from "./components/ProductForm.jsx";
import { createProduct, deleteProduct, fetchProducts, updateProduct } from "./api.js";
import './App.css';

function getInitialTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [theme, setTheme] = useState(getInitialTheme);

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

    function handleToggleTheme() {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
    }

    const inStockCount = products.filter(
        (product) => product.inStock
    ).length;

    return (
        <div className="app">

            {/* Header */}
            <header className="app-header">
                <div className="brand">
                    <span className="brand-icon">✿</span>
                    <span>BeautyStudio</span>
                </div>

                <div className="app-header-nav">
                    <span className="app-count">
                        {products.length} products · {inStockCount} in stock
                    </span>

                    <button
                        className="theme-toggle"
                        onClick={handleToggleTheme}
                        aria-pressed={theme === "dark"}
                        aria-label="Toggle color theme"
                    >
                        {theme === "dark" ? "☀" : "☾"}
                    </button>
                </div>
            </header>

            <main className="container">

                {/* Page heading */}
                <section className="welcome-section">
                    <p className="welcome-label">YOUR PERSONAL BEAUTY SPACE</p>
                    <h1>My beauty collection</h1>
                    <p className="welcome-text">
                        Keep your favorite essentials organized in one place.
                    </p>
                </section>

                {/* Panoul stânga: Formular */}
                <section className="panel">
                    <h2>Add product</h2>
                    <ProductForm onAdd={handleAdd} />
                </section>

                {/* Panoul dreapta: Colecția de produse */}
                <section className="collection-section">
                    <div className="collection-heading">
                        <h2>My products</h2>
                        <span className="collection-count">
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

            </main>

            <footer className="app-footer">
                <p>BeautyStudio</p>
            </footer>

        </div>
    );
}