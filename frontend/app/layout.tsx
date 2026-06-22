import "./globals.css";
import Providers from "./providers";
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}