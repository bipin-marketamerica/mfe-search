import React from "react";
import App from "./App";
import { createRoot } from "react-dom/client";

const el = document.getElementById("mfe-search-store-root");
if (el) {
  createRoot(el!).render(<App />);
}
