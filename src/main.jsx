import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
// All styles load once, in cascade order: base system first, then page
// layers. (Per-page CSS imports would break with route code splitting:
// landing directly on /about would miss styles only Home imported.)
import "./index.css";
import "./styles/public.css";
import "./styles/interactive.css";
import "./styles/dashboards.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
