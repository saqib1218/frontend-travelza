import { pageMetadata } from "../../lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Track Your Application",
    description:
      "Enter your Travelza tracking ID to check the current status of your visa application.",
    path: "/track-application",
  }),
  robots: { index: false, follow: true },
};

export default function TrackApplicationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
