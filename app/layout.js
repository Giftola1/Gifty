
import "./globals.css";

export const metadata = {
  title: "Gift | Frontend Developer",
  description:
    "Portfolio of Gift, a frontend developer building thoughtful digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
