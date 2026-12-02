import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Start Your Application",
  description:
    "Start your UK, Saudi Arabia or Turkey visa application with Travelza. Add your trip and traveller details and our team will guide you through the next steps.",
  path: "/apply",
});

export default function ApplyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
