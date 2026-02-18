import React from "react";
import "./PureSkeleton.scss";

interface PureSkeletonProps {}
const PureSkeleton: React.FC<PureSkeletonProps> = () => {
  return <div className="pure-skeleton"></div>;
};
export default PureSkeleton;
