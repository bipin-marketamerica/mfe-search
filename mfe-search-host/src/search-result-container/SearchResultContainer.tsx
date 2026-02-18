import React, {
  ReactElement,
  useCallback,
  useEffect,
  useState,
  useRef,
  useMemo,
  SetStateAction,
} from "react";
import {
  Module,
  filters,
  Product,
  PaginationData,
  ListingCategoryEnum,
  searchAppConfig,
  ModuleRanker,
} from "../utils/types/types";
import "./SearchResultContainer.scss";
import { useSearchResults } from "../api/hooks/useSearchResults";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  productStoreAtom,
  productsAtom,
  filtersAtom,
  productPaginationAtom,
  storePaginationAtom,
  payloadFilterAppliedAtom,
  resourcePayloadFilterAppliedAtom,
  payloadSortFilterAppliedAtom,
  resourcePayloadSortFilterAppliedAtom,
  appConfigAtom,
  urlParamsAtom,
  resourceAtom,
  resourcePaginationAtom,
  unFranchiseFiltersAtom,
  currentLocationUrlAtom,
} from "mfeStore/store";
import RemoteWrapper from "../mfe-load/RemoteWrapper";
import "mfeProducts/styles";
import { PRODUCT_LIST, PRODUCT_STORE_LIST, RESOURCE_LIST } from "../constant";
import { NoResult, ResultHeading } from "../component";
import {
  setAddressBarUrlWithPush,
  setAddressBarUrlWithReplace,
} from "../utils/setAddressBarUrl";
import { setDataLayerProperty } from "../utils/setDataLayerProperty";
import { Spinner } from "react-bootstrap";
import { useContentStrings } from "../api/hooks/useContentStrings";
import Feedback from "../component/Feedback/Feedback";
import ErrorPage from "../component/ErrorPage/ErrorPage";
import { MAX_SIZE_ON_PARTIAL } from "../utils/helpers";
import FullPageView from "../component/FullPageView/FullPageView";
import HeadHelmet from "../component/HeadHelmet/HeadHelmet";
import { getModuleRankerFlag } from "../utils/getModuleRankerFlag";
import ProductListSkeleton from "../component/Skeleton/ProductListSkeleton/ProductListSkeleton";
import { withLazySkeleton } from "../component/LazyWIthSkeleton/LazyWithSkeleton";
import ProductStoreSkeleton from "../component/Skeleton/ProductStoreSkeleton/ProductStoreSkeleton";
import FilterSkeleton from "../component/Skeleton/FilterSkeleton/FilterSkeleton";
import ErrorWrapper from "../component/ErrorWrapper/ErrorWrapper";

interface SearchResultContainerProps {
  search?: string;
  isPopState?: boolean;
  setPopState: React.Dispatch<SetStateAction<boolean>>;
  moduleRanker: ModuleRanker;
}

const SearchResultContainer: React.FC<SearchResultContainerProps> = ({
  search = "",
  isPopState,
  setPopState,
  moduleRanker,
}) => {
  const { isProductsFirst, isResourceFirst, isStoresFirst } =
    getModuleRankerFlag(moduleRanker?.moduleOrder);
  const searchQuery: string = search;
  const [urlParam, setUrlParam] = useAtom<string | undefined>(urlParamsAtom);
  const [currentLocationUrlAtomValue, setCurrentLocationUrlAtom] =
    useAtom<string>(currentLocationUrlAtom);
  const setProducts = useSetAtom(productsAtom);
  const setResources = useSetAtom(resourceAtom);
  const [resPaginationAtom, setResPaginationAtom] = useAtom<PaginationData>(
    resourcePaginationAtom
  );
  const [payloadFilterAppliedValue, setPayloadFilterApplied] = useAtom<filters>(
    payloadFilterAppliedAtom
  );
  const setResourcePayloadFilterApplied = useSetAtom(
    resourcePayloadFilterAppliedAtom
  );
  const setProductStores = useSetAtom(productStoreAtom);
  const [prodPaginationAtom, setProdPaginationAtom] = useAtom<PaginationData>(
    productPaginationAtom
  );

  const [storePaginationAtomValue, setStorePaginationAtomValue] =
    useAtom<PaginationData>(storePaginationAtom);
  const [baseLocationHref, setBaseLocationHref] = useState<string>("");
  const prevPageRef = useRef<number>(prodPaginationAtom.currentPage);
  const [payloadSortFilterAppliedValue, setPayloadSortFilterAppliedValue] =
    useAtom<string>(payloadSortFilterAppliedAtom);
  const setResourcePayloadSortFilterAppliedValue = useSetAtom(
    resourcePayloadSortFilterAppliedAtom
  );
  const [filtersAtomValue, setFiltersAtomValue] = useAtom(filtersAtom);
  const setUnfranchiseFiltersAtomValue = useSetAtom(unFranchiseFiltersAtom);
  const [isFullView, setIsFullStore] = useState(false);
  const [fullViewSource, setFullViewSource] = useState<ListingCategoryEnum>();

  const [isSearchInsteadClicked, setSearchInsteadClicked] = useState(false);
  const [
    isSearchInsteadClickedBeforeViewAllClicked,
    setSearchInsteadBeforeViewAllClicked,
  ] = useState(false);
  const [isFullPageSearchInsteadClicked, setFullPageSearchInsteadClicked] =
    useState({
      type: "",
      isFullView: false,
    });
  const appConfig = useAtomValue<searchAppConfig>(appConfigAtom);

  const [paginationResetFromFilter, setPaginationResetFromFilter] =
    useState(false);
  const moduleOrder = moduleRanker?.moduleOrder;

  const {
    error,
    products,
    prodPagination,
    prodStrPagination,
    productStores,
    isProductListloading,
    isProductStoreListloading,
    isResourceListloading,
    resources,
    resPagination,
    productError,
    productStoreError,
    resourceError,
    fetchSpecific,
    fetchSpecificWithResponse,
  } = useSearchResults();

  const ProductList = useMemo(
    () =>
      withLazySkeleton(
        () => import("mfeProducts/ProductList"),
        <ProductListSkeleton NumberOfTimesTobeRendered={4} singleRow />,
        isProductListloading
      ),
    [isProductListloading]
  );

  const ProductStoreList = useMemo(
    () =>
      withLazySkeleton(
        () => import("mfeProducts/ProductStoreList"),
        <>
          <ProductStoreSkeleton NumberOfTimesTobeRendered={4} singleRow />
        </>,
        isProductStoreListloading
      ),
    [isProductStoreListloading]
  );
  const ResourceList = useMemo(
    () =>
      withLazySkeleton(
        () => import("mfeProducts/ResourceList"),
        <>
          <ProductListSkeleton NumberOfTimesTobeRendered={4} singleRow />
        </>,
        isResourceListloading
      ),
    [isResourceListloading]
  );

  const SearchFilter = useMemo(
    () =>
      withLazySkeleton(
        () => import("mfeSearchFilter/SearchFilter"),
        <>
          <FilterSkeleton />
        </>,
        isProductListloading && !isResourceFirst
      ),
    [isProductListloading, isResourceFirst]
  );

  const apiCallSheet: Record<Module, boolean> = useMemo(() => {
    return {
      products: moduleOrder.indexOf("products") !== -1,
      stores: moduleOrder.indexOf("stores") !== -1,
      "media-records": moduleOrder.indexOf("media-records") !== -1,
    };
  }, []);

  const showErrorPage = useMemo(() => {
    let showError = true;
    if (
      (apiCallSheet.products && !productError) ||
      (apiCallSheet.stores && !productStoreError) ||
      (apiCallSheet["media-records"] && !resourceError)
    ) {
      showError = false;
    }
    return showError;
  }, [productError, productStoreError, resourceError]);

  const metaFirstProdName =
    isProductsFirst && products?.hits?.[0]?.product?.caption;
  const metaFirstStoreName = isStoresFirst && productStores?.hits?.[0]?.name;
  const metaSecondStoreName = isStoresFirst && productStores?.hits?.[1]?.name;

  useEffect(() => {
    if (apiCallSheet.products) {
      if (isFullPageSearchInsteadClicked.isFullView) {
        isFullPageSearchInsteadClicked.type === ListingCategoryEnum.PRODUCT &&
          fetchSpecific(
            searchQuery,
            PRODUCT_LIST,
            isSearchInsteadClickedBeforeViewAllClicked
              ? isSearchInsteadClickedBeforeViewAllClicked
              : isSearchInsteadClicked
          );
      } else {
        fetchSpecific(searchQuery, PRODUCT_LIST, isSearchInsteadClicked);
      }
    }
    setBaseLocationHref(window.location.origin + "/s/" + searchQuery);
  }, [isSearchInsteadClicked]);

  useEffect(() => {
    if (apiCallSheet.stores) {
      if (isFullPageSearchInsteadClicked.isFullView) {
        isFullPageSearchInsteadClicked.type === ListingCategoryEnum.STORE &&
          fetchSpecific(
            searchQuery,
            PRODUCT_STORE_LIST,
            isSearchInsteadClickedBeforeViewAllClicked
              ? isSearchInsteadClickedBeforeViewAllClicked
              : isSearchInsteadClicked
          );
      } else {
        fetchSpecific(searchQuery, PRODUCT_STORE_LIST, isSearchInsteadClicked);
      }
    }
  }, [isSearchInsteadClicked]);
  useEffect(() => {
    if (apiCallSheet["media-records"]) {
      if (isFullPageSearchInsteadClicked.isFullView) {
        isFullPageSearchInsteadClicked.type === ListingCategoryEnum.RESOURCE &&
          fetchSpecific(
            searchQuery,
            RESOURCE_LIST,
            isSearchInsteadClickedBeforeViewAllClicked
              ? isSearchInsteadClickedBeforeViewAllClicked
              : isSearchInsteadClicked
          );
      } else {
        fetchSpecific(searchQuery, RESOURCE_LIST, isSearchInsteadClicked);
      }
    }
  }, [isSearchInsteadClicked]);

  const dataLayerSet = () => {
    setDataLayerProperty("searchTerm", searchQuery);
    setDataLayerProperty("searchResultsCount", products?.totalResults);
    setDataLayerProperty("searchPageNumber", products?.pagination?.page);
    setDataLayerProperty("searchSort", payloadSortFilterAppliedValue);
    setDataLayerProperty("topVIDs", "");
    setDataLayerProperty("spellCheckedSearchTerm", "");
    setDataLayerProperty("numberOfStoreResults", 0);
    setDataLayerProperty(
      "topProds",
      products?.hits
        .slice(0, 30)
        .map((item: Product) => item.prodId)
        .join(",")
    );
    setDataLayerProperty(
      "topOPs",
      productStores?.hits
        ?.slice(0, 30)
        .map((item: any) => item.supplemental?.goldenRecord?.opContainerId)
        .join(",") || []
    );
    setDataLayerProperty(
      "searchFilterNames",
      products?.filters?.filtersApplied
        ?.map((filter: filters) => {
          const { selectedOptions } = filter;
          return selectedOptions?.map((option) => {
            if ((filter.name as any) === "Shipping Offers") {
              return `${option.value}-${option.value}`;
            } else if ((filter.name as any) === "Exclusive Brands") {
              return `${filter.name}-true`;
            } else {
              const id = option.nodeId || option.catalogId || option.identifier;
              return `${option.value.toLowerCase()}-${id}`;
            }
          });
        })
        .flat()
        .join(", ")
    );
    const formattedModuleRank = moduleOrder
      .map((item) => {
        if (item === "products") return "Product";
        if (item === "stores") return "Store";
        return item;
      })
      .join("-");

    setDataLayerProperty("moduleRank", formattedModuleRank);
  };

  useEffect(() => {
    if (products) {
      setProducts(products?.hits ?? []);
      setFiltersAtomValue(products?.filters);
      !isFullView && setCurrentLocationUrlAtom(products.searchUrl);
      // if (isPopState) {
      //   setAddressBarUrlWithReplace(products.searchUrl, urlParam);
      // } else {
      //   setAddressBarUrlWithPush(products.searchUrl, urlParam);
      // }
      // setUrlParam("");
      setProdPaginationAtom(prodPagination);
      dataLayerSet();
      const searchBar: any = document.getElementById("quick-search-input");
      if (searchBar) {
        searchBar.value = searchQuery;
      }
    }
  }, [products]);

  useEffect(() => {
    if (resources) {
      setResources(resources?.hits ?? []);
      setUnfranchiseFiltersAtomValue(resources?.filters ?? []);
      setResPaginationAtom(resPagination);
    }
  }, [resources]);

  useEffect(() => {
    if (productStores) {
      setProductStores(productStores?.hits ?? []);
      setStorePaginationAtomValue(prodStrPagination);
      setDataLayerProperty(
        "numberOfStoreResults",
        productStores?.totalHits || 0
      );
      setDataLayerProperty(
        "topVIDs",
        productStores?.hits
          .slice(0, 30)
          .map((item: any) => item.volumeId)
          .join(",")
      );
    }
  }, [productStores]);

  useEffect(() => {
    if (resources) {
      fetchSpecific(searchQuery, RESOURCE_LIST);
    }
  }, [resPaginationAtom.currentPage]);

  useEffect(() => {
    if (prodPaginationAtom.currentPage !== prevPageRef.current) {
      if (prodPaginationAtom && !paginationResetFromFilter) {
        setPopState(false);
        setDataLayerProperty(
          "searchPageNumber",
          prodPaginationAtom.currentPage
        );
        fetchSpecific(searchQuery, PRODUCT_LIST, isSearchInsteadClicked);
        prevPageRef.current = prodPaginationAtom.currentPage;
      }
    }
  }, [prodPaginationAtom.currentPage]);

  useEffect(() => {
    if (paginationResetFromFilter) {
      setProdPaginationAtom((prev) => ({
        ...prev,
        currentPage: 1,
      }));
      setPaginationResetFromFilter(false);
    }
  }, [paginationResetFromFilter]);

  useEffect(() => {
    if (productStores) {
      fetchSpecific(searchQuery, PRODUCT_STORE_LIST);
    }
  }, [storePaginationAtomValue.currentPage, storePaginationAtomValue.size]);

  const viewAll = useCallback(
    (view: boolean, source: ListingCategoryEnum) => {
      setFullPageSearchInsteadClicked({ type: source, isFullView: !view });

      if (view) {
        setSearchInsteadBeforeViewAllClicked(isSearchInsteadClicked);
        if (appConfig.siteType === "U") {
          setAddressBarUrlWithReplace(baseLocationHref);
        }
        setFullViewSource(source);
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }
      if (!view) {
        setSearchInsteadClicked(isSearchInsteadClickedBeforeViewAllClicked);

        setAddressBarUrlWithReplace(currentLocationUrlAtomValue);
        // resetting to initial state
        if (source === ListingCategoryEnum.STORE) {
          if (storePaginationAtomValue.currentPage !== 1) {
            setStorePaginationAtomValue((ps) => ({
              ...ps,
              currentPage: 1,
            }));
          }
          isSearchInsteadClickedBeforeViewAllClicked &&
            fetchSpecific(
              searchQuery,
              PRODUCT_STORE_LIST,
              isSearchInsteadClickedBeforeViewAllClicked
            );
        }
        if (source === ListingCategoryEnum.PRODUCT) {
          if (prodPaginationAtom.currentPage !== 1) {
            setProdPaginationAtom((ps) => ({
              ...ps,
              currentPage: 1,
            }));
          }
        }
        if (source === ListingCategoryEnum.RESOURCE) {
          if (resPaginationAtom.currentPage !== 1) {
            setResPaginationAtom((ps) => ({
              ...ps,
              currentPage: 1,
            }));
          }
          isSearchInsteadClickedBeforeViewAllClicked &&
            fetchSpecific(
              searchQuery,
              RESOURCE_LIST,
              isSearchInsteadClickedBeforeViewAllClicked
            );
        }
      }

      setIsFullStore(view);
    },
    [
      storePaginationAtomValue.currentPage,
      currentLocationUrlAtomValue,
      baseLocationHref,
      isSearchInsteadClicked,
      isSearchInsteadClickedBeforeViewAllClicked,
    ]
  );

  const { getString } = useContentStrings();

  const isRelatedSearch = useMemo(
    () =>
      products?.messages?.relatedSearchApplied?.isZeroResultOnOriginalSearch,
    [products?.messages?.relatedSearchApplied?.isZeroResultOnOriginalSearch]
  );

  const fullPageSourceData = useMemo(() => {
    if (fullViewSource === ListingCategoryEnum.PRODUCT) {
      return products;
    } else if (fullViewSource === ListingCategoryEnum.STORE) {
      return productStores;
    } else {
      return resources;
    }
  }, [fullViewSource, products, productStores, resources]);

  const handleSearchEvent = async (
    payloadFilterApplied: filters,
    sortApplied?: string
  ) => {
    const res = await fetchSpecificWithResponse(
      true,
      searchQuery,
      PRODUCT_LIST,
      payloadFilterApplied,
      sortApplied,
      isSearchInsteadClicked
    );
    sortApplied && setPayloadSortFilterAppliedValue(sortApplied);
    sortApplied && setDataLayerProperty("searchSort", sortApplied);
    setPaginationResetFromFilter(true);
    setProdPaginationAtom({
      totalSize: res?.totalResults,
      currentPage: 1,
      size: prodPaginationAtom.size,
    });
    prevPageRef.current = 1;
    setPayloadFilterApplied(payloadFilterApplied);
    setProducts(res?.hits as Product[]);
    setResources(resources?.hits ?? []);
    if (isPopState) {
      setAddressBarUrlWithReplace(products.searchUrl);
    } else {
      setAddressBarUrlWithPush(products.searchUrl);
    }
    return res;
  };

  const handleUfSearchEvent = async (
    payloadFilterApplied: filters,
    sortApplied?: string
  ) => {
    const res = await fetchSpecificWithResponse(
      true,
      searchQuery,
      RESOURCE_LIST,
      payloadFilterApplied,
      sortApplied,
      isSearchInsteadClicked
    );
    sortApplied && setResourcePayloadSortFilterAppliedValue(sortApplied);
    sortApplied && setDataLayerProperty("searchSort", sortApplied);
    setPaginationResetFromFilter(true);
    setResPaginationAtom({
      totalSize: res?.totalResults,
      currentPage: 1,
      size: resPaginationAtom.size,
    });
    prevPageRef.current = 1;
    setResourcePayloadFilterApplied(payloadFilterApplied);
    return res;
  };

  const handleSearchInsteadClick = async (
    type: ListingCategoryEnum,
    isFullView: boolean
  ) => {
    setSearchInsteadClicked(true);
    setFullPageSearchInsteadClicked({ type: type, isFullView: isFullView });
    if (isPopState) {
      setAddressBarUrlWithReplace(products.searchUrl);
    } else {
      setAddressBarUrlWithPush(products.searchUrl);
    }
  };

  const renderFilter = (type: ListingCategoryEnum, totalQuantity: number) => {
    return (
      <SearchFilter
        handleSearchEvent={handleSearchEvent}
        handleUfSearchEvent={handleUfSearchEvent}
        isloading={false}
        entity={type}
      >
        <ResultHeading
          resultQuantity={totalQuantity}
          isPartialHeading={
            products?.messages?.spellCheck?.correctedQuery ? false : true
          }
          query={searchQuery}
          type={type}
          correctedQuery={products?.messages?.spellCheck?.correctedQuery}
          handleSearchInsteadClick={() => handleSearchInsteadClick(type, false)}
          isSearchInsteadClicked={isSearchInsteadClicked}
        />
      </SearchFilter>
    );
  };

  const storeRenderPartial = useMemo(() => {
    if (
      !isProductListloading &&
      !isProductStoreListloading &&
      !isResourceListloading
    ) {
      if (appConfig.siteType === "SHP") {
        if (apiCallSheet.products && products?.hits.length === 0) {
          return false;
        }
      }
      if (appConfig.siteType === "U") {
        if (
          (apiCallSheet.products && products?.hits?.length !== 0) ||
          (apiCallSheet["media-records"] && resources?.hits?.length !== 0)
        ) {
          return true;
        } else {
          return false;
        }
      }
    }
    return true;
  }, [isProductListloading, isProductStoreListloading, isResourceListloading]);
  const ModuleMapper: Record<Module, ReactElement> = {
    products: (
      <RemoteWrapper
        fallback={
          <>
            <FilterSkeleton />
            <div style={{ paddingTop: "30px" }}>
              <ProductListSkeleton NumberOfTimesTobeRendered={4} singleRow />
            </div>
          </>
        }
      >
        <ErrorWrapper error={productError} title={getString("product") || ""}>
          <>
            {filtersAtomValue &&
              !isRelatedSearch &&
              (isProductsFirst || !isResourceFirst) &&
              renderFilter(ListingCategoryEnum.PRODUCT, products?.totalResults)}

            <ProductList
              partial={
                products?.messages?.relatedSearchApplied
                  ?.isZeroResultOnOriginalSearch || isResourceFirst
              }
              loading={isProductListloading}
              correctedQuery={products?.messages?.spellCheck?.correctedQuery}
              actualKeyword={searchQuery}
              customHeading={
                <ResultHeading
                  resultQuantity={products?.totalResults}
                  isPartialHeading={
                    products?.messages?.spellCheck?.correctedQuery
                      ? false
                      : true || isResourceFirst
                  }
                  query={searchQuery}
                  type={ListingCategoryEnum.PRODUCT}
                  correctedQuery={
                    products?.messages?.spellCheck?.correctedQuery
                  }
                  handleSearchInsteadClick={() =>
                    handleSearchInsteadClick(ListingCategoryEnum.PRODUCT, false)
                  }
                  isSearchInsteadClicked={isSearchInsteadClicked}
                  isRelatedSearch={isRelatedSearch}
                  viewAllUrl={
                    prodPagination.totalSize > MAX_SIZE_ON_PARTIAL
                      ? viewAll
                      : undefined
                  }
                />
              }
            />
          </>
        </ErrorWrapper>
      </RemoteWrapper>
    ),
    stores: (
      <RemoteWrapper
        fallback={
          <ProductStoreSkeleton NumberOfTimesTobeRendered={4} singleRow />
        }
      >
        <ErrorWrapper
          error={productStoreError}
          title={getString("store") || ""}
        >
          <ProductStoreList
            partial={storeRenderPartial}
            loading={isProductStoreListloading}
          >
            <ResultHeading
              resultQuantity={productStores?.totalHits}
              isPartialHeading={
                productStores?.messages?.spellCheck?.correctedQuery
                  ? false
                  : true
              }
              query={searchQuery}
              type={ListingCategoryEnum.STORE}
              correctedQuery={
                productStores?.messages?.spellCheck?.correctedQuery
              }
              isSearchInsteadClicked={isSearchInsteadClicked}
              handleSearchInsteadClick={() =>
                handleSearchInsteadClick(ListingCategoryEnum.STORE, false)
              }
              viewAllUrl={
                storeRenderPartial &&
                prodStrPagination.totalSize > MAX_SIZE_ON_PARTIAL
                  ? viewAll
                  : undefined
              }
            />
          </ProductStoreList>
        </ErrorWrapper>
      </RemoteWrapper>
    ),
    "media-records": (
      <RemoteWrapper
        fallback={
          <ProductListSkeleton NumberOfTimesTobeRendered={4} singleRow />
        }
      >
        <ErrorWrapper
          error={resourceError}
          title={getString("resources") || ""}
        >
          <>
            {(!isProductsFirst || isResourceFirst) &&
              renderFilter(
                ListingCategoryEnum.RESOURCE,
                resources?.totalResults
              )}
            <ResourceList
              partial={!isResourceFirst}
              loading={isResourceListloading}
              actualKeyword={searchQuery}
              customHeading={
                <ResultHeading
                  resultQuantity={resources?.totalResults}
                  query={searchQuery}
                  type={ListingCategoryEnum.RESOURCE}
                  isPartialHeading={
                    resources?.messages?.spellCheck?.correctedQuery
                      ? false
                      : true
                  }
                  correctedQuery={
                    resources?.messages?.spellCheck?.correctedQuery
                  }
                  isSearchInsteadClicked={isSearchInsteadClicked}
                  handleSearchInsteadClick={() =>
                    handleSearchInsteadClick(
                      ListingCategoryEnum.RESOURCE,
                      false
                    )
                  }
                  viewAllUrl={
                    resPagination.totalSize > MAX_SIZE_ON_PARTIAL
                      ? viewAll
                      : undefined
                  }
                />
              }
            />
          </>
        </ErrorWrapper>
      </RemoteWrapper>
    ),
  };

  if (showErrorPage) return <ErrorPage query={search} />;

  return (
    <>
      <HeadHelmet
        type={appConfig.siteType}
        searchQuery={searchQuery}
        totalResults={products?.totalResults}
        totalStores={productStores?.totalHits}
        metaFirstProdName={metaFirstProdName}
        metaFirstStoreName={metaFirstStoreName}
        metaSecondStoreName={metaSecondStoreName}
        isProductsFirst={isProductsFirst}
        isStoresFirst={isStoresFirst}
      />
      <div className={`search-result-container ${appConfig.siteType}`}>
        <div
          className={`qa-search search-result-container-view ${
            isFullView ? "hide-view" : ""
          }`}
        >
          <NoResult
            keyword={searchQuery}
            productStores={productStores}
            products={products}
            moduleOrder={moduleOrder}
            resources={resources}
          />
          {moduleOrder.map((mod) => (
            <div key={mod}>{ModuleMapper[mod]}</div>
          ))}
        </div>
        <Spinner />
        <FullPageView
          sourceData={fullPageSourceData}
          searchQuery={searchQuery}
          handleSearchEvent={handleSearchEvent}
          handleUfSearchEvent={handleUfSearchEvent}
          handleSearchInsteadClick={handleSearchInsteadClick}
          correctedKeyword={products?.messages?.spellCheck?.correctedQuery}
          isSearchInsteadClicked={isSearchInsteadClicked}
          isLoading={
            isProductStoreListloading ||
            isProductListloading ||
            isResourceListloading
          }
          viewState={isFullView}
          source={fullViewSource!}
          goBack={viewAll}
        />
        <Feedback />
      </div>
    </>
  );
};

export default SearchResultContainer;
