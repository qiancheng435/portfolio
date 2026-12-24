import type { Metadata } from "next";
import { Provider } from "@/components/language";
import { Navbar, Footer } from "@/components/shell";
import { profile } from "@/data/profile";
import { base } from "@/data/site";
import "./globals.css";

const title = profile.name.en + " · " + profile.specialty.en;
const description = profile.intro.en;
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: title, template: "%s | " + profile.name.en },
  description,
  alternates: { canonical: base + "/" },
  openGraph: { title, description, type: "website", url: base + "/" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
          }}
        />
      </head>
      <body id="home">
        <Provider>
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
