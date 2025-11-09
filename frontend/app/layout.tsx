import type { Metadata } from "next";
import { Auth0Provider } from "@auth0/nextjs-auth0";
import StoreProvider from "@/components/StoreProvider";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Auth0 with Mongodb App",
  description: "Next.js app with Auth0 authentication express and mongodb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Auth0Provider>
            <Navbar />
            <main className="p-4">{children}</main>
          </Auth0Provider>
        </StoreProvider>
      </body>
    </html>
  );
}
