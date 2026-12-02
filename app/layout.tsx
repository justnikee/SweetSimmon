import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/global/header";
import Footer from "./components/global/footer";
import { myFont } from "./font";
import AnnouncementBar from "./components/global/announcementBar";
import ReduxProvider from "./redux/provider";
import StorefrontDialogs from "./components/global/storefront-dialogs";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: { default: "Aevi Storefront", template: "%s | Aevi Storefront" },
  description: "Shop Nordic skincare, discover collections, and manage your account.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${myFont.variable} antialiased`}>
        <ReduxProvider>
          <AnnouncementBar />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <StorefrontDialogs />
        </ReduxProvider>
        <Analytics />
      </body>
    </html>
  );
}
