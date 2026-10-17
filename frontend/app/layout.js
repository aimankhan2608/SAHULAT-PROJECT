import "./globals.css";

export const metadata = {
  title: "BookNest | Library Management",
  description: "Manage books, members, and library transactions with BookNest.",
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