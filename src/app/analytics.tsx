"use client";
import { useEffect, useState } from "react";
import { site } from "@/config";
import { useLanguage } from "./language";

const id = process.env.NEXT_PUBLIC_GA_ID;
const key = "playstats-analytics";
const copy = {
	en: [
		"Allow Google Analytics cookies to measure visits and clicks, including download links?",
		"Allow",
		"Decline",
		"Analytics settings",
		"Privacy",
	],
	cn: [
		"允许使用 Google Analytics Cookie 统计访问和下载链接等点击情况吗？",
		"允许",
		"拒绝",
		"统计设置",
		"隐私政策",
	],
	tw: [
		"允許使用 Google Analytics Cookie 統計瀏覽和下載連結等點擊情況嗎？",
		"允許",
		"拒絕",
		"統計設定",
		"隱私權政策",
	],
};
const events = new Map([
	[site.appStoreUrl, "app_store_click"],
	[site.testFlightUrl, "testflight_click"],
	[site.telegramUrl, "telegram_click"],
]);
type GAWindow = Window & {
	dataLayer?: unknown[];
	gtag?: (...args: unknown[]) => void;
};
export function track(name: string, params: Record<string, string>) {
	(window as GAWindow).gtag?.("event", name, params);
}
export default function Analytics() {
	const { language } = useLanguage();
	const [choice, setChoice] = useState<string | null>(null);
	const [editing, setEditing] = useState(false);
	const t = copy[language];
	useEffect(() => {
		try {
			setChoice(localStorage.getItem(key) ?? "ask");
		} catch {
			setChoice("ask");
		}
	}, []);
	useEffect(() => {
		if (choice !== "yes" || !id || !/^G-[A-Z0-9]+$/.test(id)) return;
		const w = window as GAWindow;
		if (!w.gtag) {
			w.dataLayer = [];
			w.gtag = function () {
				// biome-ignore lint/complexity/noArguments: gtag uses the Arguments object as its command format.
				w.dataLayer?.push(arguments);
			};
			w.gtag("js", new Date());
			w.gtag("config", id, {
				allow_google_signals: false,
				allow_ad_personalization_signals: false,
			});
			const script = document.createElement("script");
			script.async = true;
			script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
			document.head.append(script);
		}
		function click(e: MouseEvent) {
			const link = e.target instanceof Element ? e.target.closest("a") : null;
			if (!link) return;
			const event = events.get(link.getAttribute("href") ?? "");
			if (event) track(event, { language });
			if (link.classList.contains("screenshot-link"))
				track("screenshot_view", { language, image: link.pathname });
		}
		document.addEventListener("click", click);
		return () => document.removeEventListener("click", click);
	}, [choice, language]);
	if (!id || !/^G-[A-Z0-9]+$/.test(id) || !choice) return null;
	function save(value: string) {
		try {
			localStorage.setItem(key, value);
		} catch {}
		setChoice(value);
		setEditing(false);
		if (value === "no" && choice === "yes") location.reload();
	}
	return (
		<aside className="metrics">
			{choice === "ask" || editing ? (
				<div>
					<p>
						{t[0]} <a href={site.privacyPolicyUrl}>{t[4]}</a>
					</p>
					<button type="button" onClick={() => save("yes")}>
						{t[1]}
					</button>
					<button type="button" onClick={() => save("no")}>
						{t[2]}
					</button>
				</div>
			) : (
				<button type="button" onClick={() => setEditing(true)}>
					{t[3]}
				</button>
			)}
		</aside>
	);
}
