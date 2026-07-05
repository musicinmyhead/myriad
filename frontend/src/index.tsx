import { BrowserRouter, Routes, Route } from "react-router";
import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { PlayerSettingsProvider } from "./providers/player-settings";
import { NotFound } from "src/pages/not-found";
import "src/index.css";

const HomePage = lazy(() => import("src/pages/home-page").then((module) => ({ default: module.HomePage })));
const PlayerConfig = { // TODO: create a loader for this
  accessibility: {
    preferred_language: "en",
    dyslexia_support: false,
    contrast_support: false,
  }
};

function AppRoutes() {
  const loadingFallback = <p>Loading...</p>;
  return (
    <Routes>
      <Route path="/" element={<Suspense fallback={loadingFallback}><HomePage /></Suspense>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename="/">
    <PlayerSettingsProvider config={PlayerConfig}>
      <AppRoutes />
    </PlayerSettingsProvider>
  </BrowserRouter>
);