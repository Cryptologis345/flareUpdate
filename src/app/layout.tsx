import type { Metadata } from "next";
import "./globals.css";
import { MessageProvider } from "./context/context";
import TawkChat from "./TawkChat";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Your App",
  description: "App description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <MessageProvider>
          {children}
          <TawkChat />
        </MessageProvider>
      </body>
    </html>
  );
}
