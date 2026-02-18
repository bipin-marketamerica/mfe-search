import { ModuleRankerFlags } from "./types/types";

export const getModuleRankerFlag = (data: string[]): ModuleRankerFlags => {
  const [first, second, third] = data;

  let isResourceFirst = false;
  let isProductsFirst = false;
  let isStoresFirst = false;

  if (first === "stores") {
    isStoresFirst = true;
    if (second === "media-records") {
      isResourceFirst = true;
    } else if (second === "products") {
      isProductsFirst = true;
    }
  } else if (first === "media-records") {
    isResourceFirst = true;
  } else if (first === "products") {
    isProductsFirst = true;
  }

  return { isResourceFirst, isProductsFirst, isStoresFirst };
};
