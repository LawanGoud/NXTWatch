import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { NxtWatchProvider } from "./context/NxtWatchContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NxtWatchProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </NxtWatchProvider>
  </React.StrictMode>
);
