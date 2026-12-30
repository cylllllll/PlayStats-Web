import { Guide, metadataFor, type Props, staticFeatures } from "@/app/guide";
export const dynamicParams = false;
export function generateStaticParams() {
	return staticFeatures();
}
export async function generateMetadata({ params }: Props) {
	return metadataFor("cn", (await params).feature);
}
export default async function Page({ params }: Props) {
	return <Guide lang="cn" feature={(await params).feature} />;
}
