import React from "react";
import ReactDOM from "react-dom/client";
import Form from "./latihan/Form.jsx";
import "./index.css";

import { ThemeContextProvider } from "./context/themeContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeContextProvider>
      <Form />
    </ThemeContextProvider>
  </React.StrictMode>,
);