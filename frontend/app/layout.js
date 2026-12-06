import "./globals.css";

export const metadata = {
  title: "Sahulat services platform",
  description: "services provision.",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}