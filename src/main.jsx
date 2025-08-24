import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import SidebarContext from "./Context/SidebarContext.jsx";
import ContextApi from "./Context/ContextApi.jsx";
const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <ContextApi>
      <SidebarContext>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SidebarContext>
    </ContextApi>
  </StrictMode>
);
