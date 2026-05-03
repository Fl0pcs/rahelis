import { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navigation />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);
