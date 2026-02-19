import React, { ReactElement, useEffect, useMemo } from "react";
import { useSearchResults } from "./api/hooks/useSearchResults";
import { withLazySkeleton } from "./component/LazyWIthSkeleton/LazyWithSkeleton";
import ProductStoreSkeleton from "./component/Skeleton/ProductStoreSkeleton/ProductStoreSkeleton";
import { useAtom, useSetAtom } from "jotai";
import { productStoreAtom, storePaginationAtom } from "mfeStore/store";
import { ListingCategoryEnum, PaginationData } from "./utils/types/types";
import ErrorWrapper from "./component/ErrorWrapper/ErrorWrapper";
import RemoteWrapper from "./component/mfe-load/RemoteWrapper";
import ResultHeading from "./component/ResultHeading/ResultHeading";
import FilterSkeleton from "./component/Skeleton/FilterSkeleton/FilterSkeleton";

interface AppProps {}

const App: React.FC<AppProps> = () => {
  const setProductStores = useSetAtom(productStoreAtom);
  const [storePaginationAtomValue, setStorePaginationAtomValue] =
    useAtom<PaginationData>(storePaginationAtom);

  const {
    error,
    prodStrPagination,
    fetchSpecific,
    productStores,
    isProductStoreListloading,
    productStoreError,
  } = useSearchResults();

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

  const SearchFilter = useMemo(
    () =>
      withLazySkeleton(
        () => import("mfeSearchFilter/SearchFilter"),
        <>
          <FilterSkeleton />
        </>,
        isProductStoreListloading
      ),
    [isProductStoreListloading]
  );

  useEffect(() => {
    fetchSpecific("");
  }, []);

  useEffect(() => {
    if (productStores) {
      setProductStores(productStores?.hits ?? []);
      setStorePaginationAtomValue(prodStrPagination);
      console.log("prods", productStores?.hits);
    }
  }, [productStores]);

  return (
    <div style={{ position: "relative", zIndex: 1, background: "white" }}>
      <RemoteWrapper
        fallback={
          <ProductStoreSkeleton NumberOfTimesTobeRendered={4} singleRow />
        }
      >
        <ErrorWrapper error={productStoreError} title={"Store"}>
          <ProductStoreList partial={false} loading={isProductStoreListloading}>
            <ResultHeading
              resultQuantity={productStores?.totalHits}
              isPartialHeading={
                productStores?.messages?.spellCheck?.correctedQuery
                  ? false
                  : true
              }
              query={""}
              type={ListingCategoryEnum.STORE}
              correctedQuery={
                productStores?.messages?.spellCheck?.correctedQuery
              }
              isSearchInsteadClicked={false}
              handleSearchInsteadClick={() => {}}
            />
          </ProductStoreList>
        </ErrorWrapper>
      </RemoteWrapper>
    </div>
  );
};
export default App;
