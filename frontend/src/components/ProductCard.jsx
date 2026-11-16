import React from 'react';
import { Link } from 'react-router-dom';
import { TARGET_AREA_LABELS } from '../constants.js';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onToggleStock, onDeleteProduct }) {
    return (
        <li
            className={`${styles.card} ${!product.inStock ? styles.outOfStock : ""}`}
            data-testid="item"
            data-id={product.id}
        >
            {/* CHECKBOX & PRODUCT INFO */}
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
                        <span className={styles.category}>{product.category}</span>
                        <span className={styles.separator}>·</span>
                        <span className={`badge badge-${product.targetArea.toLowerCase()}`}>
                            {TARGET_AREA_LABELS[product.targetArea] || product.targetArea}
                        </span>
                    </div>
                </div>
            </div>

            {/* ACTIONS */}
            <div className={styles.actions}>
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