import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/animations.css";
import "./components/Stage.css";
import "./components/MaskReveal.css";
import "./components/ProgressBar.css";
import "./components/AutoStartGate.css";
import "./components/AutoToggle.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
