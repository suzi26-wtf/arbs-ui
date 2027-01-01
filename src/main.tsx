import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastProvider } from "./components/ui/toast";
import { ArbsShowcase } from "./ArbsShowcase";
import "./styles/arbs-ui.css";

const mountNode = document.getElementById("arbs-react-root");

if (mountNode) {
  createRoot(mountNode).render(
    <StrictMode>
      <ToastProvider>
        <ArbsShowcase />
      </ToastProvider>
    </StrictMode>
  );
}
