import "./FilterSkeleton.scss";

const FilterSkeleton = ({ blockCount = 20 }) => {
  return (
    <>
      <div className="skeleton-container" aria-live="polite">
        {Array.from({ length: blockCount }).map((_, index) => (
          <div
            className={`skeleton-block ${index % 2 === 1 ? "large" : "small"}`}
            key={index}
            aria-hidden="true"
          ></div>
        ))}
      </div>
      <div className="additional-skeleton-block" aria-hidden="true"></div>
    </>
  );
};

export default FilterSkeleton;
