import React from "react";
import "./ErrorPage.scss";
import { useContentStrings } from "../../api/hooks/useContentStrings";
import { appConfigAtom } from "mfeStore/store";
import { searchAppConfig } from "../../utils/types/types";
import { useAtomValue } from "jotai";
import UfNoResultUI from "../NoResult/UfNoResult";
import { GET_API_MODE } from "../../utils/urlResolvers";

const CategoryLink: React.FC<{
  href: string;
  imgSrc: string;
  alt: string | undefined;
  label: string;
}> = ({ href, imgSrc, alt, label }) => {
  const { getString } = useContentStrings();
  return (
    <a href={href} className="category">
      <img src={imgSrc} alt={alt} />
      <span>
        {getString("shop")} {alt}
      </span>
    </a>
  );
};

interface ErrorPageProps {
  isFromNoResult?: boolean;
  query?: string;
}
const ErrorPage: React.FC<ErrorPageProps> = ({
  isFromNoResult = false,
  query = "",
}) => {
  const appConfig = useAtomValue<searchAppConfig>(appConfigAtom);
  const { getString } = useContentStrings();

  let baseUrl = "";
  const mode = GET_API_MODE();
  if (mode === "prod") {
    baseUrl = window.location.origin;
  } else {
    baseUrl = "https://www.mashop.com";
  }

  const categories = [
    {
      href: `${baseUrl}/search/Health+~+Nutrition--20?-6=`,
      imgSrc:
        "https://img.mashop.com/Image/resources/images/error-category-health.jpg?id=5307482",
      alt: getString("healthNutrition"),
      label: "Shop Health & Nutrition",
    },
    {
      href: `${baseUrl}/Beauty/Skin+Care-3?-6`,
      imgSrc:
        "https://img.mashop.com/Image/resources/images/error-category-skincare.jpg?id=5307479",
      alt: getString("skinCare"),
      label: "Shop Skincare",
    },
    {
      href: `${baseUrl}/Beauty/-20?-6`,
      imgSrc:
        "https://img.mashop.com/Image/resources/images/error-category-beauty.jpg?id=5307480",
      alt: getString("beauty"),
      label: "Shop Beauty",
    },
    {
      href: `${baseUrl}/Jewelry/-20?-6`,
      imgSrc:
        "https://img.mashop.com/Image/resources/images/error-category-jewelry.jpg?id=5307481",
      alt: getString("jewelry"),
      label: "Shop Jewelry",
    },
  ];

  return appConfig?.siteType === "U" ? (
    <>
      <UfNoResultUI query={query} />
    </>
  ) : (
    <div className="error-page">
      {!isFromNoResult && (
        <>
          <h1>{getString("sorry")}.</h1>
          <p>{getString("pleaseTrySearchAgain")}</p>
        </>
      )}
      <div className="categories">
        {isFromNoResult && (
          <div className="category-titles">
            <p className="category-titles--subtitles">
              {getString("qualityCollections")}
            </p>
            <p className="category-titles--subtitles">
              {getString("leadingCategories")}
            </p>
          </div>
        )}

        <ul className="category-links">
          {categories.map((cat, index) => (
            <li key={index}>
              <CategoryLink {...cat} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ErrorPage;
