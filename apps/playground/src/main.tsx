import "@limia/fonts";
import "@limia/tokens/css";
import "@limia/react/styles.css";
import "./playground.css";
import { LimiaProvider } from "@limia/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <LimiaProvider locale="en">
        <App />
      </LimiaProvider>
    </StrictMode>,
  );
}
