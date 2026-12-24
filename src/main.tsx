import { StrictMode } from "react"; // Extra checks while you build
import { createRoot } from "react-dom/client"; // Puts React on the page
import { BrowserRouter } from "react-router-dom"; // Watches the URL
import App from "./App.tsx"; // Our whole app
import "./index.css"; // Tailwind, shadcn and fonts

createRoot(document.getElementById("root")!).render( // Finds <div id="root"> in index.html
  <StrictMode>
    <BrowserRouter> {/* Wraps the app, so every Link works */}
      <App />
    </BrowserRouter>
  </StrictMode>
);