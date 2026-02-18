import { useAtomValue } from "jotai";
import { MFETopCategories, searchAppConfig } from "../../utils/types/types";
import { appConfigAtom } from "mfeStore/store";
import { useState } from "react";
import { getMfeTopCategories } from "../service/mfe-uf-top-categories";
import {
  GET_API_ENDPOINT_BASE_URL_ONLY,
  GET_API_MODE,
} from "../../utils/urlResolvers";

export const useUFTopCategories = () => {
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const [categories, setCategories] = useState<MFETopCategories[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean>(false);

  const getTopCategories = async () => {
    try {
      setLoading(true);
      const baseUrl = GET_API_ENDPOINT_BASE_URL_ONLY(GET_API_MODE());
      const cat = await getMfeTopCategories(
        baseUrl,
        appConfigValue.countryCode,
        appConfigValue.languageCode
      );
      if (cat?.modules[0]?.items) {
        setCategories(cat?.modules[0]?.items as MFETopCategories[]);
      }
    } catch (err) {
      console.log("Top Categories: ", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return {
    getTopCategories,
    categories,
    error,
    loading,
  };
};
