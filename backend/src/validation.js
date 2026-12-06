export const TARGET_AREAS = ["Face", "Eyes", "Hair", "Body"];
export const ROUTINE_SLOTS = ["None", "AM", "PM", "Both", "Weekly"];

const PRODUCT_NAME_MIN = 3;
const PRODUCT_NAME_MAX = 80;

// partial: true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaProduct(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (!partial || body.productName !== undefined) {
        if (typeof body.productName !== "string" || body.productName.trim() === "") {
            erori.push("productName este obligatoriu");
        } else if (body.productName.trim().length < PRODUCT_NAME_MIN) {
            erori.push(`productName trebuie să aibă cel puțin ${PRODUCT_NAME_MIN} caractere`);
        } else if (body.productName.trim().length > PRODUCT_NAME_MAX) {
            erori.push(`productName are maximum ${PRODUCT_NAME_MAX} de caractere`);
        } else {
            date.product_name = body.productName.trim();
        }
    }

    if (!partial || body.targetArea !== undefined) {
        const targetArea = body.targetArea ?? "Face";
        if (!TARGET_AREAS.includes(targetArea)) {
            erori.push(`targetArea trebuie să fie una din: ${TARGET_AREAS.join(", ")}`);
        } else {
            date.target_area = targetArea;
        }
    }

    if (body.inStock !== undefined) {
        if (typeof body.inStock !== "boolean") {
            erori.push("inStock trebuie să fie true sau false");
        } else {
            date.in_stock = body.inStock;
        }
    } else if (!partial) {
        date.in_stock = true;
    }

    if (body.isWishlist !== undefined) {
        if (typeof body.isWishlist !== "boolean") {
            erori.push("isWishlist trebuie să fie true sau false");
        } else {
            date.is_wishlist = body.isWishlist;
        }
    } else if (!partial) {
        date.is_wishlist = false;
    }

    if (body.routineSlot !== undefined) {
        if (!ROUTINE_SLOTS.includes(body.routineSlot)) {
            erori.push(`routineSlot trebuie să fie una din: ${ROUTINE_SLOTS.join(", ")}`);
        } else {
            date.routine_slot = body.routineSlot;
        }
    } else if (!partial) {
        date.routine_slot = "None";
    }

    // null sau lipsă înseamnă fără categorie
    if (!partial || body.category_id !== undefined) {
        const c = body.category_id ?? null;
        if (c !== null && (!Number.isInteger(c) || c <= 0)) {
            erori.push("category_id trebuie să fie un id valid sau null");
        } else {
            date.category_id = c;
        }
    }

    return { erori, date };
}

export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}