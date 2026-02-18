import App from "./App";
import { createRoot } from "react-dom/client";

const el = document.getElementById("mfe-search-root");
if (el) {
  createRoot(el!).render(<App initialSearchTerms={"dd"} />);
}
