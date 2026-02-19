import axiosInstance from "../axios";

const productStorePath = "/store-search/v1/search";

export const fetchProductStores = async (
  baseUrl: string,
  page: number,
  size: number
): Promise<any> => {
  const apiEndpoint = baseUrl.replace("{{path}}", productStorePath);
  try {
    const res = await axiosInstance(apiEndpoint).post("", {
      from: 0,
      query: "*",
      size: 40,
      siteType: "SHP",
      languageCode: "ENG",
      countryCode: "USA",
      page: 1,
      aggregations: [
        "volumeType",
        "alphaSort",
        "categoryList",
        "storeTypeList",
        "region",
        "city",
        "catalogId",
        "storeAttributes",
        "state",
      ],
      weblevel: 0,
      distributorInfo: {
        isLHP: "",
        isNonHPStaff: "",
        isNAAC: "",
        isPPCIBVIncentiveOption: "",
        isDistributor: "false",
        homeCountry: "",
      },
      shippingCountry: "",
      fields: [
        "ibvOnly",
        "catalogLogo",
        "ibvStandard",
        "channelbitsDelim",
        "wwwLink",
        "name",
        "derived",
        "labels",
        "rewards",
      ],
      sort: "BEST_MATCH",
      productType: ["ONE", "CPA", "MA", "WI"],
      eCommerceEnabled: "1",
      filters: {
        storeTypeList: "Partner Store",
      },
    });
    return res.data;
  } catch (err) {
    console.log("product store error", err);
    throw err;
  }
};
