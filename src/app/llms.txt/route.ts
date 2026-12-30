import { site } from "@/config";
import { homePaths } from "@/lib/languages";

export const dynamic = "force-static";

export function GET() {
	return new Response(
		`# ${site.name}

> ${site.descriptions.en}

## Product information

- [English](${site.url}/): PlayStation playtime, trophy calendar, PSN spending and app screenshots.
- [简体中文](${site.url}${homePaths.cn}): ${site.descriptions.cn}
- [繁體中文](${site.url}${homePaths.tw}): ${site.descriptions.tw}

## Download and privacy

- [App Store](${site.appStoreUrl}): PlayStats for iPhone and iPad.
- [Privacy Policy](${site.url}${site.privacyPolicyUrl}): ${site.privacy.descriptions.en}
`,
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
}
