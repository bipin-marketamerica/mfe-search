import { Helmet } from "react-helmet";

interface HeadHelmetProps {
  type: string;
  searchQuery: string;
  totalResults: number;
  totalStores: number;
  metaFirstProdName?: string;
  metaFirstStoreName?: string;
  metaSecondStoreName?: string;
  isProductsFirst: boolean;
  isStoresFirst: boolean;
}

const HeadHelmet: React.FC<HeadHelmetProps> = ({
  type,
  searchQuery,
  totalResults,
  totalStores,
  metaFirstProdName,
  metaFirstStoreName,
  metaSecondStoreName,
  isProductsFirst,
  isStoresFirst,
}) => {
  const pageTitleType =
    type == "SHP" ? "Shop.com" : "Unfranchise Business Account";
  const siteType = type === "SHP" ? "Shop.com" : "Unfranchise.com";

  const decodeHtmlEntity = (str?: string) => {
    if (!str) return "";
    const doc = new DOMParser().parseFromString(str, "text/html");
    return doc.documentElement.textContent || doc.documentElement.innerText;
  };

  const hasMetaContent =
    (isProductsFirst && metaFirstProdName) ||
    (isStoresFirst && metaFirstStoreName);

  const productMetaContent = `SHOP for ${totalResults} of the best ${searchQuery} products from ${siteType} including ${decodeHtmlEntity(
    metaFirstProdName
  )}`;

  const storeMetaContent = `SHOP for ${searchQuery} from ${totalStores} stores at ${siteType} including ${decodeHtmlEntity(
    metaFirstStoreName
  )}${
    metaSecondStoreName ? " and " + decodeHtmlEntity(metaSecondStoreName) : ""
  }`;

  const descriptionContent = isProductsFirst
    ? productMetaContent
    : isStoresFirst
    ? storeMetaContent
    : undefined;

  return (
    <Helmet>
      <title>
        {searchQuery} at {pageTitleType}
      </title>
      {hasMetaContent && (
        <meta
          name="description"
          content={descriptionContent}
          key="description"
        />
      )}
    </Helmet>
  );
};
export default HeadHelmet;
