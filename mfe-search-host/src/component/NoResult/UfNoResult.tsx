import React, { useEffect } from "react";
import "./UfNoResult.scss";
import SearchCopilot from "../SearchCopilot/SearchCopilot";
import { useContentStrings } from "../../api/hooks/useContentStrings";
import { useUFTopCategories } from "../../api/hooks/useUFTopCategories";

const UfNoResultUI: React.FC<{ query: string }> = ({ query }) => {
  const handleClick = (url?: string) => {
    window.open(url, "_blank");
  };
  const { getString } = useContentStrings();
  const { getTopCategories, categories: cat } = useUFTopCategories();

  useEffect(() => {
    getTopCategories();
  }, []);

  return (
    <>
      <SearchCopilot query={query} />
      <div className="uf-no-result">
        <>
          <h1>{getString("sorry")}.</h1>
          <p>{getString("pleaseTrySearchAgain")}</p>
        </>
        {cat && cat.length > 0 && (
          <>
            <h1 className="uf-no-result__title">
              {getString("topCategories")}
            </h1>
            <div className="uf-no-result__grid">
              {cat.map((category, index) => (
                <div
                  className="uf-no-result__link"
                  key={category.label}
                  onClick={() => handleClick(category.link.url)}
                >
                  <div className="uf-no-result__card">
                    <img
                      src={category.image_src}
                      alt={getString(category.alt_text)}
                      className="uf-no-result__image"
                    />
                    <h3 className="uf-no-result__card-title">
                      {getString(category.label)}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default UfNoResultUI;
