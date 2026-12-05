import type { CountrySite } from "./types";

export function getSiteOrigin(site: Pick<CountrySite, "url">): string {
  try {
    const parsed = new URL(site.url);
    const path = parsed.pathname.replace(/\/+$/, "");
    return path && path !== "/"
      ? `${parsed.hostname}${path}`
      : parsed.hostname;
  } catch {
    return site.url;
  }
}

export function getAdminUrl(
  site: Pick<CountrySite, "url" | "adminPath">,
  subPath = "",
): string {
  const base = `${site.url.replace(/\/+$/, "")}${site.adminPath.replace(/\/+$/, "")}`;
  if (!subPath) return `${base}/`;
  return `${base}/${subPath.replace(/^\//, "")}`;
}

export function siteTitle(site: Pick<CountrySite, "flag" | "country">): string {
  return `${site.flag} ركن التطور — ${site.country}`;
}
