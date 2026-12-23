import HeroSection from "./components/sections/HeroSection";
import CategoriesSection from "./components/sections/CategoriesSection";
import AboutSection from "./components/sections/AboutSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import CTASection from "./components/sections/CTASection";
import { getCategories } from "../sanity/lib/data";
import TrailSection from "./components/sections/TrailSection";
import Runners from "./components/sections/Runners";
import AboutMe from "./components/sections/AboutMe";
import GuideBanner from "./components/GuideBanner";

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  // Dohvatanje kategorija iz Sanity CMS-a
  const allCategories = await getCategories();
  const categories = allCategories.filter((c) => c.name !== "Brendovi");

  const heroData = {
    title: "Sesame Shop",
    subtitle: "Patike za trčanje koje ne nalaziš u domaćim radnjama",
    description:
      "Za trkače koji žele više od standarda, više modela i boja, po nižim cenama, pogledaj",
    primaryAction: {
      text: "Pogledaj proizvode",
      href: "/proizvodi",
    },
    image: {
      src: "/20251004_220326.jpg",
      alt: "Saucony patike za trčanje",
    },
  };

  return (
    <div className="">
      <HeroSection {...heroData} />
      <CategoriesSection categories={categories} />
      <CTASection />
      <FeaturesSection />
      <TestimonialsSection />
      <Runners />
      <TrailSection />
      <AboutMe />
      <AboutSection />
      <GuideBanner />
    </div>
  );
}
