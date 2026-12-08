import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const redirectParam = new URLSearchParams(window.location.search).get("p");
if (redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//")) {
  window.history.replaceState(null, "", redirectParam);
} else if (window.location.pathname === "/" && window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", window.location.hash.slice(1));
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
