export const setAddressBarUrlWithPush = (url: string, params?: string) => {
  history.pushState({}, "", getUrl(url, params));
};

export const setAddressBarUrlWithReplace = (url: string, params?: string) => {
  history.replaceState({}, "", getUrl(url, params));
};

const getUrl = (url: string, params?: string) => {
  let tUrl = url;
  if (params && url) {
    const [splitUrl, apiUrlParams] = url.split("?");
    const cleanedParams = fixBrokenEntities(params || "");
    const cleanedApiUrlParams = fixBrokenEntities(apiUrlParams || "");
    const pUrl = new URLSearchParams(cleanedParams);
    const apiUrlP = new URLSearchParams(cleanedApiUrlParams || "");
    apiUrlP.forEach((value, key) => {
      pUrl.set(key, value);
    });
    tUrl = splitUrl + "?" + revertToEntities(pUrl.toString());
  }
  return tUrl;
};

const fixBrokenEntities = (query: string) => {
  return query
    .replace(/&reg;/gi, "®")
    .replace(/&copy;/gi, "©")
    .replace(/&trade;/gi, "™");
};

const revertToEntities = (query: string) => {
  return query
    .replace(/%C2%AE/g, "&reg;")
    .replace(/%C2%A9/g, "&copy;")
    .replace(/%E2%84%A2/g, "&trade;");
};
