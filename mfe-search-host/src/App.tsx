import React, { useEffect } from "react";
import SearchResultWrapper from "./search-result-container/SearchResultWrapper";
import { searchAppConfig } from "./utils/types/types";
import TestProduct from "./component/TestProduct/TestProduct";
import TestProductList from "./component/TestProductList/TestProductList";

interface AppProps {
  initialSearchTerms: string;
}

const App: React.FC<AppProps> = ({ initialSearchTerms }) => {
  const appConfig: searchAppConfig = {
    query: initialSearchTerms || "isotonix",
    portalId: "SHOPMARKET",
    pcId: "",
    sessionId: "3007022724",
    siteId: "222",
    countryCode: "USA",
    languageCode: "ENG",
    siteType: "SHP",
    pageType: "SHP",
    isLHP: "",
    isNonHPStaff: "",
    isNAAC: "",
    isPPCIBVIncentiveOption: "",
    homeCountry: "",
    shippingCountry: "",
    email: "",
    isDistributor: "false",
    isFreeShipping: "true",
  };

  // useEffect(() => {
  //   fetch("http://localhost:3200/api/products")
  //     .then((r) => r.json())
  //     .then((r) => {
  //       console.log("response::", r);
  //     });

  //   const ws = new WebSocket("ws://localhost:3200/api/products/ws");

  //   ws.onopen = () => {
  //     // 3. Tell the server we are ready for the initial AI data
  //     ws.send(JSON.stringify({ type: "CLIENT_READY" }));
  //   };

  //   ws.onmessage = (e) => {
  //     const msg = JSON.parse(e.data);

  //     if (msg.type === "AI_PATCH" || msg.type === "AI_BULK") {
  //       console.log("ws updates::", msg);
  //       //  applyBulkUpdates(msg.updates);
  //     }
  //   };
  //   //return () => ws.close();
  // }, []);

  return (
    <div style={{ position: "relative", zIndex: 1, background: "white" }}>
      <div>
        <p>This is an example product list</p>
        <TestProductList />
      </div>
      {/* <SearchResultWrapper {...appConfig} /> */}
    </div>
  );
};
export default App;
