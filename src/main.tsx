import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App, { preloadPage } from "./App";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered HTML is built without a query string, so pages opened with one
// (e.g. /contact?plan=free) render fresh to pick up their parameters.
const prerendered = container.dataset.prerendered;
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
if (prerendered && !window.location.search && (prerendered === currentPath || prerendered === "/404")) {
  const hydrate = () => hydrateRoot(container, app);
  // If the download fails, hydrate anyway and let the lazy route retry.
  preloadPage(currentPath).then(hydrate, hydrate);
} else {
  createRoot(container).render(app);
}
