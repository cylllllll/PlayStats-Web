import { dimensions, type gallery } from "@/lib/screenshots";

export default function Screenshot({
	shot,
	guide = false,
}: {
	shot: ReturnType<typeof gallery>[number];
	guide?: boolean;
}) {
	const { file, device, text } = shot;
	const [width, height] = dimensions[device];
	const base = file.replace("/assets/", "/previews/").replace(/\.jpg$/, "");
	const tablet = device === "ipad";
	const sizes = guide
		? "275px"
		: tablet
			? "(max-width: 520px) 86vw, 380px"
			: "(max-width: 520px) 78vw, 280px";
	const image = (
		<img
			src={file}
			width={width}
			height={height}
			alt={`PlayStats ${text.join(" — ")}`}
			loading={guide ? "eager" : "lazy"}
			decoding="async"
		/>
	);
	if (device === "watch") return image;
	const variants = (tablet ? [480, 800] : [360, 600]).map(
		(w) => `${base}-${w}.webp ${w}w`,
	);
	return (
		<picture>
			<source
				type="image/webp"
				sizes={sizes}
				srcSet={[...variants, `${file} ${width}w`].join(", ")}
			/>
			{image}
		</picture>
	);
}
