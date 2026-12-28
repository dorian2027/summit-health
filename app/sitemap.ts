import type { MetadataRoute } from "next";
import { site } from "@/components/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/` }, { url: `${site.url}/programs` }, ...(site.privacyApproved ? [{ url: `${site.url}/privacy` }] : [])];
}
