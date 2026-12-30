import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(`out/${path}`, "utf8");
const xml = read("sitemap.xml");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const images = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(
	(m) => m[1],
);
const origin = new URL(urls[0]).origin;
const llms = read("llms.txt");
assert(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));
assert(new Set(urls).size === urls.length && urls.length >= 25);
assert(new Set(images).size >= 42);
for (const url of images)
	assert(existsSync(`out${new URL(url).pathname}`), url);
const titles = new Set();
for (const url of urls) {
	const path = new URL(url).pathname;
	const html = read(`${path.slice(1)}index.html`);
	const title = html.match(/<title>(.*?)<\/title>/)?.[1];
	assert(title && !titles.has(title), url);
	titles.add(title);
	assert(html.includes(`rel="canonical" href="${url}"`), url);
	assert(html.includes('name="description"') && !html.includes("noindex"), url);
	assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
	assert(llms.includes(`(${url})`), url);
	if (path === "/privacy-policy/") continue;
	const lang = path.startsWith("/zh-cn/")
		? "zh-CN"
		: path.startsWith("/zh-tw/")
			? "zh-TW"
			: "en";
	assert(html.includes(`<html lang="${lang}"`), url);
	const alternates = [...html.matchAll(/hrefLang="([^"]+)" href="([^"]+)"/gi)];
	for (const l of ["en", "zh-CN", "zh-TW", "x-default"])
		assert(
			alternates.some(([, tag, target]) => tag === l && urls.includes(target)),
			url,
		);
	const data = JSON.parse(
		html.match(
			/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
		)[1],
	);
	assert(data["@graph"] || data.breadcrumb, url);
	for (const [, link] of html.matchAll(/<a [^>]*href="(\/[^"]*\/)"/g))
		assert(urls.includes(origin + link), link);
}
console.log(
	`Verified ${urls.length} pages and ${images.length} screenshot links.`,
);
