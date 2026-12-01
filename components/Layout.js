// FONTS
import { Sora } from "next/font/google";
import Head from "next/head";
// COMPONENTS
import Nav from "../components/Nav";
import Header from "../components/Header";
import TopLeftImg from "../components/TopLeftImg";
import { profile } from "../data/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const Layout = ({ children }) => {
  const title = `${profile.name} — ${profile.role}`;
  const description =
    "Full stack developer with 2+ years building fintech and edtech products with Next.js, Node.js, NestJS and TypeScript — banking Mini Apps, Stripe & Plaid payments, and platforms with 200,000+ users.";
  return (
    <div
      className={`page bg-site text-white bg-cover bg-no-repeat bg-fixed relative ${sora.variable} font-sora`}
    >
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#131424" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={profile.photo} />
        {/* Favicons: .ico for old browsers, SVG for modern ones, PNG for iOS home screen */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <TopLeftImg />
      <Nav />
      <Header />
      {children}
    </div>
  );
};

export default Layout;
