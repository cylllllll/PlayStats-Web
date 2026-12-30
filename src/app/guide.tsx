import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config";
import { guides, labels, languages } from "@/lib/guides";
import { homePaths, type Language, languageTags } from "@/lib/languages";
import { gallery } from "@/lib/screenshots";
import { GuideLinks } from "./guide-links";
import Screenshot from "./screenshot";
import ThemeSwitch from "./theme-switch";

export type Props = { params: Promise<{ feature: string }> };
export function staticFeatures() {
	return guides.map(({ slug }) => ({ feature: slug }));
}
function getGuide(feature: string) {
	const item = guides.find((g) => g.slug === feature);
	if (!item) notFound();
	return item;
}
const path = (lang: Language, slug: string) => `${homePaths[lang]}${slug}/`;
export function metadataFor(lang: Language, feature: string): Metadata {
	const [name, , description] = getGuide(feature).copy[lang];
	const title = `${name} | PlayStats`;
	const url = path(lang, feature);
	return {
		title,
		description,
		alternates: {
			canonical: url,
			languages: {
				en: path("en", feature),
				"zh-CN": path("cn", feature),
				"zh-TW": path("tw", feature),
				"x-default": path("en", feature),
			},
		},
		openGraph: {
			title,
			description,
			url,
			siteName: site.name,
			locale: { en: "en_US", cn: "zh_CN", tw: "zh_TW" }[lang],
			images: [site.shareImageUrl],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [site.shareImageUrl],
		},
	};
}
export function Guide({ lang, feature }: { lang: Language; feature: string }) {
	const preview: Record<string, string> = {
		"playstation-stats": "replay",
		playtime: "detail",
		trophies: "platinum",
		"game-library": "home",
		"live-activities": "live-activity",
		widgets: "widgets",
	};
	const shot = gallery(lang, "iphone").find(
		(item) => item.key === preview[feature],
	);
	const [name, question, answer, tip] = getGuide(feature).copy[lang];
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name,
		description: answer,
		inLanguage: languageTags[lang],
		url: site.url + path(lang, feature),
		primaryImageOfPage: shot
			? {
					"@type": "ImageObject",
					contentUrl: site.url + shot.file,
					caption: shot.text.join(" — "),
				}
			: undefined,
		about: { "@id": `${site.url}/#app` },
		breadcrumb: {
			"@type": "BreadcrumbList",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: site.name,
					item: site.url + homePaths[lang],
				},
				{ "@type": "ListItem", position: 2, name },
			],
		},
	};
	return (
		<div className="wrap guide">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(schema).replace(/</g, "\\u003c"),
				}}
			/>
			<header className="header">
				<a className="wordmark" href={homePaths[lang]}>
					← PlayStats
				</a>
				<ThemeSwitch />
			</header>
			<main>
				<div className="guide-content">
					<article>
						<p className="number">{name}</p>
						<h1>{question}</h1>
						<p>{answer}</p>
						<p>{tip}</p>
						<a className="guide-store" href={site.appStoreUrl}>
							PlayStats · App Store ↗
						</a>
					</article>
					{shot && (
						<a className="screenshot-link" href={shot.file}>
							<Screenshot shot={shot} guide />
						</a>
					)}
				</div>
				<h2>{labels[lang][0]}</h2>
				<GuideLinks lang={lang} exclude={feature} />
			</main>
			<footer className="footer">
				{languages.map((l) => (
					<a
						key={l}
						hrefLang={languageTags[l]}
						lang={languageTags[l]}
						href={path(l, feature)}
					>
						{{ en: "English", cn: "简体中文", tw: "繁體中文" }[l]}
					</a>
				))}
				<a href={site.privacyPolicyUrl}>{labels[lang][1]}</a>
			</footer>
		</div>
	);
}
