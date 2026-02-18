import axiosInstance from "../axios";
import { searchAppConfig } from "../../utils/types/types";

const moduleOrderPath = `/page-template/v3/search-landing-page/module-ranker`;

export const fetchModuleOrder = async (
  keyword: string,
  baseUrl: string,
  appConfigValue: searchAppConfig
): Promise<any> => {
  const apiEndpoint = baseUrl.replace("{{path}}", moduleOrderPath);
  try {
    const res = await axiosInstance("").get(apiEndpoint, {
      params: {
        query: keyword,
        siteType: appConfigValue.siteType,
        languageCode: appConfigValue.languageCode,
        countryCode: appConfigValue.countryCode,
        weblevel: 2,
      },
    });
    return res;
  } catch (err) {
    console.log("module error", err);
    throw err;
  }
};
