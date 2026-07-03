import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <>
        <App />

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#17181D",
              color: "#fff",
              border: "1px solid rgba(255,255,255,.08)",
            },
          }}
        />
      </>
    </BrowserRouter>
  </StrictMode>
);