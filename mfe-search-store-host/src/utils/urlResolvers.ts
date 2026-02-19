import { APIKeyOptionsInitialValue } from "./helpers";
import { APIMODE, CopilotRequestConfig, APIKeyOptions } from "./types/types";

export const REDIRECT_URL = (keyword: string, siteType: string) => {
  const baseUrl = GET_ORIGIN_URL(siteType);
  const path =
    siteType === "SHP"
      ? `/search/${keyword}`
      : `/index.cfm?action=shopping.unfSearch&keyword=${keyword}`;
  window.location.replace(baseUrl + path);
};

export const GET_ORIGIN_URL = (siteType: string) => {
  const mode = GET_API_MODE();
  return mode === "localhost"
    ? siteType === "SHP"
      ? "http://dev.shop.com"
      : "https://dev.unfranchise.com"
    : window.location.origin;
};

export const GET_UNFRANCHISE_BASE_URL = () => {
  const mode = GET_API_MODE();
  return mode == "localhost"
    ? "https://dev.unfranchise.com"
    : window.location.href.match(
        /^(https:\/\/)?(www\.)?([a-zA-Z0-9-]+(\.[a-zA-Z]+)+)/
      )?.[0] || "https://unfranchise.com";
};

export const GET_API_MODE = () =>
  (window.location.href
    .match(
      /(?<=https?:\/\/(?:www\.)?)(dev[a-z]{2,3}?|dev(-[a-z]{2,4})?|staging[a-z]{2,3}?|staging(-[a-z]{2,4})?|localhost)(?=\.|\:|\/)/
    )?.[0]
    .replace(/dev[a-z]{2,3}/, "dev")
    .replace(/staging[a-z]{2,3}/, "staging")
    .split("-")[0] || "prod") as APIMODE;

export const GET_API_ENDPOINT_BASE_URL = (
  mode: APIMODE,
  options: APIKeyOptions = APIKeyOptionsInitialValue
) => {
  const { isModuleRanker, isTranslationService, isResourceService } = options;
  if (isTranslationService) {
    switch (mode) {
      case "localhost":
      case "dev":
        return `https://devapi2.mashop.com{{path}}?api_key=cf39b2e3855c4c95a23a007e254b6e08`;
      case "staging":
        return `https://stagingapi2.mashop.com{{path}}?api_key=c6002c7143b548078242c682a79e8a55`;
      case "prod":
      default:
        return `https://api2.mashop.com{{path}}?api_key=f5a6d749fb6848648f5dc3454de8ac38`;
    }
  }
  switch (mode) {
    case "localhost":
    case "dev":
      return `https://devapi2.mashop.com{{path}}?api_key=${
        isModuleRanker
          ? "010308abff314fcbad7452230f0a918d"
          : "6f598d0a7639480eae2d266a1e87c15c"
      }`;
    case "staging":
      return `https://stagingapi2.mashop.com{{path}}?api_key=${
        isModuleRanker
          ? "78cfbfddd65949e886faef65db6bba26"
          : "759ef1fc9e4c4e8bbf900db5f4b7caba"
      }`;
    case "prod":
    default:
      return `https://api2.mashop.com{{path}}?api_key=${
        isModuleRanker
          ? "a1f1ee59f2074026bcca990180af26d7"
          : isResourceService
          ? "05d907784fb94ed298f4253020af9597"
          : "93ccfc2eb6624b028341f00fed1db9a1"
      }`;
  }
};

export const GET_API_ENDPOINT_BASE_URL_ONLY = (mode: APIMODE) => {
  switch (mode) {
    case "localhost":
    case "dev":
      return "https://devapi2.mashop.com{{path}}";
    case "staging":
      return "https://stagingapi2.mashop.com{{path}}";
    case "prod":
    default:
      return "https://api2.mashop.com{{path}}";
  }
};

export const GET_APM_URL = () => {
  switch (GET_API_MODE()) {
    case "localhost":
    case "dev":
    case "staging":
      return "https://04fc5a1627284696b6261f80056b2188.apm.us-east-2.aws.elastic-cloud.com:443";
    case "prod":
    default:
      return "https://prd-apm-east-1.apm.us-east-1.aws.found.io";
  }
};

export const GET_UNFRANCHISE_URL = (config: CopilotRequestConfig) => {
  const urlParams = new URLSearchParams({
    api_key: GET_UNFRANCHISE_COPILOT_API_KEY(),
    ...config,
  });
  const urlPath = `/lib/common/copilot/search_api.cfm?${urlParams}`;
  return GET_UNFRANCHISE_BASE_URL() + urlPath;
};

export const GET_UNFRANCHISE_COPILOT_API_KEY = () => {
  const mode = GET_API_MODE();
  switch (mode) {
    case "localhost":
    case "dev":
      return "21719ef33d5742fbb369cd85cd554292";
    case "staging":
      return "1dd05733d4d6463dad1d920901ea65af";
    case "prod":
    default:
      return "fae6dad038344c8fbbe155269345770b";
  }
};
