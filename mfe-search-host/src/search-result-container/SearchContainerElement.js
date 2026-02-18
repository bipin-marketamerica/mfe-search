import React from "react";
import { createRoot } from "react-dom/client";
import SearchResultWrapper from "./SearchResultWrapper";

class SearchContainerElement extends HTMLElement {
  constructor() {
    super();
    this.root = null;
    this.mountPool = null;
  }

  connectedCallback() {
    this.mountPoint = document.createElement("div");
    this.appendChild(this.mountPoint);

    const props = {
      pcId: this.getAttribute("pcid") || "",
      countryCode: this.getAttribute("countrycode") || "",
      languageCode: this.getAttribute("languagecode") || "",
      siteType: this.getAttribute("sitetype") || "",
      portalId: this.getAttribute("portalid") || "",
      siteId: this.getAttribute("siteid") || "",
      sessionId: this.getAttribute("sessionid") || "",
      homeCountry: this.getAttribute("homecountry") || "",
      isLHP: this.getAttribute("islhp") || "",
      isNAAC: this.getAttribute("isnaac") || "",
      isNonHPStaff: this.getAttribute("isnonhpstaff") || "",
      isPPCIBVIncentiveOption:
        this.getAttribute("isppcibvincentiveoption") || "",
      shippingCountry: this.getAttribute("shippingcountry") || "",
      email: this.getAttribute("email") || "",
      isDistributor: this.getAttribute("isdistributor") || "",
      isFreeShipping: this.getAttribute("isfreeshipping") || "",
    };

    this.root = createRoot(this.mountPoint);
    this.root.render(React.createElement(SearchResultWrapper, props));
  }

  disconnectedCallback() {
    if (this.root) {
      this.root.unmount();
    }
  }
}
export default SearchContainerElement;
