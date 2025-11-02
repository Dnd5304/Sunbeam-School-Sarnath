// Layout.jsx
import React from "react";
import { Analytics } from "@vercel/analytics/react"; // React version
import "./globals.css";

const Layout = ({ children }) => {
  return (
    <div className="font-sans antialiased min-h-screen">
      {children}
      <Analytics />
    </div>
  );
};

export default Layout;
