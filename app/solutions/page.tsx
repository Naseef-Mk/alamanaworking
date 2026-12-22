import DirectoryPage from "../../components/DirectoryPage";
import { solutions } from "../../data/seoPages";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Solutions Oman | Al Amana Technologies",
  description: "Explore Shopify, WordPress, restaurant and salon websites, plus laundry, school and travel agency ERP software in Oman.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <DirectoryPage
      cardType="Specialized solution"
      intro="Explore platform, hospitality, education and travel software starting points, scoped for businesses in Salalah and across Oman."
      label="Solutions"
      pages={solutions}
      path="/solutions"
      title="Industry and Platform Solutions in Oman"
    />
  );
}
