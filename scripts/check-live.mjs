import assert from "node:assert/strict";

const origin = new URL(
	process.env.NEXT_PUBLIC_SITE_URL || "https://playstats.pages.dev",
).origin;
async function read(path, agent = "PlayStats-SEO-Check") {
	const response = await fetch(new URL(path, origin), {
		headers: { "User-Agent": agent },
		signal: AbortSignal.timeout(20000),
		redirect: "error",
	});
	assert.equal(response.status, 200, `${path} ${agent}: ${response.status}`);
	assert(!/noindex/i.test(response.headers.get("x-robots-tag") || ""), path);
	return response.text();
}
const robots = await read("/robots.txt");
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert(!/^Disallow:\s*\/$/im.test(robots));
const sitemap = await read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(urls.length >= 25);
const llms = await read("/llms.txt");
for (const url of urls) {
	const { origin: host, pathname } = new URL(url);
	assert.equal(host, origin);
	assert(llms.includes(`(${url})`), url);
	const page = await read(pathname);
	assert(page.includes(`rel="canonical" href="${url}"`), url);
	assert(!/name="robots"[^>]*noindex/i.test(page), url);
}
for (const agent of ["Googlebot", "bingbot", "OAI-SearchBot"]) {
	const page = await read("/zh-cn/playtime/", agent);
	assert(
		page.includes('lang="zh-CN"') && page.includes("application/ld+json"),
		agent,
	);
}
console.log(
	`Checked ${urls.length} public URLs and three crawler user agents on ${origin}`,
);
for (const asset of [
	"/previews/TestFlight-84.webp",
	"/previews/login-covers/cover-01-192.webp",
	"/previews/screenshots/store/cn/iphone/home-360.webp",
	"/assets/screenshots/store/cn/watch/home.jpg",
]) {
	const res = await fetch(new URL(asset, origin), {
		signal: AbortSignal.timeout(15000),
	});
	assert(
		res.ok && res.headers.get("content-type")?.startsWith("image/"),
		asset,
	);
	await res.arrayBuffer();
}
