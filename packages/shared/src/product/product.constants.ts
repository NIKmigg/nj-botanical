export const PLANT_UNITS = ["piece", "tray", "bundle"] as const;

export const PRODUCT_KINDS = [
  "vegetable_seedling",
  "herb",
  "fruit_plant",
  "soil",
  "accessory",
  "other",
] as const;

export const CULTIVATION_TYPES = ["indoor", "outdoor", "greenhouse"] as const;
export const LIGHT_REQUIREMENTS = ["sun", "partial_shade", "shade"] as const;
export const WATER_REQUIREMENTS = ["low", "medium", "high"] as const;
export const HARDINESS = ["frost_tender", "hardy", "perennial"] as const;
