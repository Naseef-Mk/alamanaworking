import DirectoryPage from "../../components/DirectoryPage";
import { solutions } from "../../data/seoPages";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Solutions Oman | Al Amana Technologies",
  description: "Explore Shopify, WordPress, restaurant and salon websites, and ERP software solutions from Al Amana Technologies in Oman.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <DirectoryPage
      cardType="Specialized solution"
      intro="Focused website, platform and software starting points, scoped around your business model and operational requirements."
      label="Solutions"
      pages={solutions}
      path="/solutions"
      title="Industry and Platform Solutions in Oman"
    />
  );
}
