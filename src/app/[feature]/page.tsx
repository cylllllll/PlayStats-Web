import { Guide, metadataFor, type Props, staticFeatures } from "@/app/guide";
export const dynamicParams = false;
export function generateStaticParams() {
	return staticFeatures();
}
export async function generateMetadata({ params }: Props) {
	return metadataFor("en", (await params).feature);
}
export default async function Page({ params }: Props) {
	return <Guide lang="en" feature={(await params).feature} />;
}
