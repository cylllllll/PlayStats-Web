import type { MetadataRoute } from "next";
import { site } from "@/config";
import { homePaths, type Language } from "@/lib/languages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		...(Object.keys(homePaths) as Language[]).map((language) => ({
			url: site.url + homePaths[language],
			changeFrequency: "monthly" as const,
			priority: 1,
			images: [
				"01-insights.jpg",
				"02-trophies.jpg",
				"03-live-activity.jpg",
				"04-share.jpg",
			].map(
				(file) =>
					`${site.url}/assets/screenshots/${language === "cn" ? "" : "en/"}${file}`,
			),
		})),
		{
			url: `${site.url}${site.privacyPolicyUrl}`,
			lastModified: "2026-09-12",
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];
}
