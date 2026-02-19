import {
  PRODUCT_STORE_LIST,
  MODULE_ORDER,
  PRODUCT_LIST,
  RESOURCE_LIST,
} from "./../../constant/index";
import { useState, useMemo } from "react";
import { fetchProductStores } from "../service/product-store";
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

export const useSearchResults = () => {
  const [storePagination] = useAtom<TPagination>(storePaginationAtom);
  const [payloadFilterApplied] = useAtom<filters>(payloadFilterAppliedAtom);
  const [payloadSortFilterApplied] = useAtom<string>(
    payloadSortFilterAppliedAtom
  );
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const [isProductStoreListloading, setIsProductStoreListLoading] =
    useState(false);
  const [error, setError] = useState<string | null>(null);
  const [productStoreError, setProductStoreError] = useState(false);
  const [productStoreListresponse, setProductStoreListresponse] = useState({
    productStores: null as any,
    prodStrPagination: {
      totalSize: 0,
      currentPage: 0,
      size: 0,
      lastPageNumber: 0,
    },
  });

  const apiMode = useMemo(() => GET_API_MODE(), []);
  const apiBaseUrl = useMemo(() => {
    return GET_API_ENDPOINT_BASE_URL(apiMode);
  }, []);

  const fetchProductStoreData = async (
    searchQuery: string,
    spellCheck?: boolean
  ) => {
    const storeResponse = await fetchProductStores(
      apiBaseUrl,
      storePagination.size,
      storePagination.currentPage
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
  const fetchSpecific = async (searchQuery: string, spellCheck?: boolean) => {
    try {
      setIsProductStoreListLoading(true);
      await fetchProductStoreData(searchQuery, spellCheck);
    } catch (err) {
      setError("Something went wrong!" + err);
    } finally {
      setIsProductStoreListLoading(false);
    }
  };

  //   const fetchSpecificWithResponse = async (
  //     isFromFilter: boolean,
  //     searchQuery: string,
  //     action:
  //       | typeof MODULE_ORDER
  //       | typeof PRODUCT_LIST
  //       | typeof PRODUCT_STORE_LIST
  //       | typeof RESOURCE_LIST,
  //     payloadFilterAppliedValue?: filters,
  //     sort?: string,
  //     spellCheck?: boolean
  //   ) => {
  //     let response = null;

  //     try {
  //       if (action === MODULE_ORDER) {
  //         response = await fetchModuleData(searchQuery);
  //       } else if (action === PRODUCT_STORE_LIST) {
  //         setIsProductStoreListLoading(true);
  //         response = await fetchProductStoreData(searchQuery);
  //       }
  //     } catch (err) {
  //       setError("Something went wrong!");
  //     } finally {
  //       setIsProductStoreListLoading(false);
  //     }
  //     return response;
  //   };
  return {
    isProductStoreListloading,
    error,
    ...productStoreListresponse,
    apiBaseUrl,
    fetchSpecific,
    // fetchSpecific,
    // fetchSpecificWithResponse,
    productStoreError,
  };
};
