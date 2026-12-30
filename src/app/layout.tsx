import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config";
import "./globals.css";
import Analytics from "./analytics";
import { SiteHtml } from "./language";

const smileySans = localFont({
	src: "../../public/fonts/PlayStatsDisplay-Regular.woff2",
	variable: "--font-smiley-sans",
	preload: false,
	display: "swap",
});

const wenkaiTC = localFont({
	src: "../../public/fonts/PlayStatsTC-Regular.woff2",
	variable: "--font-wenkai-tc",
	display: "swap",
	preload: false,
});

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	verification: {
		google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
		other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
			? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
			: undefined,
	},
	applicationName: site.name,
	category: "technology",
	keywords: [
		"PlayStats",
		"PlayStation",
		"PSN",
		"游戏库",
		"游玩统计",
		"游玩时长",
		"奖杯日历",
		"PSN 消费",
		"iPhone",
		"iPad",
	],

	manifest: "/manifest.json",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: [
			{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
			{
				url: "/favicon-32.png",
				type: "image/png",
				sizes: "32x32",
				media: "(prefers-color-scheme: light)",
			},
			{
				url: "/favicon-dark-32.png",
				type: "image/png",
				sizes: "32x32",
				media: "(prefers-color-scheme: dark)",
			},
		],
		shortcut: "/favicon.ico",
		apple: {
			url: "/apple-touch-icon.png",
			sizes: "180x180",
			type: "image/png",
		},
	},
};
export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#101113",
};
export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<SiteHtml>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(){var t='dark';try{var s=localStorage.getItem('playstats-theme');if(s==='light'||s==='dark'||s==='system')t=s}catch(e){}document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t})();`,
					}}
				/>
			</head>
			<body className={`${smileySans.variable} ${wenkaiTC.variable}`}>
				{children}
				<Analytics />
			</body>
		</SiteHtml>
	);
}
