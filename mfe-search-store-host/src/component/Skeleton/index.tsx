import { useAtomValue } from "jotai";
import React from "react";
import { PaginationData } from "../../utils/types/types";
import { productPaginationAtom, storePaginationAtom } from "mfeStore/store";
import FilterSkeleton from "./FilterSkeleton/FilterSkeleton";
import ProductListSkeleton from "./ProductListSkeleton/ProductListSkeleton";
import ProductStoreSkeleton from "./ProductStoreSkeleton/ProductStoreSkeleton";
import { SKELETON_PADDING } from "../../utils/helpers";

const Skeleton = () => {
  const prodPaginationAtom = useAtomValue<PaginationData>(
    productPaginationAtom
  );
  const storePaginationAtomValue =
    useAtomValue<PaginationData>(storePaginationAtom);
  return (
    <div style={SKELETON_PADDING}>
      <FilterSkeleton />
      <div style={{ paddingTop: "30px" }}>
        <ProductListSkeleton NumberOfTimesTobeRendered={5} />
      </div>

      <ProductStoreSkeleton NumberOfTimesTobeRendered={5} singleRow />
    </div>
  );
};

export default Skeleton;
