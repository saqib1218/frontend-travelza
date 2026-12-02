import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://travelza.co"
).replace(/\/+$/, "");

export const SITE_NAME = "Travelza";

export const DEFAULT_TITLE = "Travelza | Visa & Travel Consultancy";

export const DEFAULT_DESCRIPTION =
  "Expert visa assistance for UK, Saudi Arabia and Turkey. Get personal guidance with your travel documents and application process.";

export const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Travelza | Visa & Travel Consultancy for UK, Saudi Arabia and Turkey",
};

export function pageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const url = `${SITE_URL}${path}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
