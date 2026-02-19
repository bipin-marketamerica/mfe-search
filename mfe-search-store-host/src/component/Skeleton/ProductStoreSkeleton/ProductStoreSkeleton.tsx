import React from "react";
import "./ProductStoreSkeleton.scss";

interface ProductStoreSkeletonProps {
  NumberOfTimesTobeRendered: number;
  singleRow?: boolean;
}
const ProductStoreSkeleton: React.FC<ProductStoreSkeletonProps> = ({
  NumberOfTimesTobeRendered,
  singleRow = false,
}) => {
  const ProductStoreListSkeletonTimesToBeLoaded = Array.from(
    { length: singleRow ? 10 : NumberOfTimesTobeRendered },
    (_, index) => index + 1
  );
  return (
    <>
      <div className="skeleton-product-store-count"></div>
      <div
        className={`skeleton-list-container ${
          singleRow ? "mfe-single-row-skeleton-store" : ""
        }`}
      >
        {ProductStoreListSkeletonTimesToBeLoaded?.map((_, index) => {
          return (
            <div key={index} className="product-store-skeleton">
              <div className="skeleton-store"></div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ProductStoreSkeleton;
