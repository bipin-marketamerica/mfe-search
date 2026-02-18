import axiosInstance from "../axios";

const getTopCategoriesPath = (siteCountry: string, langCode: string) =>
  `/merchandising/v1/landing/U/mfe-top-categories/?siteCountry=${siteCountry}&langCode=${langCode}`;

export const getMfeTopCategories = async (
  baseUrl: string,
  siteCountry: string,
  langCode: string
): Promise<any> => {
  const apiEndpoint = baseUrl.replace(
    "{{path}}",
    getTopCategoriesPath(siteCountry, langCode)
  );

  try {
    const res = await axiosInstance("", 20000).get(apiEndpoint);
    return res.data.response;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
