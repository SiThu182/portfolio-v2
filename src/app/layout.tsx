import type { Metadata } from "next";
import "./globals.css";

const title = "Si Thu Aung | Senior Full-Stack Developer | AI Applications";
const description =
  "Si Thu Aung is a Senior Full-Stack Developer in Bangkok, Thailand, with 7+ years of experience. Explore applied AI, SaaS, web and mobile projects, and download his resume.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-v2-alpha-blue.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  keywords: [
    "Si Thu Aung",
    "Senior Full-Stack Developer",
    "Applied AI Engineering",
    "Bangkok Thailand",
    "OpenAI API",
    "SaaS",
    "Business Automation",
    "React",
    "Next.js",
    "Node.js",
    "Laravel",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "en_US",
    images: [{ url: "/profile.jpg", alt: "Portrait of Si Thu Aung" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    (() => {
      try {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const theme = savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : prefersDark ? "dark" : "light";
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(theme);
      } catch {
        document.documentElement.classList.add("light");
      }
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
