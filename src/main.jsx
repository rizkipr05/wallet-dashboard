import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.jsx";

const clerkPk = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!clerkPk) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY in .env.local");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={clerkPk}>
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
