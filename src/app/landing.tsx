import type { Metadata } from "next";
import { site } from "@/config";
import { guides } from "@/lib/guides";
import { homePaths, type Language, languageTags } from "@/lib/languages";
import { allShots, dimensions } from "@/lib/screenshots";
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
				operatingSystem: ["iOS", "iPadOS", "watchOS"],
				author: { "@type": "Person", name: "崇远 叶" },
				availableOnDevice: ["iPhone", "iPad", "Apple Watch"],
				applicationCategory: "UtilitiesApplication",
				image: `${site.url}/assets/brand/logo.svg`,
				screenshot: allShots(language).map(({ file, text, device }) => ({
					"@type": "ImageObject",
					contentUrl: site.url + file,
					caption: text.join(" — "),
					inLanguage: languageTags[language],
					width: dimensions[device][0],
					height: dimensions[device][1],
				})),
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
