import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";

const galleries = JSON.parse(await readFile("src/lib/store.json", "utf8"));
const jobs = [];
function add(file, width, quality) {
	jobs.push(async () => {
		const dest = `public/previews/${file.slice(0, file.lastIndexOf("."))}-${width}.webp`;
		await mkdir(dest.slice(0, dest.lastIndexOf("/")), { recursive: true });
		await sharp(`public/assets/${file}`)
			.resize({ width, withoutEnlargement: true })
			.webp({ quality })
			.toFile(dest);
	});
}
for (const [lang, devices] of Object.entries(galleries)) {
	for (const [device, keys] of Object.entries(devices)) {
		if (device === "watch") continue;
		for (const key of keys)
			for (const width of device === "iphone" ? [360, 600] : [480, 800]) {
				add(`screenshots/store/${lang}/${device}/${key}.jpg`, width, 87);
			}
	}
}
for (let i = 1; i <= 48; i++)
	for (const width of [192, 384])
		add(`login-covers/cover-${String(i).padStart(2, "0")}.jpg`, width, 82);
add("TestFlight.png", 84, 94);
for (let i = 0; i < jobs.length; i += 4)
	await Promise.all(jobs.slice(i, i + 4).map((run) => run()));
