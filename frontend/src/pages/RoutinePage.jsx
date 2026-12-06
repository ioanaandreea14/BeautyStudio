import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, updateProduct } from '../api.js';
import { TARGET_AREAS } from '../constants.js';
import styles from './RoutinePage.module.css';

const MOMENTS = [
    { id: "AM", label: "☀ Morning (AM)", description: "Daily morning essentials & prep" },
    { id: "PM", label: "☾ Evening (PM)", description: "Nighttime cleansing, repair & hydration" },
    { id: "Weekly", label: "✦ Weekly Care", description: "Masks & targeted treatments" },
];

export default function RoutinePage() {
    const [products, setProducts] = useState([]);
    const [moment, setMoment] = useState("AM");
    const [areaFilter, setAreaFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        fetchProducts()
            .then((data) => {
                if (!ignore) setProducts(data);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, []);

    async function handleQuickRestock(id) {
        try {
            const updated = await updateProduct(id, { inStock: true, isWishlist: false });
            setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleRemoveFromRoutine(id) {
        try {
            const updated = await updateProduct(id, { routineSlot: "None" });
            setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
        } catch (err) {
            setError(err.message);
        }
    }

    const routineItems = products.filter((p) => {
        const slot = p.routineSlot || "None";
        const matchesMoment =
            moment === "AM"
                ? slot === "AM" || slot === "Both"
                : moment === "PM"
                    ? slot === "PM" || slot === "Both"
                    : slot === "Weekly";

        const matchesArea = areaFilter === "All" || p.targetArea === areaFilter;
        return matchesMoment && matchesArea;
    });

    const missingCount = routineItems.filter((p) => !p.inStock).length;
    const currentMomentMeta = MOMENTS.find((m) => m.id === moment);

    return (
        <div className={styles.wrapper}>
            <section className={styles.header}>
                <p className={styles.kicker}>PERSONALIZED CARE PLAN</p>
                <h1>Adapted Beauty Routine</h1>
                <p className={styles.subtitle}>
                    Filter your daily and weekly steps by time of day and target area.
                </p>
            </section>

            <div className={styles.controls}>
                <div className={styles.momentTabs} role="tablist">
                    {MOMENTS.map((m) => (
                        <button
                            key={m.id}
                            type="button"
                            role="tab"
                            aria-selected={moment === m.id}
                            className={`${styles.momentTab} ${moment === m.id ? styles.momentActive : ""}`}
                            onClick={() => setMoment(m.id)}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>

                <div className={styles.areaFilters}>
                    <span className={styles.filterLabel}>Target area:</span>
                    {["All", ...TARGET_AREAS].map((area) => (
                        <button
                            key={area}
                            type="button"
                            className={`${styles.areaChip} ${areaFilter === area ? styles.areaActive : ""}`}
                            onClick={() => setAreaFilter(area)}
                        >
                            {area}
                        </button>
                    ))}
                </div>
            </div>

            {loading && <p className="info">Loading your routine...</p>}
            {error && <p className="error">Error: {error}</p>}

            {!loading && !error && (
                <section className="panel">
                    <div className={styles.panelHeader}>
                        <div>
                            <h2>{currentMomentMeta?.label}</h2>
                            <p className={styles.momentDesc}>{currentMomentMeta?.description}</p>
                        </div>

                        {missingCount > 0 && (
                            <span className={styles.alertBadge}>
                                {missingCount} {missingCount === 1 ? "item" : "items"} out of stock
                            </span>
                        )}
                    </div>

                    {routineItems.length === 0 ? (
                        <div className="empty">
                            <p>No products assigned to this routine filter yet.</p>
                            <Link to="/" className={styles.link}>
                                Go to Products to assign items →
                            </Link>
                        </div>
                    ) : (
                        <ol className={styles.stepList}>
                            {routineItems.map((item, idx) => (
                                <li
                                    key={item.id}
                                    className={`${styles.stepCard} ${!item.inStock ? styles.stepMissing : ""}`}
                                >
                                    <span className={styles.stepNumber}>{idx + 1}</span>

                                    <div className={styles.stepBody}>
                                        <Link to={`/products/${item.id}`} className={styles.stepTitle}>
                                            {item.productName}
                                        </Link>
                                        <div className={styles.stepMeta}>
                                            {item.category_name && (
                                                <>
                                                    <span>{item.category_name}</span>
                                                    <span>·</span>
                                                </>
                                            )}
                                            <span className={`badge badge-${item.targetArea.toLowerCase()}`}>
                                                {item.targetArea}
                                            </span>
                                            {item.routineSlot === "Both" && (
                                                <span className={styles.bothBadge}>AM & PM</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className={styles.stepActions}>
                                        {!item.inStock ? (
                                            <button
                                                type="button"
                                                className={styles.restockBtn}
                                                onClick={() => handleQuickRestock(item.id)}
                                            >
                                                Restock now
                                            </button>
                                        ) : (
                                            <span className={styles.readyTag}>✓ Ready</span>
                                        )}

                                        <button
                                            type="button"
                                            className={styles.removeBtn}
                                            onClick={() => handleRemoveFromRoutine(item.id)}
                                            title="Remove from routine"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>
            )}
        </div>
    );
}