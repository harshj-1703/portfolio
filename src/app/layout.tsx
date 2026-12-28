import type { Metadata } from "next";
import "../styles/globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import PageChrome from "@/components/motion/PageChrome";

const description =
  "Harsh Jolapara - AWS Certified Solutions Architect – Associate, AWS Certified Developer – Associate & AWS Certified Cloud Practitioner. " +
  "Software Engineer with 3 years in Full Stack Development (MERN), AWS Cloud, CCaaS (Amazon Connect, " +
  "Amazon Lex & Agentic CX Designer) and AI Agent Development. Patent and copyright holder.";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshj-1703-portfolio.netlify.app"),
  title:
    "Harsh Jolapara | AWS Certified Solutions Architect & Software Engineer",
  description,
  authors: [{ name: "Harsh Jolapara" }],
  keywords: [
    "Harsh Jolapara",
    "AWS Certified Solutions Architect Associate",
    "AWS Certified Developer Associate",
    "AWS Certified Cloud Practitioner",
    "Software Engineer",
    "Full Stack Developer",
    "Amazon Connect",
    "Agentic CX Designer",
    "CCaaS",
    "AWS",
    "React",
    "Node.js",
  ],
  openGraph: {
    title:
      "Harsh Jolapara - AWS Certified Solutions Architect & Software Engineer",
    description,
    url: "https://harshj-1703-portfolio.netlify.app/",
    siteName: "Harsh Jolapara",
    images: [{ url: "/logo.png" }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" type="image/x-icon" />
      </head>
      <body>
        <ThemeProvider>
          {/* <Navbar /> */}
          <PageChrome>{children}</PageChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
