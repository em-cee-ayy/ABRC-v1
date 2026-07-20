import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

/* minimal reset — body margin off, brand base surface on */
document.body.style.margin = "0";
document.body.style.background = "#F5EFE0";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
