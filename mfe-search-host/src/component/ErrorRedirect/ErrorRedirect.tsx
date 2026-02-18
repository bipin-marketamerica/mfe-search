import { useAtomValue } from "jotai";
import React, { useEffect } from "react";
import { searchAppConfig } from "../../utils/types/types";
import { appConfigAtom } from "mfeStore/store";
import { REDIRECT_URL } from "../../utils/urlResolvers";
import { useContentStrings } from "../../api/hooks/useContentStrings";

interface ErrorRedirectProps {}
const ErrorRedirect: React.FC<ErrorRedirectProps> = () => {
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const { getString } = useContentStrings();
  useEffect(() => {
    // REDIRECT_URL(appConfigValue.query || "", appConfigValue.siteType);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        height: "100%",
        width: "100%",
        top: "0",
        left: "0",
        zIndex: "44",
        background: "white",
      }}
    >
      {getString("redirecting")}....
    </div>
  );
};
export default ErrorRedirect;
