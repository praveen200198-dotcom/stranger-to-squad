
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Stranger To Squad | Meet. Explore. Belong.",
    template: "%s | Stranger To Squad",
  },
  description:
    "Come as strangers, leave as a squad. Explore amazing destinations, meet new people and create unforgettable travel memories with Stranger To Squad.",
  applicationName: "Stranger To Squad",
  keywords: [
    "Stranger To Squad",
    "Group Trips",
    "Solo Travel",
    "Group Travel India",
    "Trekking",
    "Camping",
    "Sightseeing",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
