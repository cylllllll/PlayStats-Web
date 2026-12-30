import type { MetadataRoute } from "next";
import { site } from "@/config";
import { guides, languages } from "@/lib/guides";
import { homePaths } from "@/lib/languages";
import { screenshots } from "@/lib/screenshots";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		...languages.flatMap((lang) =>
			guides.map(({ slug }) => ({
				url: `${site.url + homePaths[lang] + slug}/`,
			})),
		),
		...languages.map((language) => ({
			url: site.url + homePaths[language],
			changeFrequency: "monthly" as const,
			priority: 1,
			images: screenshots(language).map((file) => site.url + file),
		})),
		{
			url: `${site.url}${site.privacyPolicyUrl}`,
			lastModified: "2026-09-12",
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];
}
