import { Router } from "express";
import { parseId, valideazaProduct } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let products = [
    {
        id: 1,
        productName: "MAC Glow Play Blush",
        inStock: true,
        targetArea: "Face",
        category: "Makeup",
        user: "Ioana",
    },
    {
        id: 2,
        productName: "NYX Ultimate Shadow Palette",
        inStock: false,
        targetArea: "Eyes",
        category: "Makeup",
        user: "Ioana",
    },
    {
        id: 3,
        productName: "Kerastase Nutritive Mask",
        inStock: true,
        targetArea: "Hair",
        category: "Haircare",
        user: "Ioana",
    },
    {
        id: 4,
        productName: "CeraVe Foaming Cleanser",
        inStock: true,
        targetArea: "Face",
        category: "Skincare",
        user: "Ioana",
    },
    {
        id: 5,
        productName: "Sol de Janeiro Body Lotion",
        inStock: false,
        targetArea: "Body",
        category: "Bodycare",
        user: "Ioana",
    },
    {
        id: 6,
        productName: "Laneige Lip Sleeping Mask",
        inStock: true,
        targetArea: "Face",
        category: "Makeup",
        user: "Ioana",
    },
];

let nextId = 7;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return -1;
    }

    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
        res.status(404).json({ error: "Produsul nu există" });
        return -1;
    }

    return index;
}

// GET /products
router.get("/", (req, res) => {
    res.json(products);
});

// GET /products/:id
router.get("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;

    res.json(products[index]);
});

// POST /products
router.post("/", (req, res) => {
    const { erori, date } = valideazaProduct(req.body ?? {});
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    const product = { id: nextId++, ...date };
    products.push(product);
    res.status(201).json(product);
});

// PATCH /products/:id (modificare parțială)
router.patch("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;

    const { erori, date } = valideazaProduct(req.body ?? {}, { partial: true });
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    products[index] = { ...products[index], ...date };
    res.json(products[index]);
});

// DELETE /products/:id
router.delete("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;

    products.splice(index, 1);
    res.status(204).end();
});

export default router;