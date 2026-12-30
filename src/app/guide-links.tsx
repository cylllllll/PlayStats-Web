import { guides, labels } from "@/lib/guides";
import { homePaths, type Language } from "@/lib/languages";
export function GuideLinks({
	lang,
	exclude,
}: {
	lang: Language;
	exclude?: string;
}) {
	return (
		<nav className="guide-links" aria-label={labels[lang][0]}>
			{guides
				.filter((g) => g.slug !== exclude)
				.map((g) => (
					<a key={g.slug} href={`${homePaths[lang]}${g.slug}/`}>
						{g.copy[lang][0]} ↗
					</a>
				))}
		</nav>
	);
}
