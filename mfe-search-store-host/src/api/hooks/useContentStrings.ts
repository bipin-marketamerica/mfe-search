import { fetchContentStrings } from "../service/content-strings";
import { useAtom, useAtomValue } from "jotai";
import { contentStringsAtom, appConfigAtom } from "mfeStore/store";
import {
  GET_API_ENDPOINT_BASE_URL,
  GET_API_MODE,
} from "../../utils/urlResolvers";
import { useMemo } from "react";

export const useContentStrings = () => {
  const [contentStrings, setContentStrings] = useAtom<object | null>(
    contentStringsAtom
  );
  const config: any = useAtomValue(appConfigAtom);
  const apiMode = useMemo(() => GET_API_MODE(), []);
  const apiBaseUrl = useMemo(() => {
    return GET_API_ENDPOINT_BASE_URL(apiMode, { isTranslationService: true });
  }, []);

  const getString = (
    key: string,
    replacements: Array<string> = []
  ): string | undefined => {
    if (
      replacements.length > 0 &&
      contentStrings &&
      contentStrings[key as keyof typeof contentStrings]
    ) {
      // @ts-ignore
      let messageToReplace: any = contentStrings[key];
      for (let i = 0; i < replacements.length; i++) {
        const placeholder = "\\{" + i + "\\}";
        const placeholderRegex = new RegExp(placeholder, "g");
        messageToReplace = messageToReplace.replace(
          placeholderRegex,
          replacements[i]
        );
      }
      return messageToReplace || key;
    }
    // @ts-ignore
    return contentStrings[key] || key;
  };

  const getContent = async (appConfig: any = config): Promise<any> => {
    const { languageCode, countryCode } = appConfig;
    await fetchContentStrings(
      { language: languageCode, country: countryCode },
      apiBaseUrl
    ).then((res) => {
      setContentStrings(res);
    });
  };

  return {
    contentStrings,
    getContent,
    getString,
  };
};
