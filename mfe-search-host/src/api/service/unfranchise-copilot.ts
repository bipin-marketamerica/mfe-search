import { searchAppConfig } from "../../utils/types/types";
import { GET_UNFRANCHISE_URL } from "../../utils/urlResolvers";
import axiosInstance from "../axios";

export const fetchCopilot = async (
  appConfigValue: searchAppConfig,
  query: string
): Promise<any> => {
  const apiEndpoint = GET_UNFRANCHISE_URL({
    task: "get",
    searchterm: query,
    language: appConfigValue.languageCode,
    country: appConfigValue.countryCode,
    type: "app",
    page_name: "search",
  });
  try {
    const res = await axiosInstance("", 20000).get(apiEndpoint);
    return res.data;
  } catch (err) {
    console.log("error", err);
    throw err;
  }
};

export const postCopilotFeedback = async (
  comments: string,
  review: string,
  id: string
) => {
  const apiEndpoint = GET_UNFRANCHISE_URL({
    task: "feedback",
    id,
    review,
    comments,
  });
  try {
    const res = await axiosInstance("", 20000).post(apiEndpoint);
    console.log("feedback", res);
    return res;
  } catch (err) {
    console.log("feedback submit error", err);
    throw err;
  }
};
