// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const CATEGORIES = ["Makeup", "Skincare", "Haircare", "Bodycare"];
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
            date.productName = body.productName.trim();
        }
    }

    if (!partial || body.category !== undefined) {
        const category = body.category ?? "Skincare";
        if (!CATEGORIES.includes(category)) {
            erori.push(`category trebuie să fie una din: ${CATEGORIES.join(", ")}`);
        } else {
            date.category = category;
        }
    }

    if (!partial || body.targetArea !== undefined) {
        const targetArea = body.targetArea ?? "Face";
        if (!TARGET_AREAS.includes(targetArea)) {
            erori.push(`targetArea trebuie să fie una din: ${TARGET_AREAS.join(", ")}`);
        } else {
            date.targetArea = targetArea;
        }
    }

    if (body.inStock !== undefined) {
        if (typeof body.inStock !== "boolean") {
            erori.push("inStock trebuie să fie true sau false");
        } else {
            date.inStock = body.inStock;
        }
    } else if (!partial) {
        date.inStock = true;
    }

    if (body.isWishlist !== undefined) {
        if (typeof body.isWishlist !== "boolean") {
            erori.push("isWishlist trebuie să fie true sau false");
        } else {
            date.isWishlist = body.isWishlist;
        }
    } else if (!partial) {
        date.isWishlist = false;
    }

    if (body.routineSlot !== undefined) {
        if (!ROUTINE_SLOTS.includes(body.routineSlot)) {
            erori.push(`routineSlot trebuie să fie una din: ${ROUTINE_SLOTS.join(", ")}`);
        } else {
            date.routineSlot = body.routineSlot;
        }
    } else if (!partial) {
        date.routineSlot = "None";
    }

    if (body.user !== undefined) {
        if (typeof body.user !== "string" || body.user.trim() === "") {
            erori.push("user trebuie să fie un text nevid");
        } else if (body.user.trim().length > 50) {
            erori.push("user are maximum 50 de caractere");
        } else {
            date.user = body.user.trim();
        }
    } else if (!partial) {
        date.user = "Ioana";
    }

    return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}