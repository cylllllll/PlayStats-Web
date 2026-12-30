"use client";

import Link from "next/link";
import { useState } from "react";
import { FaApple } from "react-icons/fa";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { RiTelegram2Fill } from "react-icons/ri";
import BrandMark from "@/components/BrandMark";
import { site } from "@/config";
import { guides, labels } from "@/lib/guides";
import { homePaths } from "@/lib/languages";
import { gallery } from "@/lib/screenshots";
import { track } from "./analytics";
import CoverWall from "./cover-wall";
import { GuideLinks } from "./guide-links";
import IconSelect from "./icon-select";
import { useLanguage } from "./language";
import ThemeSwitch from "./theme-switch";

const copy = {
	cn: {
		home: "PlayStats 首页",
		navigation: "导航与语言",
		language: "语言",
		swipe: "左右滑动查看更多",
		telegram: "Telegram 社群",
		telegramLink: "Telegram 社群（新标签页）",
		privacy: "隐私政策",
		privacyLink: "查看隐私政策",
		eyebrow: "为 PlayStation 玩家打造",
		intro: ["游戏库、", "游玩时长", "、奖杯与消费。"],
		introEnd: ["在 PlayStats，回顾你的", "游戏历程", "。"],
		download: "下载于",
		beta: "抢先体验",
		join: "TestFlight",
		showcase: "你的游戏生活，一览无余。",
		more: "在 App 中探索更多",
		devices: "预览设备",
		footer: "每一场游戏，都有你的记录。",
		preview: "查看完整截图（新标签页）",
	},
	tw: {
		home: "PlayStats 首頁",
		eyebrow: "為 PlayStation 玩家打造",
		intro: ["遊戲庫、", "遊玩時長", "、獎盃與消費。"],
		introEnd: ["在 PlayStats，回顧你的", "遊戲歷程", "。"],
		download: "下載於",
		beta: "搶先體驗",
		join: "TestFlight",
		showcase: "你的遊戲生活，一覽無遺。",
		more: "在 App 中探索更多",
		devices: "預覽裝置",
		footer: "每一場遊戲，都有你的記錄。",
		preview: "查看完整截圖（新分頁）",
		navigation: "導覽與語言",
		language: "語言",
		swipe: "左右滑動查看更多",
		telegram: "Telegram 社群",
		telegramLink: "Telegram 社群（新分頁）",
		privacy: "隱私政策",
		privacyLink: "查看隱私政策",
	},
	en: {
		home: "PlayStats home",
		navigation: "Navigation and language",
		language: "Language",
		swipe: "Swipe to explore",
		telegram: "Telegram community",
		telegramLink: "Telegram community (opens in a new tab)",
		privacy: "Privacy Policy",
		privacyLink: "Read the Privacy Policy",
		eyebrow: "BUILT FOR PLAYSTATION PLAYERS",
		intro: ["Your library, ", "playtime", ", trophies and spending."],
		introEnd: ["Rediscover your ", "gaming journey", " with PlayStats."],
		download: "Download on the",
		beta: "Join the beta",
		join: "TestFlight",
		showcase: "Your gaming life, at a glance.",
		more: "Discover more in the app",
		devices: "Preview device",
		footer: "Every game. Your story, in stats.",
		preview: "View full screenshot (opens in a new tab)",
	},
};
type Device = "iphone" | "ipad";
const devices: { id: Device; label: string }[] = [
	{ id: "iphone", label: "iPhone" },
	{ id: "ipad", label: "iPad" },
];

export default function HomePage() {
	const { language, setLanguage } = useLanguage();
	const [device, setDevice] = useState<Device>("iphone");
	const t = copy[language];
	const shots = gallery(language, device);
	const dimensions = device === "iphone" ? [720, 1564] : [1200, 1600];
	return (
		<>
			<header className="header wrap">
				<a className="wordmark" href={homePaths[language]} aria-label={t.home}>
					<BrandMark />
					PlayStats
				</a>
				<nav className="header-actions" aria-label={t.navigation}>
					<IconSelect
						label={t.language}
						Icon={FiGlobe}
						value={language}
						options={[
							{ key: "cn", label: "简体中文", lang: "zh-CN" },
							{ key: "tw", label: "繁體中文", lang: "zh-TW" },
							{ key: "en", label: "English", lang: "en" },
						]}
						onChange={(value) => {
							track("language_switch", { language: value });
							setLanguage(value);
						}}
					/>
					<ThemeSwitch />
				</nav>
			</header>
			<main className="wrap">
				<section className="hero" aria-labelledby="hero-title">
					<div className="hero-copy">
						<p className="eyebrow">
							<span />
							{t.eyebrow}
						</p>
						<h1 id="hero-title" className="hero-description">
							{t.intro[0]}
							<em>{t.intro[1]}</em>
							{t.intro[2]}
							<span>
								{t.introEnd[0]}
								<em>{t.introEnd[1]}</em>
								{t.introEnd[2]}
							</span>
						</h1>
						<div className="downloads">
							<a
								className="download primary"
								href={site.appStoreUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<FaApple aria-hidden="true" />
								<span>
									<small>{t.download}</small>
									<strong>App Store</strong>
								</span>
								<FiArrowUpRight className="arrow" aria-hidden="true" />
							</a>
							<a
								className="download secondary"
								href={site.testFlightUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<img
									className="store-icon"
									src="/assets/TestFlight.png"
									alt=""
									width={28}
									height={28}
								/>
								<span>
									<small>{t.beta}</small>
									<strong>{t.join}</strong>
								</span>
								<FiArrowUpRight className="arrow" aria-hidden="true" />
							</a>
						</div>
						<p className="platforms">iPhone · iPad</p>
					</div>
					<CoverWall />
				</section>
				<section
					className="showcase"
					id="screenshots"
					aria-labelledby="screenshots-title"
				>
					<div className="section-top">
						<h2 id="screenshots-title">{t.showcase}</h2>
						<span>{t.more}</span>
					</div>
					<div className="gallery-toolbar">
						<fieldset className="device-switch" aria-label={t.devices}>
							{devices.map((item) => (
								<button
									type="button"
									key={item.id}
									aria-pressed={device === item.id}
									aria-controls="device-previews"
									onClick={() => setDevice(item.id)}
								>
									{item.label}
								</button>
							))}
						</fieldset>
						<span className="gallery-hint">{t.swipe}</span>
					</div>
					<section
						className={`screenshots screenshots-${device}`}
						key={`${device}-${language}`}
						id="device-previews"
						aria-label={`${devices.find((item) => item.id === device)?.label} ${t.devices}`}
					>
						{shots.map((shot, index) => (
							<figure key={`${device}-${language}-${shot.file}`}>
								<a
									className="screenshot-link"
									href={shot.file}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${shot.text[0]} — ${t.preview}`}
								>
									<img
										src={shot.file}
										alt={`PlayStats ${shot.text[0]} — ${shot.text[1]}`}
										width={dimensions[0]}
										height={dimensions[1]}
										loading="lazy"
										decoding="async"
									/>
								</a>
								<figcaption>
									<span className="number">
										{String(index + 1).padStart(2, "0")}
									</span>
									<div>
										<h3>{shot.text[0]}</h3>
										<p>{shot.text[1]}</p>
									</div>
								</figcaption>
							</figure>
						))}
					</section>
				</section>
				<section className="guide faq">
					<h2>{labels[language][1]}</h2>
					{guides.map(({ slug, copy }) => (
						<details key={slug}>
							<summary>{copy[language][1]}</summary>
							<p>{copy[language][2]}</p>
						</details>
					))}
					<GuideLinks lang={language} />
				</section>
			</main>
			<footer className="footer wrap">
				<div className="footer-top">
					<a className="footer-brand" href={homePaths[language]}>
						PlayStats
					</a>
					<Link
						className="footer-legal"
						href={site.privacyPolicyUrl}
						aria-label={t.privacyLink}
					>
						{t.privacy}
					</Link>
				</div>
				<div className="footer-row">
					<p>{t.footer}</p>
					<a
						className="icon-control"
						href={site.telegramUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={t.telegramLink}
						title={t.telegram}
					>
						<RiTelegram2Fill aria-hidden="true" />
					</a>
				</div>
			</footer>
		</>
	);
}
