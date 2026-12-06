import { useState } from "react";
import {
    PRODUCT_NAME_MAX,
    PRODUCT_NAME_MIN,
    ROUTINE_SLOTS,
    ROUTINE_SLOT_LABELS,
    TARGET_AREAS,
} from "../constants.js";
import styles from "./ProductForm.module.css";

const EMPTY_PRODUCT = {
    productName: "",
    category_id: null,
    targetArea: "Face",
    routineSlot: "None",
    isWishlist: false,
    inStock: true,
};

// Folosit atât la adăugare (ProductsPage), cât și la editare (ProductDetailPage).
export default function ProductForm({
                                        categories = [],
                                        initial = EMPTY_PRODUCT,
                                        onSubmit,
                                        submitLabel = "Add product",
                                        resetAfterSave = true,
                                        showStockToggle = false,
                                    }) {
    const [productName, setProductName] = useState(initial.productName ?? "");
    const [categoryId, setCategoryId] = useState(initial.category_id ?? null);
    const [targetArea, setTargetArea] = useState(initial.targetArea ?? "Face");
    const [routineSlot, setRoutineSlot] = useState(initial.routineSlot ?? "None");
    const [isWishlist, setIsWishlist] = useState(Boolean(initial.isWishlist));
    const [inStock, setInStock] = useState(initial.inStock ?? true);
    const [eroare, setEroare] = useState("");
    const [trimite, setTrimite] = useState(false);

    function valideaza() {
        const t = productName.trim();
        if (t === "") return "Product name is required.";
        if (t.length < PRODUCT_NAME_MIN) {
            return `Product name must be at least ${PRODUCT_NAME_MIN} characters.`;
        }
        if (t.length > PRODUCT_NAME_MAX) {
            return `Product name must be at most ${PRODUCT_NAME_MAX} characters.`;
        }
        return "";
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const mesaj = valideaza();
        if (mesaj) {
            setEroare(mesaj);
            return;
        }

        setEroare("");
        setTrimite(true);

        try {
            const computedInStock = showStockToggle ? inStock : !isWishlist;

            await onSubmit({
                productName: productName.trim(),
                category_id: categoryId,
                targetArea,
                routineSlot,
                isWishlist,
                inStock: computedInStock,
            });

            if (resetAfterSave) {
                setProductName(EMPTY_PRODUCT.productName);
                setCategoryId(EMPTY_PRODUCT.category_id);
                setTargetArea(EMPTY_PRODUCT.targetArea);
                setRoutineSlot(EMPTY_PRODUCT.routineSlot);
                setIsWishlist(EMPTY_PRODUCT.isWishlist);
                setInStock(EMPTY_PRODUCT.inStock);
            }
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            data-testid="form"
        >
            <label>
                Product name
                <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Ex: Laneige Lip Sleeping Mask"
                    maxLength={PRODUCT_NAME_MAX}
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-title"
                />
            </label>

            <label>
                Category
                <select
                    value={categoryId ?? ""}
                    onChange={(e) =>
                        setCategoryId(e.target.value === "" ? null : Number(e.target.value))
                    }
                    data-testid="form-category_id"
                >
                    <option value="">No category</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Target area
                <select
                    value={targetArea}
                    onChange={(e) => setTargetArea(e.target.value)}
                    data-testid="form-targetArea"
                >
                    {TARGET_AREAS.map((area) => (
                        <option key={area} value={area}>
                            {area}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Routine slot
                <select
                    value={routineSlot}
                    onChange={(e) => setRoutineSlot(e.target.value)}
                    data-testid="form-routineSlot"
                >
                    {ROUTINE_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                            {ROUTINE_SLOT_LABELS[slot]}
                        </option>
                    ))}
                </select>
            </label>

            {showStockToggle && (
                <label className={styles.checkboxLabel}>
                    <input
                        type="checkbox"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                        data-testid="form-inStock"
                    />
                    <span>In stock</span>
                </label>
            )}

            <label className={styles.checkboxLabel}>
                <input
                    type="checkbox"
                    checked={isWishlist}
                    onChange={(e) => setIsWishlist(e.target.checked)}
                    data-testid="form-isWishlist"
                />
                <span>
                    {showStockToggle
                        ? "Saved in Wishlist"
                        : "Add to Wishlist (not in stock yet)"}
                </span>
            </label>

            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}

            <button type="submit" disabled={trimite} data-testid="form-submit">
                {trimite ? "Saving..." : submitLabel}
            </button>
        </form>
    );
}