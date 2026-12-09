import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Index from "@/pages/Index";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Index />
  </StrictMode>
);
// The production build ships pre-rendered HTML, so hydrate it. In dev, render fresh.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
