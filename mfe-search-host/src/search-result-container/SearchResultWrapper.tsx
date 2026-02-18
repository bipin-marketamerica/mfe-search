import { useEffect, useState } from "react";
import axios from "axios";
import SearchResultContainer from "./SearchResultContainer";
import {
  payloadFilterAppliedAtom,
  appConfigAtom,
  productPaginationAtom,
  payloadSortFilterAppliedAtom,
  urlParamsAtom,
} from "mfeStore/store";
import { useSetAtom } from "jotai";
import {
  ModuleRanker,
  PaginationData,
  searchAppConfig,
} from "../utils/types/types";
import {
  GET_API_ENDPOINT_BASE_URL,
  GET_API_MODE,
  GET_APM_URL,
  REDIRECT_URL,
} from "../utils/urlResolvers";
import { useContentStrings } from "../api/hooks/useContentStrings";
import Skeleton from "../component/Skeleton";

import { init as initApm } from "@elastic/apm-rum";
import UfNoResultUI from "../component/NoResult/UfNoResult";
import ErrorPage from "../component/ErrorPage/ErrorPage";
import AlertBox from "../component/AlertBox/AlertBox";
import RemoteWrapper from "../mfe-load/RemoteWrapper";

const apiMode = GET_API_MODE();

const apm = initApm({
  serviceName: "mfe-search-container",
  serverUrl: GET_APM_URL(),
  environment: apiMode == "prod" ? "prod" : "stg",
});

const SearchResultWrapper = (appConfig: searchAppConfig) => {
  const [isPopState, setPopState] = useState(false);
  const [data, setData] = useState(null);
  const [queryText, setQueryText] = useState<string | undefined>("");
  const [loading, setLoading] = useState(true);
  const setPayloadFilterApplied = useSetAtom(payloadFilterAppliedAtom);
  const setPayloadSortFilterAppliedValue = useSetAtom(
    payloadSortFilterAppliedAtom
  );
  const { getString } = useContentStrings();
  const setAppConfig = useSetAtom(appConfigAtom);
  const setProdPaginationAtom = useSetAtom(productPaginationAtom);
  const setUrlParam = useSetAtom(urlParamsAtom);
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false);
  const [moduleOrder, setModuleOrder] = useState<ModuleRanker | null>(null);
  const setConfig = (pageType: string, query: string) => {
    setAppConfig({
      query,
      countryCode: appConfig.countryCode,
      languageCode: appConfig.languageCode,
      siteType: appConfig.siteType,
      pcId: appConfig.pcId,
      portalId: appConfig.portalId,
      sessionId: appConfig.sessionId,
      siteId: appConfig.siteId,
      pageType: pageType,
      isLHP: appConfig.isLHP,
      isNAAC: appConfig.isNAAC,
      isNonHPStaff: appConfig.isNonHPStaff,
      isPPCIBVIncentiveOption: appConfig.isPPCIBVIncentiveOption,
      homeCountry: appConfig.homeCountry,
      shippingCountry: appConfig.shippingCountry,
      email: appConfig.email,
      isDistributor: appConfig.isDistributor,
      isFreeShipping: appConfig.isFreeShipping,
    });
  };

  function getQueryText() {
    return appConfig.query;
  }

  const fetchData = async () => {
    const searchquery = appConfig.query || "";
    appConfig && setConfig("search", searchquery);
    setQueryText(getQueryText());
    const requestBody = {
      url: `/s/${searchquery}`,
      siteType: appConfig.siteType,
      languageCode: appConfig.languageCode,
      countryCode: appConfig.countryCode,
      webLevel: 2,
    };
    const requestConvertPath = "/page-template/v1/url-to-request-with-modules";
    const apiEndpoint = GET_API_ENDPOINT_BASE_URL(GET_API_MODE()).replace(
      "{{path}}",
      requestConvertPath
    );
    try {
      const response = await axios.get(apiEndpoint, { params: requestBody });

      if (response.data.moduleOrder) {
        const rankerData =
          response.data.moduleOrder.length > 0
            ? response.data.moduleOrder
            : ["products", "stores"];
        setModuleOrder({ keyword: queryText!, moduleOrder: rankerData });
        setHasAttemptedFetch(true);
      }

      if (response.data.productSearchRequest) {
        const result = JSON.parse(response.data.productSearchRequest);
        if (result?.filters) {
          setPayloadFilterApplied(result.filters);
        }
        if (result?.sort) {
          setPayloadSortFilterAppliedValue(result.sort);
        }
        if (parseInt(result?.page) > 0) {
          setProdPaginationAtom((prev: PaginationData) => ({
            ...prev,
            currentPage: parseInt(result?.page),
          }));
        } else {
          setProdPaginationAtom((prev: PaginationData) => ({
            ...prev,
            currentPage: 1,
          }));
        }

        const query = response.data?.query ?? "";

        setData(query);
      }
    } catch (error) {
      // REDIRECT_URL(searchquery, appConfig.siteType);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const { getContent } = useContentStrings();

  useEffect(() => {
    fetchData();
    getContent(appConfig);
    const handlePopState = () => {
      setLoading(true);
      setPopState(true);
      fetchData();
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("hashchange", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("hashchange", handlePopState);
    };
  }, []);

  if (loading) return <Skeleton />;
  if (data == null)
    return (
      <div>
        {appConfig.siteType === "U" ? (
          <UfNoResultUI query={decodeURIComponent(queryText as string)} />
        ) : (
          <ErrorPage />
        )}
      </div>
    );
  if (hasAttemptedFetch && !moduleOrder) return <p>No order found!</p>;

  if (queryText && !moduleOrder) return <></>;

  return (
    <RemoteWrapper>
      <AlertBox />
      <SearchResultContainer
        search={decodeURIComponent(queryText as string)}
        isPopState={isPopState}
        setPopState={setPopState}
        moduleRanker={moduleOrder || { keyword: "", moduleOrder: ["products"] }}
      />
    </RemoteWrapper>
  );
};

export default SearchResultWrapper;
