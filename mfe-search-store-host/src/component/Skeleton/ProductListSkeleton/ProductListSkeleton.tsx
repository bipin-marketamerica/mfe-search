import React from "react";
import "./ProductListSkeleton.scss";

interface ProductListSkeletonProps {
  NumberOfTimesTobeRendered: number;
  singleRow?: boolean;
}
const ProductListSkeleton: React.FC<ProductListSkeletonProps> = ({
  NumberOfTimesTobeRendered,
  singleRow = false,
}) => {
  const ProductListSkeletonTimesToBeLoaded = Array.from(
    { length: singleRow ? 10 : NumberOfTimesTobeRendered },
    (_, index) => index + 1
  );

  return (
    <div
      className={`product-list-skeleton-list-container ${
        singleRow ? "mfe-single-row-skeleton" : ""
      }`}
    >
      {ProductListSkeletonTimesToBeLoaded?.map((item, index) => {
        return (
          <div key={index} className="product-list-skeleton-item">
            <div className="product-list-skeleton">
              <div className="product-list-skeleton-image"></div>
              <div className="product-list-skeleton-line"></div>
              <div className="product-list-skeleton-line small"></div>
              <div className="product-list-skeleton-two"></div>
              <div className="product-list-skeleton-three"></div>
              <div className="product-list-skeleton-line small"></div>
            </div>
            <hr className="product-list-skeleton-divider" />
          </div>
        );
      })}
    </div>
  );
};

export default ProductListSkeleton;
