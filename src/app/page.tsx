import { homeMetadata, Landing } from "@/app/landing";
export const metadata = homeMetadata("en");
export default function Page() {
	return <Landing language="en" />;
}
