import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import styles from './Layout.module.css';

function getInitialTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function navClass({ isActive }) {
    return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
    const [theme, setTheme] = useState(getInitialTheme);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleToggleTheme() {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <div className={styles.app}>
            <header className={styles.header}>
                <Link to={user ? "/" : "/login"} className={styles.brand}>
                    <span className={styles.brandIcon}>✿</span>
                    <span>BeautyStudio</span>
                </Link>

                <div className={styles.headerRight}>
                    <nav className={styles.nav} data-testid="nav">
                        {user && (
                            <>
                                <NavLink to="/" end className={navClass}>
                                    Products
                                </NavLink>
                                <NavLink to="/rutina" className={navClass}>
                                    Routine
                                </NavLink>
                                <NavLink to="/statistici" className={navClass}>
                                    Analytics
                                </NavLink>
                            </>
                        )}

                        <NavLink to="/despre" className={navClass}>
                            About
                        </NavLink>

                        {user ? (
                            <div className={styles.userGroup}>
                                <span className={styles.user}>{user.nume}</span>
                                <button
                                    type="button"
                                    className={styles.logout}
                                    onClick={handleLogout}
                                    data-testid="logout"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <NavLink to="/login" className={navClass}>
                                    Sign in
                                </NavLink>
                                <NavLink to="/register" className={navClass}>
                                    Register
                                </NavLink>
                            </>
                        )}
                    </nav>

                    <button
                        className={styles.themeToggle}
                        onClick={handleToggleTheme}
                        aria-pressed={theme === "dark"}
                        aria-label="Toggle color theme"
                    >
                        {theme === "dark" ? "☀" : "☾"}
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <Outlet />
            </main>

            <footer className={styles.footer}>
                <p>BeautyStudio · Web Technologies</p>
            </footer>
        </div>
    );
}