import "./globals.css";
import { DM_Sans, Space_Mono } from "next/font/google";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  title: "Payal Narode | MERN Stack Developer",
  description: "Modern portfolio for Payal Narode, a MERN Stack Developer focused on responsive, scalable web applications.",
  keywords: ["Payal Narode", "MERN stack developer", "React developer", "Node.js developer", "MongoDB", "Express", "full stack portfolio"],
  openGraph: {
    title: "Payal Narode | MERN Stack Developer",
    description: "A premium portfolio showcasing full-stack projects and skills in the MERN ecosystem.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
