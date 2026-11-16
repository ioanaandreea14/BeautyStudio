export const CATEGORIES = ["Makeup", "Skincare", "Haircare", "Bodycare"];

export const TARGET_AREAS = ["Face", "Eyes", "Hair", "Body"];

export const TARGET_AREA_LABELS = Object.fromEntries(
    TARGET_AREAS.map((area) => [area, area])
);

export const PRODUCT_NAME_MIN = 3;
export const PRODUCT_NAME_MAX = 80;