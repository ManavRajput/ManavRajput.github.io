import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import Index from "@/pages/Index";

export function render() {
  return renderToString(
    <StrictMode>
      <Index />
    </StrictMode>,
  );
}
