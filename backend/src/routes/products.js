import { Router } from "express";
import { pool } from "../db.js";
import { TARGET_AREAS, parseId, valideazaProduct } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// LEFT JOIN cu categories și users pentru a aduce numele categoriei și al utilizatorului
const SELECT_PRODUCT = `
    SELECT
        p.id,
        p.product_name AS productName,
        p.in_stock AS inStock,
        p.is_wishlist AS isWishlist,
        p.routine_slot AS routineSlot,
        p.target_area AS targetArea,
        p.category_id,
        c.name AS category_name,
        u.nume AS user,
    p.created_at
    FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        LEFT JOIN users u ON u.id = p.user_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapProduct(row) {
    return {
        ...row,
        inStock: Boolean(row.inStock),
        isWishlist: Boolean(row.isWishlist),
    };
}

async function getProduct(id, userId) {
    const [rows] = await pool.query(
        `${SELECT_PRODUCT} WHERE p.id = ? AND p.user_id = ?`,
        [id, userId]
    );
    return rows.length ? mapProduct(rows[0]) : null;
}

async function loadProduct(req, res) {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return null;
    }

    const product = await getProduct(id, req.user.id);
    if (!product) {
        res.status(404).json({ error: "Produsul nu există" });
        return null;
    }

    return product;
}

// GET /products/stats
router.get("/stats", async (req, res) => {
    const [rows] = await pool.query(
        `${SELECT_PRODUCT} WHERE p.user_id = ? ORDER BY p.created_at DESC, p.id DESC`,
        [req.user.id]
    );
    const products = rows.map(mapProduct);

    const [catRows] = await pool.query("SELECT id, name FROM categories ORDER BY id ASC");

    const total = products.length;
    const inStock = products.filter((p) => p.inStock).length;
    const outOfStock = total - inStock;
    const wishlist = products.filter((p) => p.isWishlist).length;

    const byCategory = catRows.map((cat) => {
        const count = products.filter((p) => p.category_id === cat.id).length;
        return {
            category: cat.name,
            count,
            percentage: total > 0 ? Math.round((count / total) * 100) : 0,
        };
    });

    const uncategorizedCount = products.filter((p) => p.category_id === null).length;
    if (uncategorizedCount > 0) {
        byCategory.push({
            category: "Uncategorized",
            count: uncategorizedCount,
            percentage: total > 0 ? Math.round((uncategorizedCount / total) * 100) : 0,
        });
    }

    const byTargetArea = TARGET_AREAS.map((targetArea) => {
        const count = products.filter((p) => p.targetArea === targetArea).length;
        return {
            targetArea,
            count,
            percentage: total > 0 ? Math.round((count / total) * 100) : 0,
        };
    });

    const routineProducts = products.filter((p) => (p.routineSlot || "None") !== "None");
    const routineInStock = routineProducts.filter((p) => p.inStock).length;
    const missingFromRoutine = routineProducts.filter((p) => !p.inStock);

    const routineBreakdown = {
        AM: products.filter((p) => p.routineSlot === "AM" || p.routineSlot === "Both").length,
        PM: products.filter((p) => p.routineSlot === "PM" || p.routineSlot === "Both").length,
        Weekly: products.filter((p) => p.routineSlot === "Weekly").length,
        totalAssigned: routineProducts.length,
        inStock: routineInStock,
        readinessPercentage:
            routineProducts.length > 0
                ? Math.round((routineInStock / routineProducts.length) * 100)
                : 100,
    };

    res.json({
        total,
        inStock,
        outOfStock,
        wishlist,
        byCategory,
        byTargetArea,
        routineBreakdown,
        missingFromRoutine,
    });
});

// GET /products
router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        `${SELECT_PRODUCT} WHERE p.user_id = ? ORDER BY p.in_stock DESC, p.created_at DESC, p.id DESC`,
        [req.user.id]
    );
    res.json(rows.map(mapProduct));
});

// GET /products/:id
router.get("/:id", async (req, res) => {
    const product = await loadProduct(req, res);
    if (product) res.json(product);
});

// POST /products
router.post("/", async (req, res) => {
    const { erori, date } = valideazaProduct(req.body ?? {});
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    const [result] = await pool.query(
        `INSERT INTO products (user_id, category_id, product_name, in_stock, is_wishlist, routine_slot, target_area)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            req.user.id,
            date.category_id,
            date.product_name,
            date.in_stock,
            date.is_wishlist,
            date.routine_slot,
            date.target_area,
        ]
    );

    res.status(201).json(await getProduct(result.insertId, req.user.id));
});

// PATCH /products/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
    const product = await loadProduct(req, res);
    if (!product) return;

    const { erori, date } = valideazaProduct(req.body ?? {}, { partial: true });
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    const coloane = Object.keys(date);
    if (coloane.length === 0) {
        return res.status(400).json({ error: "Nimic de actualizat" });
    }

    const set = coloane.map((col) => `${col} = ?`).join(", ");
    await pool.query(
        `UPDATE products SET ${set} WHERE id = ? AND user_id = ?`,
        [...coloane.map((col) => date[col]), product.id, req.user.id]
    );

    res.json(await getProduct(product.id, req.user.id));
});

// DELETE /products/:id
router.delete("/:id", async (req, res) => {
    const product = await loadProduct(req, res);
    if (!product) return;

    await pool.query("DELETE FROM products WHERE id = ? AND user_id = ?", [
        product.id,
        req.user.id,
    ]);

    res.status(204).end();
});

export default router;