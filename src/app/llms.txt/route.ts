import { site } from "@/config";
import { guides, languages } from "@/lib/guides";
import { homePaths } from "@/lib/languages";

export const dynamic = "force-static";

export function GET() {
	return new Response(
		`# ${site.name}

> ${site.descriptions.en}

PlayStats is an independent PlayStation companion developed by 崇远 叶. It is not affiliated with Sony Interactive Entertainment. Apple Watch shows the game library, session counts, playtime and trophy progress.

## Product information

- [English](${site.url}/): PlayStation playtime, trophy calendar, PSN spending and app screenshots.
- [简体中文](${site.url}${homePaths.cn}): ${site.descriptions.cn}
- [繁體中文](${site.url}${homePaths.tw}): ${site.descriptions.tw}

## Guides

${languages.flatMap((lang) => guides.map((g) => `- [${g.copy[lang][0]}](${site.url}${homePaths[lang]}${g.slug}/)`)).join("\n")}

## Download and privacy

- [App Store](${site.appStoreUrl}): PlayStats for iPhone, iPad and Apple Watch.
- [Privacy Policy](${site.url}${site.privacyPolicyUrl}): ${site.privacy.descriptions.en}
`,
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
}
