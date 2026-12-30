import { mkdir, writeFile } from "node:fs/promises";

const id = 6799940098;
const root = "public/assets/screenshots/store";
async function get(url) {
	const response = await fetch(url, {
		signal: AbortSignal.timeout(30000),
		redirect: "error",
	});
	if (!response.ok) throw Error(`HTTP ${response.status} ${url}`);
	return response;
}
const manifest = {};
const pending = [];
for (const [lang, country] of Object.entries({
	en: "us",
	cn: "cn",
	tw: "tw",
})) {
	const { results } = await (
		await get(`https://itunes.apple.com/lookup?id=${id}&country=${country}`)
	).json();
	const app = results.find((item) => item.trackId === id);
	if (!app) throw Error(`Missing PlayStats listing for ${country}`);
	manifest[lang] = {};
	for (const [device, urls] of [
		["iphone", app.screenshotUrls],
		["ipad", app.ipadScreenshotUrls],
	]) {
		if (!urls?.length) throw Error(`No screenshots for ${country} ${device}`);
		const keys = urls.map((url) => {
			const source = new URL(url);
			const key = source.pathname
				.split("/")
				.at(-2)
				.split(`-${device}-`)[1]
				?.replace(/\.png$/, "");
			if (
				source.protocol !== "https:" ||
				!/^is\d+-ssl\.mzstatic\.com$/.test(source.hostname) ||
				![
					"home",
					"replay",
					"shelf",
					"widgets",
					"live-activity",
					"detail",
					"platinum",
					"share",
				].includes(key)
			)
				throw Error(`Check caption for ${url}`);
			source.pathname = source.pathname.replace(
				/\/\d+x\d+bb.jpg$/,
				device === "iphone" ? "/720x1600bb.jpg" : "/1200x1600bb.jpg",
			);
			pending.push({ source, path: `${root}/${lang}/${device}/${key}.jpg` });
			return key;
		});
		if (new Set(keys).size !== keys.length)
			throw Error("Duplicate screenshot key");
		manifest[lang][device] = keys;
		console.log(country, device, keys.length, app.version);
	}
}
for (let i = 0; i < pending.length; i += 5) {
	await Promise.all(
		pending.slice(i, i + 5).map(async (item) => {
			const data = Buffer.from(await (await get(item.source)).arrayBuffer());
			if (
				data.length < 1024 ||
				data.length > 12000000 ||
				data[0] !== 255 ||
				data[1] !== 216
			)
				throw Error("Invalid JPEG");
			item.data = data;
		}),
	);
}
for (const { path, data } of pending) {
	await mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
	await writeFile(path, data);
}
await writeFile(
	"src/lib/store.json",
	`${JSON.stringify(manifest, null, "\t")}\n`,
);
