import DirectoryPage from "../../components/DirectoryPage";
import { services } from "../../data/seoPages";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Services in Salalah | Al Amana Technologies",
  description: "Explore website design, web apps, custom software, mobile app development, branding and graphic design in Salalah, Oman.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <DirectoryPage
      cardType="Core service"
      intro="Explore core digital services from Al Amana Technologies, a Salalah-based team working with businesses across Dhofar and Oman."
      label="Services"
      pages={services}
      path="/services"
      title="Digital Services for Businesses in Salalah and Oman"
    />
  );
}
