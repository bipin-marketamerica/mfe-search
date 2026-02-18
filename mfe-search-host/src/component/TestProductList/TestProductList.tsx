import React from "react";
import TestProduct from "../TestProduct/TestProduct";
import "./TestProductList.scss";
interface TestProductListProps {}
const TestProductList: React.FC<TestProductListProps> = () => {
  return (
    <div>
      <TestProduct variantId="47021342228532" />
    </div>
  );
};
export default TestProductList;
