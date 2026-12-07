import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import categoriesRouter from "./routes/categories.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/auth", authRouter);

// Tot ce e sub /products cere un token valid
app.use("/products", requireAuth, productsRouter);
app.use("/categories", categoriesRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta nu există" });
});

app.use((err, req, res, next) => {
    // Cheie străină invalidă (ex: category_id inexistent)
    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Categoria nu există" });
    }

    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;