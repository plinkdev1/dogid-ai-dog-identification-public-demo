import { DemoAuthProvider } from "@/mock/auth";
import { DemoClient } from "@/mock/dataClient";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { I18nProvider } from "./i18n";
import { applyBranding } from "./lib/branding";
import { installAnalytics, installErrorTelemetry, installServiceWorker } from "./lib/observability";
import "./index.css";

applyBranding();
installAnalytics();
installServiceWorker();

// Demo build: the client is a mock (see vite.config alias), so the URL is
// irrelevant — it reads bundled sample data, not a server.
const client = new DemoClient("demo");
installErrorTelemetry(client);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoAuthProvider client={client}>
      <I18nProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </I18nProvider>
    </DemoAuthProvider>
  </StrictMode>,
);
