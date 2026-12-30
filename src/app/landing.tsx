import type { Metadata } from "next";
import { site } from "@/config";
import { guides } from "@/lib/guides";
import { homePaths, type Language, languageTags } from "@/lib/languages";
import { screenshots } from "@/lib/screenshots";
import Home from "./home";

export function homeMetadata(language: Language): Metadata {
	return {
		title: site.titles[language],
		description: site.descriptions[language],
		alternates: {
			canonical: homePaths[language],
			languages: {
				en: "/",
				"zh-CN": homePaths.cn,
				"zh-TW": homePaths.tw,
				"x-default": "/",
			},
		},
		openGraph: {
			type: "website",
			locale:
				language === "en" ? "en_US" : languageTags[language].replace("-", "_"),
			alternateLocale: Object.values(languageTags)
				.filter((tag) => tag !== languageTags[language])
				.map((tag) => (tag === "en" ? "en_US" : tag.replace("-", "_"))),
			url: homePaths[language],
			siteName: site.name,
			title: site.titles[language],
			description: site.descriptions[language],
			images: [
				{
					url: site.shareImageUrl,
					secureUrl: `${site.url}${site.shareImageUrl}`,
					type: "image/jpeg",
					width: 1200,
					height: 630,
					alt: site.titles[language],
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: site.titles[language],
			description: site.descriptions[language],
			images: [
				{
					url: site.shareImageUrl,
					alt: site.titles[language],
				},
			],
		},
	};
}

export function Landing({ language }: { language: Language }) {
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				url: site.url + homePaths[language],
				name: site.titles[language],
				inLanguage: languageTags[language],
				isPartOf: { "@id": `${site.url}/#website` },
				mainEntity: { "@id": `${site.url}/#app` },
			},
			{
				"@type": "WebSite",
				"@id": `${site.url}/#website`,
				url: `${site.url}/`,
				name: site.name,
				description: site.descriptions[language],
				inLanguage: ["zh-CN", "zh-TW", "en"],
			},
			{
				"@type": ["MobileApplication", "SoftwareApplication"],
				featureList: guides.map((g) => g.copy[language][0]),
				"@id": `${site.url}/#app`,
				name: site.name,
				url: `${site.url}/`,
				description: site.descriptions[language],
				operatingSystem: "iOS, iPadOS",
				applicationCategory: "UtilitiesApplication",
				image: `${site.url}/assets/brand/logo.svg`,
				screenshot: screenshots(language).map((file) => site.url + file),
				downloadUrl: site.appStoreUrl,
				installUrl: site.appStoreUrl,
				sameAs: [site.appStoreUrl],
				inLanguage: ["zh-CN", "zh-TW", "en"],
			},
		],
	};
	return (
		<>
			<script
				id="structured-data"
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
				}}
			/>
			<Home />
		</>
	);
}
