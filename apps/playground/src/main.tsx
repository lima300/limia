import "@limia-ds/fonts";
import "@limia-ds/tokens/css";
import "@limia-ds/react/styles.css";
import "./playground.css";
import { LimiaProvider } from "@limia-ds/react";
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
