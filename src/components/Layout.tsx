import React from "react";
import Header from "@/components/Header";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header /> {/* Always shows on top */}
      <main>{children}</main>
    </>
  );
};

export default Layout;
