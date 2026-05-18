import "./globals.css";

export const metadata = {
  title: "Rabia Blade Studio",
  description: "Premium Salon Booking Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}