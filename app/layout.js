import "./globals.css";
export const metadata = {
  title: "Tim Lang Productions",
  description: "Musikvideos, Image- & Werbevideos",
  openGraph: {
    title: "Tim Lang Productions",
    description: "Musikvideos, Image- & Werbevideos",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};
export default function RootLayout({ children }) {
  return (<html lang="de"><body>{children}</body></html>);
}
