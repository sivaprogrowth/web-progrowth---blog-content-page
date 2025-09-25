import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BlogContentPage } from "./screens/BlogContentPage/BlogContentPage";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <BlogContentPage />
  </StrictMode>,
);
