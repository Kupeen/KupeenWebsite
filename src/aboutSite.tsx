// The page about the site (/om-hjemmesiden): its own small entry, so it loads without the front page's lists and pictures.
import "@fontsource/bungee/400.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/600.css";
import "@fontsource/work-sans/800.css";
import "./styles/global.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AboutSitePage } from "./pages/AboutSitePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AboutSitePage />
  </StrictMode>,
);
