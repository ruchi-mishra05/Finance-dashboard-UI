import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { FinanceProvider } from "./Components/FinanceContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <FinanceProvider>
    <App />
  </FinanceProvider>
);
