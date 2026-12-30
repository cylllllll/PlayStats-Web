"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
	detectLanguage,
	homePaths,
	isLanguage,
	type Language,
	languageTags,
} from "@/lib/languages";

export type { Language } from "@/lib/languages";

function routeLanguage(path: string): Language {
	switch (path.replace(/\/$/, "")) {
		case "/zh-cn":
			return "cn";
		case "/zh-tw":
			return "tw";
		default:
			return "en";
	}
}

export function SiteHtml({ children }: { children: React.ReactNode }) {
	const path = usePathname();
	const router = useRouter();
	useEffect(() => {
		if (path !== "/") return;
		let saved: string | null = null;
		try {
			saved = localStorage.getItem("playstats-language");
		} catch {}
		const preferred = isLanguage(saved)
			? saved
			: detectLanguage([...(navigator.languages ?? []), navigator.language]);
		if (preferred !== "en") router.replace(homePaths[preferred]);
	}, [path, router]);
	return (
		<html
			lang={languageTags[routeLanguage(path)]}
			data-theme="dark"
			suppressHydrationWarning
		>
			{children}
		</html>
	);
}

export function useLanguage() {
	const path = usePathname();
	const router = useRouter();
	const [previous, setPrevious] = useState<Language>("en");
	useEffect(() => {
		try {
			const saved = localStorage.getItem("playstats-language");
			if (isLanguage(saved)) setPrevious(saved);
		} catch {}
	}, []);
	function setLanguage(value: Language) {
		try {
			localStorage.setItem("playstats-language", value);
		} catch {}
		router.push(homePaths[value]);
	}
	return {
		language: path.startsWith("/privacy-policy")
			? previous
			: routeLanguage(path),
		setLanguage,
	};
}
