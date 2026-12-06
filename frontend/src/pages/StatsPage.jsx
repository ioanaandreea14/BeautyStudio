import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchStats } from '../api.js';
import styles from './StatsPage.module.css';

const CATEGORY_COLORS = {
    Makeup: "#B95770",
    Skincare: "#8055A6",
    Haircare: "#668653",
    Bodycare: "#C47745",
};

const AREA_COLORS = {
    Face: "var(--badge-face)",
    Eyes: "var(--badge-eyes)",
    Hair: "var(--badge-hair)",
    Body: "var(--badge-body)",
};

export default function StatsPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        fetchStats()
            .then((data) => {
                if (!ignore) setStats(data);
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

    if (loading) return <p className="info">Calculating studio analytics...</p>;
    if (error) return <p className="error">Could not load analytics: {error}</p>;
    if (!stats) return null;

    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    let cumulativePercent = 0;

    return (
        <div className={styles.wrapper}>
            <section className={styles.header}>
                <p className={styles.kicker}>COLLECTION INSIGHTS</p>
                <h1>Studio Analytics</h1>
                <p className={styles.subtitle}>
                    Visual overview of your beauty inventory, routine readiness, and wishlist.
                </p>
            </section>

            <section className={styles.kpiGrid}>
                <div className={`panel ${styles.kpiCard}`}>
                    <span className={styles.kpiLabel}>Total products</span>
                    <strong className={styles.kpiValue}>{stats.total}</strong>
                </div>

                <div className={`panel ${styles.kpiCard}`}>
                    <span className={styles.kpiLabel}>In stock</span>
                    <strong className={`${styles.kpiValue} ${styles.successText}`}>
                        {stats.inStock}
                    </strong>
                </div>

                <div className={`panel ${styles.kpiCard}`}>
                    <span className={styles.kpiLabel}>Wishlist items</span>
                    <strong className={styles.kpiValue}>{stats.wishlist}</strong>
                </div>

                <div className={`panel ${styles.kpiCard}`}>
                    <span className={styles.kpiLabel}>Routine readiness</span>
                    <strong className={styles.kpiValue}>
                        {stats.routineBreakdown.readinessPercentage}%
                    </strong>
                </div>
            </section>

            <div className={styles.chartsGrid}>
                <section className="panel">
                    <h2>Products by Category</h2>
                    <div className={styles.donutWrapper}>
                        <svg viewBox="0 0 140 140" className={styles.donutSvg} aria-label="Category distribution chart">
                            <circle
                                cx="70"
                                cy="70"
                                r={radius}
                                fill="transparent"
                                stroke="var(--border)"
                                strokeWidth="18"
                            />
                            {stats.total > 0 &&
                                stats.byCategory.map((item) => {
                                    if (item.count === 0) return null;
                                    const fraction = item.count / stats.total;
                                    const dashArray = `${fraction * circumference} ${circumference}`;
                                    const dashOffset = -cumulativePercent * circumference;
                                    cumulativePercent += fraction;

                                    return (
                                        <circle
                                            key={item.category}
                                            cx="70"
                                            cy="70"
                                            r={radius}
                                            fill="transparent"
                                            stroke={CATEGORY_COLORS[item.category] || "var(--accent)"}
                                            strokeWidth="18"
                                            strokeDasharray={dashArray}
                                            strokeDashoffset={dashOffset}
                                            transform="rotate(-90 70 70)"
                                        />
                                    );
                                })}
                            <text x="70" y="67" textAnchor="middle" className={styles.donutTotal}>
                                {stats.total}
                            </text>
                            <text x="70" y="83" textAnchor="middle" className={styles.donutSub}>
                                items
                            </text>
                        </svg>

                        <ul className={styles.legend}>
                            {stats.byCategory.map((item) => (
                                <li key={item.category} className={styles.legendItem}>
                                    <span
                                        className={styles.dot}
                                        style={{ backgroundColor: CATEGORY_COLORS[item.category] }}
                                    />
                                    <span className={styles.legendName}>{item.category}</span>
                                    <span className={styles.legendValue}>
                                        {item.count} ({item.percentage}%)
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="panel">
                    <h2>Coverage by Target Area</h2>
                    <div className={styles.barChart}>
                        {stats.byTargetArea.map((item) => (
                            <div key={item.targetArea} className={styles.barRow}>
                                <div className={styles.barHeader}>
                                    <span>{item.targetArea}</span>
                                    <span>
                                        {item.count} {item.count === 1 ? "product" : "products"} ({item.percentage}%)
                                    </span>
                                </div>
                                <div className={styles.barTrack}>
                                    <div
                                        className={styles.barFill}
                                        style={{
                                            width: `${item.percentage}%`,
                                            backgroundColor: AREA_COLORS[item.targetArea],
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.routineSummary}>
                        <h3>Routine Breakdown</h3>
                        <div className={styles.routinePills}>
                            <span>☀ Morning (AM): <strong>{stats.routineBreakdown.AM}</strong></span>
                            <span>☾ Evening (PM): <strong>{stats.routineBreakdown.PM}</strong></span>
                            <span>✦ Weekly: <strong>{stats.routineBreakdown.Weekly}</strong></span>
                        </div>
                    </div>
                </section>
            </div>

            {stats.missingFromRoutine.length > 0 && (
                <section className="panel">
                    <h2>Restock Alerts for Your Routine</h2>
                    <p className={styles.alertNote}>
                        These products are assigned to your routine but are currently out of stock:
                    </p>
                    <ul className={styles.alertList}>
                        {stats.missingFromRoutine.map((item) => (
                            <li key={item.id} className={styles.alertItem}>
                                <Link to={`/products/${item.id}`}>{item.productName}</Link>
                                <span className={styles.slotPill}>{item.routineSlot}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}