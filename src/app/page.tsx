import BookingExperience from "@/components/BookingExperience";
import HeroCart from "@/components/HeroCart";
import LocationAndFaq from "@/components/LocationAndFaq";
import MenuShowcase from "@/components/MenuShowcase";
import SiteChrome from "@/components/SiteChrome";
import StoryChapters from "@/components/StoryChapters";

export default function Page() {
  return (
    <SiteChrome>
      <main>
        <HeroCart />
        <StoryChapters />
        <MenuShowcase />
        <BookingExperience />
        <LocationAndFaq />
      </main>
    </SiteChrome>
  );
}
