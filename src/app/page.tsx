import {
  BoxesSection,
  CategoryStrip,
  CelebrationTeaser,
  Favourites,
  Hero,
  PosterAndDelivery,
  StorySection,
} from "@/components";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <StorySection />
      <Favourites />
      <BoxesSection />
      <PosterAndDelivery />
      <CelebrationTeaser />
    </>
  );
}
