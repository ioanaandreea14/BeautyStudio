import { useState } from "react";

const CATEGORIES = ["Makeup", "Skincare", "Haircare", "Bodycare"];
const TARGET_AREAS = ["Face", "Eyes", "Hair", "Body"];
const PRODUCT_NAME_MIN = 3;
const PRODUCT_NAME_MAX = 80;

export default function ProductForm({ onAdd }) {
    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("Makeup");
    const [targetArea, setTargetArea] = useState("Face");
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
            await onAdd({
                productName: productName.trim(),
                category,
                targetArea,
                inStock: true,
                user: "Ioana",
            });
            setProductName("");
            setCategory("Makeup");
            setTargetArea("Face");
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form
            className="product-form"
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
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    data-testid="form-category"
                >
                    {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                            {c}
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

            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}

            <button type="submit" disabled={trimite} data-testid="form-submit">
                {trimite ? "Saving..." : "Add product"}
            </button>
        </form>
    );
}