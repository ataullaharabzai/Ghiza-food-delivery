import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import CheckCardContext from "./contexts/CheckCardContext.jsx";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import AuthContext from "./contexts/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContext>
      <BrowserRouter>
        <CheckCardContext>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </CheckCardContext>
      </BrowserRouter>
    </AuthContext>
  </StrictMode>,
);
