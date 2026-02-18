import React, { useMemo } from "react";
import "./FullPageView.scss";
import RemoteWrapper from "../../mfe-load/RemoteWrapper";
import { useContentStrings } from "../../api/hooks/useContentStrings";
import { StateArray, TPagination, filters } from "../../utils/types/types";
import { ListingCategoryEnum } from "../../utils/types/types";
import { ResultHeading } from "..";
import { useAtomValue } from "jotai";

import {
  storePaginationAtom,
  resourcePaginationAtom,
  productPaginationAtom,
  filtersAtom,
  unFranchiseFiltersAtom,
} from "mfeStore/store";

const ProductStoreList = React.lazy(
  () => import("mfeProducts/ProductStoreList")
);

const ResourceList = React.lazy(() => import("mfeProducts/ResourceList"));
const ProductList = React.lazy(() => import("mfeProducts/ProductList"));
const SearchFilter = React.lazy(() => import("mfeSearchFilter/SearchFilter"));

interface FullPageViewProps {
  searchQuery: string;
  correctedKeyword: string;
  source: ListingCategoryEnum;
  sourceData: any;
  isLoading: boolean;
  handleSearchEvent: any;
  handleUfSearchEvent: any;
  viewState: boolean;
  isSearchInsteadClicked: boolean;
  goBack?: (view: boolean, source: ListingCategoryEnum) => void | undefined;
  handleSearchInsteadClick: (
    type: ListingCategoryEnum,
    isFullView: boolean
  ) => void;
}
const FullPageView: React.FC<FullPageViewProps> = ({
  searchQuery,
  source,
  correctedKeyword,
  sourceData,
  isLoading,
  handleSearchEvent,
  handleUfSearchEvent,
  viewState,
  isSearchInsteadClicked,
  goBack,
  handleSearchInsteadClick,
}) => {
  const { getString } = useContentStrings();
  const prodStrPagination = useAtomValue<TPagination>(storePaginationAtom);
  const resPagination = useAtomValue<TPagination>(resourcePaginationAtom);
  const productPagination = useAtomValue<TPagination>(productPaginationAtom);
  const filtersAtomValue = useAtomValue<filters>(filtersAtom);
  const ufFiltersAtomValue = useAtomValue<filters>(unFranchiseFiltersAtom);

  const backBtnText = useMemo(() => {
    if (source === ListingCategoryEnum.STORE) {
      return getString("backToResults");
    } else {
      return "Back";
    }
  }, [source]);

  const renderFilter = (type: ListingCategoryEnum, totalResult: number) => {
    return (
      <SearchFilter
        handleSearchEvent={handleSearchEvent}
        handleUfSearchEvent={handleUfSearchEvent}
        isloading={isLoading}
        entity={type}
      >
        <ResultHeading
          resultQuantity={totalResult}
          query={searchQuery}
          type={type}
          isSearchInsteadClicked={isSearchInsteadClicked}
          correctedQuery={sourceData?.messages?.spellCheck?.correctedQuery}
          handleSearchInsteadClick={() => handleSearchInsteadClick(type, true)}
        />
      </SearchFilter>
    );
  };

  const renderUI = useMemo(() => {
    switch (source) {
      case ListingCategoryEnum.STORE:
        return (
          <RemoteWrapper>
            <ProductStoreList
              pagination={prodStrPagination!}
              partial={false}
              keyword={searchQuery}
              correctedKeyword={correctedKeyword}
              loading={isLoading}
            >
              <ResultHeading
                resultQuantity={sourceData?.totalHits}
                isPartialHeading={false}
                query={searchQuery}
                type={ListingCategoryEnum.STORE}
                correctedQuery={
                  sourceData?.messages?.spellCheck?.correctedQuery
                }
                handleSearchInsteadClick={() =>
                  handleSearchInsteadClick(ListingCategoryEnum.STORE, true)
                }
                isSearchInsteadClicked={isSearchInsteadClicked}
              />
            </ProductStoreList>
          </RemoteWrapper>
        );

      case ListingCategoryEnum.RESOURCE:
        return (
          <RemoteWrapper>
            {ufFiltersAtomValue &&
              renderFilter(
                ListingCategoryEnum.RESOURCE,
                sourceData?.totalResults
              )}
            <ResourceList
              pagination={resPagination!}
              partial={false}
              keyword={searchQuery}
              correctedKeyword={correctedKeyword}
              loading={isLoading}
            >
              <ResultHeading
                resultQuantity={sourceData?.totalResults}
                isPartialHeading={true}
                query={searchQuery}
                type={ListingCategoryEnum.RESOURCE}
                correctedQuery={correctedKeyword}
                handleSearchInsteadClick={() =>
                  handleSearchInsteadClick(ListingCategoryEnum.RESOURCE, true)
                }
              />
            </ResourceList>
          </RemoteWrapper>
        );
      case ListingCategoryEnum.PRODUCT:
        return (
          <RemoteWrapper>
            {filtersAtomValue &&
              renderFilter(
                ListingCategoryEnum.PRODUCT,
                sourceData?.totalResults
              )}
            <ProductList
              pagination={productPagination!}
              partial={false}
              keyword={searchQuery}
              correctedKeyword={correctedKeyword}
              loading={isLoading}
            >
              <ResultHeading
                resultQuantity={sourceData?.totalHits}
                isPartialHeading={true}
                query={searchQuery}
                type={ListingCategoryEnum.PRODUCT}
                correctedQuery={correctedKeyword}
                handleSearchInsteadClick={() =>
                  handleSearchInsteadClick(ListingCategoryEnum.PRODUCT, true)
                }
              />
            </ProductList>
          </RemoteWrapper>
        );
    }
  }, [source, sourceData]);
  return (
    <div className={`entity-type ${viewState ? "full-view" : ""}`}>
      <button
        className="back-to-button"
        onClick={() => goBack && goBack(false, source)}
      >
        <i className="arrow left-arrow"></i>
        {backBtnText}
      </button>
      {renderUI}
    </div>
  );
};
export default FullPageView;
