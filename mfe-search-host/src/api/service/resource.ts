import { filters, searchAppConfig } from "../../utils/types/types";
import axiosInstance from "../axios";

const resourcePath = "/resources-search/v1/search";

export const fetchResource = async (
  baseUrl: string,
  query: string,
  size: number,
  page: number,
  appConfigValue: searchAppConfig,
  filtersApplied?: filters,
  sort?: string,
  spellCheck?: boolean
): Promise<any> => {
  const apiEndpoint = baseUrl.replace("{{path}}", resourcePath);
  try {
    const res = await axiosInstance(apiEndpoint).post("", {
      from: 0,
      query,
      size,
      siteType: appConfigValue.siteType,
      languageCode: appConfigValue.languageCode,
      countryCode: appConfigValue.countryCode,
      page,
      weblevel: 0,
      aggregations: ["people", "mediaType", "spokenLanguage", "categories"],
      filters: filtersApplied ? filtersApplied : {},
      fields: [
        "title",
        "countries",
        "derivatives",
        "people",
        "related",
        "tags",
        "apps",
        "categories",
        "allCategories",
        "mediaType",
        "mediaId",
        "s3",
        "mediaTypeFormatted",
        "shortDescription",
        "coverId",
        "coverExtension",
        "dialect",
        "filesize",
      ],
      sort: sort ? sort : "best-match",
      skipCategoryClassifier: false,
      ...(spellCheck && { skipSpellCheck: true }),
    });
    return res.data;
  } catch (err) {
    console.log("error", err);
    throw err;
  }
};
