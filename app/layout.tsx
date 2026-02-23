import type { Metadata } from "next";
import 'bootstrap/dist/css/bootstrap.css';
import './globals.css'
import BootstrapClient from "../components/BootstrapClient";

export const metadata: Metadata = {
  title: "SoNAR-Frontend MVP",
  description: "Historical Network Analysis Data Retrieval",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="SoNAR_favicon.svg"></link>
      </head>
      <body>
        {children}
        <BootstrapClient/>
      </body>
    </html>
  );
}
