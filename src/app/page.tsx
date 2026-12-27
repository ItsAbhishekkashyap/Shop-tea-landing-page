import HeroCart from "@/components/HeroCart";
import MenuShowcase from "@/components/MenuShowcase";
import SiteChrome from "@/components/SiteChrome";
import StoryChapters from "@/components/StoryChapters";
import WeddingCalculator from "@/components/WeddingCalculator";

export default function Page() {
  return (
    <SiteChrome>
      <main>
        <HeroCart />
        <StoryChapters />
        <MenuShowcase />
        <WeddingCalculator />
      </main>
    </SiteChrome>
  );
}
