import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
}

export function SEO({
  title,
  description,
  image = "https://www.zavis.ai/assets/hero-platform-graphic.webp",
}: SEOProps) {
  const { pathname } = useLocation();
  const fullTitle = `${title} | Zavis`;
  const canonicalUrl = `https://www.zavis.ai${pathname}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Zavis" />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
