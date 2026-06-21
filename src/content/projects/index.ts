import type { Locale } from "../../i18n/types";

import clothesShopVi from "./vi/clothes-shop";
import apartmentManagementVi from "./vi/apartment-management";
import smartGardenVi from "./vi/smart-garden";

import clothesShopEn from "./en/clothes-shop";
import apartmentManagementEn from "./en/apartment-management";
import smartGardenEn from "./en/smart-garden";

export const projectIds = ["clothes-shop", "apartment-management", "smart-garden"];

export const projectModules: Record<Locale, Record<string, any>> = {
  vi: {
    "clothes-shop": { default: clothesShopVi },
    "apartment-management": { default: apartmentManagementVi },
    "smart-garden": { default: smartGardenVi }
  },
  en: {
    "clothes-shop": { default: clothesShopEn },
    "apartment-management": { default: apartmentManagementEn },
    "smart-garden": { default: smartGardenEn }
  }
};
