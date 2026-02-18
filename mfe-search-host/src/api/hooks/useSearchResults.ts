import {
  PRODUCT_STORE_LIST,
  MODULE_ORDER,
  PRODUCT_LIST,
  RESOURCE_LIST,
} from "./../../constant/index";
import { useState, useMemo } from "react";
import { fetchProducts } from "../service/product";
import { fetchProductStores } from "../service/product-store";
import { fetchModuleOrder } from "../service/module-order";
import {
  TPagination,
  filters,
  ModuleRanker,
  FetchMultipleParams,
  searchAppConfig,
} from "../../utils/types/types";
import { useAtom, useAtomValue } from "jotai";
import {
  payloadFilterAppliedAtom,
  resourcePayloadFilterAppliedAtom,
  payloadSortFilterAppliedAtom,
  resourcePayloadSortFilterAppliedAtom,
  productPaginationAtom,
  storePaginationAtom,
  appConfigAtom,
  resourcePaginationAtom,
} from "mfeStore/store";
import {
  GET_API_ENDPOINT_BASE_URL,
  GET_API_MODE,
} from "../../utils/urlResolvers";
import { fetchResource } from "../service/resource";

export const useSearchResults = () => {
  const [productPagination] = useAtom<TPagination>(productPaginationAtom);
  const [storePagination] = useAtom<TPagination>(storePaginationAtom);
  const [resourcePagination] = useAtom<TPagination>(resourcePaginationAtom);
  const [payloadFilterApplied] = useAtom<filters>(payloadFilterAppliedAtom);
  const [resourcePayloadFilterApplied] = useAtom<filters>(
    resourcePayloadFilterAppliedAtom
  );
  const [payloadSortFilterApplied] = useAtom<string>(
    payloadSortFilterAppliedAtom
  );
  const [resourcePayloadSortFilterApplied] = useAtom<string>(
    resourcePayloadSortFilterAppliedAtom
  );
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const [isProductListloading, setIsProductListLoading] = useState(true);
  const [isProductStoreListloading, setIsProductStoreListLoading] =
    useState(false);
  const [isResourceListloading, setIsResourceListLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [productError, setProductError] = useState(false);
  const [productStoreError, setProductStoreError] = useState(false);
  const [resourceError, setResourceError] = useState(false);
  const [productListresponse, setProductListresponse] = useState({
    products: null as any,
    prodPagination: {
      totalSize: 0,
      currentPage: 0,
      size: 0,
      lastPageNumber: 0,
    },
  });
  const [productStoreListresponse, setProductStoreListresponse] = useState({
    productStores: null as any,
    prodStrPagination: {
      totalSize: 0,
      currentPage: 0,
      size: 0,
      lastPageNumber: 0,
    },
  });

  const [resourceListresponse, setResourceListresponse] = useState({
    resources: null as any,
    resPagination: { totalSize: 0, currentPage: 0, size: 0, lastPageNumber: 0 },
  });
  const [moduleOrderResponse, setModuleOrderResponse] = useState({
    moduleOrder: null as ModuleRanker | null,
    hasAttemptedFetch: false,
  });

  const apiMode = useMemo(() => GET_API_MODE(), []);
  const apiBaseUrl = useMemo(() => {
    return GET_API_ENDPOINT_BASE_URL(apiMode);
  }, []);

  const apiBaseUrlResource = useMemo(() => {
    return GET_API_ENDPOINT_BASE_URL(apiMode, { isResourceService: true });
  }, []);

  const apiBaseUrlModuleRanker = useMemo(
    () => GET_API_ENDPOINT_BASE_URL(apiMode, { isModuleRanker: true }),
    []
  );

  const toggleLoader = (
    action:
      | typeof MODULE_ORDER
      | typeof PRODUCT_LIST
      | typeof PRODUCT_STORE_LIST
      | typeof RESOURCE_LIST,
    bool: boolean
  ) => {
    if (action === MODULE_ORDER) {
      // do nothing
    }
    if (action === PRODUCT_LIST) {
      setIsProductListLoading(bool);
    }
    if (action === PRODUCT_STORE_LIST) {
      setIsProductStoreListLoading(bool);
    }
    if (action === RESOURCE_LIST) {
      setIsResourceListLoading(bool);
    }
  };

  const setComponentError = (
    action:
      | typeof PRODUCT_LIST
      | typeof PRODUCT_STORE_LIST
      | typeof RESOURCE_LIST,
    error: any
  ) => {
    if (action === PRODUCT_LIST) {
      setProductError(error);
    }
    if (action === PRODUCT_STORE_LIST) {
      setProductStoreError(error);
    }
    if (action === RESOURCE_LIST) {
      setResourceError(error);
    }
  };

  const fetchModuleData = async (searchQuery: string) => {
    const moduleResponse = searchQuery
      ? await fetchModuleOrder(
          searchQuery,
          apiBaseUrlModuleRanker,
          appConfigValue
        )
      : {
          data: {
            moduleOrder: ["products"],
          },
        };
    const rankerData = moduleResponse.data;

    setModuleOrderResponse({
      moduleOrder: {
        keyword: searchQuery,
        moduleOrder:
          rankerData.moduleOrder.length > 0
            ? rankerData.moduleOrder
            : ["products", "stores"],
      },
      hasAttemptedFetch: true,
    });
    return rankerData.moduleOrder;
  };

  const fetchResourceData = async (
    searchQuery: string,
    spellCheck?: boolean
  ) => {
    const resourceResponse = await fetchResource(
      apiBaseUrlResource,
      searchQuery,
      resourcePagination.size,
      resourcePagination.currentPage,
      appConfigValue,
      resourcePayloadFilterApplied,
      resourcePayloadSortFilterApplied,
      spellCheck
    );

    setResourceListresponse({
      resources: resourceResponse,
      resPagination: {
        totalSize: resourceResponse?.totalResults,
        currentPage: resourcePagination.currentPage,
        size: resourcePagination.size,
        lastPageNumber: resourceResponse?.pagination?.totalPages,
      },
    });
  };

  const fetchProductData = async (
    searchQuery: string,
    spellCheck?: boolean
  ) => {
    const productResponse = await fetchProducts(
      apiBaseUrl,
      searchQuery,
      productPagination.size,
      productPagination.currentPage,
      appConfigValue,
      payloadFilterApplied,
      payloadSortFilterApplied,
      spellCheck
    );
    setProductListresponse({
      products: productResponse,
      prodPagination: {
        totalSize: productResponse.totalResults,
        currentPage: productPagination.currentPage,
        size: productPagination.size,
        lastPageNumber: productResponse?.pagination?.totalPages,
      },
    });
  };
  const fetchProductStoreData = async (
    searchQuery: string,
    spellCheck?: boolean
  ) => {
    const storeResponse = await fetchProductStores(
      apiBaseUrl,
      searchQuery,
      storePagination.size,
      storePagination.currentPage,
      appConfigValue,
      spellCheck
    );
    setProductStoreListresponse({
      productStores: storeResponse,
      prodStrPagination: {
        totalSize: storeResponse.totalHits,
        currentPage: storePagination.currentPage,
        size: storePagination.size,
        lastPageNumber: storeResponse?.pagination?.totalPages,
      },
    });
  };
  // const fetchMultiple = async ({
  //   searchQuery,
  //   fetchModules = true,
  //   fetchProductsData = true,
  //   fetchStores = true,
  //   moduleOrder,
  // }: FetchMultipleParams) => {
  //   try {
  //     const toBeExecuted = [];
  //     if (moduleOrder.indexOf("products") !== -1) {
  //       setIsProductListLoading(true);
  //       toBeExecuted.push(fetchProductData(searchQuery));
  //       // await fetchProductData(searchQuery);
  //     }
  //     if (moduleOrder.indexOf("stores") !== -1) {
  //       setIsProductStoreListLoading(true);
  //       toBeExecuted.push(fetchProductStoreData(searchQuery));
  //     }
  //     // await fetchProductStoreData(searchQuery);
  //     if (moduleOrder.indexOf("media-records") !== -1) {
  //       setIsResourceListLoading(true);
  //       toBeExecuted.push(fetchResourceData(searchQuery));
  //     }
  //     //  await fetchResourceData(searchQuery);
  //     await Promise.all(toBeExecuted);
  //   } catch (err) {
  //     setError("Something went wrong!");
  //     setIsProductListLoading(false);
  //     setIsProductStoreListLoading(false);
  //     setIsResourceListLoading(false);
  //   } finally {
  //     setIsProductListLoading(false);
  //     setIsProductStoreListLoading(false);
  //     setIsResourceListLoading(false);
  //   }
  // };

  const fetchSpecific = async (
    searchQuery: string,
    action:
      | typeof MODULE_ORDER
      | typeof PRODUCT_LIST
      | typeof PRODUCT_STORE_LIST
      | typeof RESOURCE_LIST,
    spellCheck?: boolean
  ) => {
    try {
      toggleLoader(action, true);
      if (action === MODULE_ORDER) {
        await fetchModuleData(searchQuery);
      } else if (action === PRODUCT_LIST) {
        setIsProductListLoading(true);
        await fetchProductData(searchQuery, spellCheck);
      } else if (action === PRODUCT_STORE_LIST) {
        setIsProductStoreListLoading(true);
        await fetchProductStoreData(searchQuery,spellCheck);
      } else if (action === RESOURCE_LIST) {
        setIsResourceListLoading(true);
        await fetchResourceData(searchQuery,spellCheck);
      }
    } catch (err) {
      setError("Something went wrong!");
      if (action !== MODULE_ORDER) {
        setComponentError(action, err);
      }
      toggleLoader(action, false);
    } finally {
      toggleLoader(action, false);
    }
  };

  const fetchSpecificWithResponse = async (
    isFromFilter: boolean,
    searchQuery: string,
    action:
      | typeof MODULE_ORDER
      | typeof PRODUCT_LIST
      | typeof PRODUCT_STORE_LIST
      | typeof RESOURCE_LIST,
    payloadFilterAppliedValue?: filters,
    sort?: string,
    spellCheck?: boolean
  ) => {
    let response = null;

    try {
      if (action === MODULE_ORDER) {
        response = await fetchModuleData(searchQuery);
      } else if (action === PRODUCT_LIST) {
        setIsProductListLoading(true);
        response = await fetchProducts(
          apiBaseUrl,
          searchQuery,
          productPagination.size,
          isFromFilter ? 1 : productPagination.currentPage,
          appConfigValue,
          payloadFilterAppliedValue,
          sort,
          spellCheck
        );

        setProductListresponse({
          products: response,
          prodPagination: {
            totalSize: response?.totalResults,
            currentPage: productPagination.currentPage,
            size: productPagination.size,
            lastPageNumber: response?.pagination?.totalPages,
          },
        });
      } else if (action === RESOURCE_LIST) {
        setIsResourceListLoading(true);
        response = await fetchResource(
          apiBaseUrl,
          searchQuery,
          productPagination.size,
          productPagination.currentPage,
          appConfigValue,
          payloadFilterAppliedValue,
          sort,
          spellCheck
        );

        setResourceListresponse({
          resources: response,
          resPagination: {
            totalSize: response?.totalResults,
            currentPage: productPagination.currentPage,
            size: productPagination.size,
            lastPageNumber: response?.pagination?.totalPages,
          },
        });
      } else if (action === PRODUCT_STORE_LIST) {
        setIsProductStoreListLoading(true);
        response = await fetchProductStoreData(searchQuery);
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setIsProductListLoading(false);
      setIsResourceListLoading(false);
      setIsProductStoreListLoading(false);
    }
    return response;
  };
  return {
    isProductListloading,
    isProductStoreListloading,
    isResourceListloading,
    error,
    ...productListresponse,
    ...productStoreListresponse,
    ...moduleOrderResponse,
    ...resourceListresponse,
    apiBaseUrl,
    // fetchMultiple,
    fetchSpecific,
    fetchSpecificWithResponse,
    fetchModuleData,
    productError,
    productStoreError,
    resourceError,
  };
};
