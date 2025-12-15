import HeroCarousel from '@/components/HeroCarousel';
import ContactOptions from '@/components/ContactOptions';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroCarousel />
      <ContactOptions />
    </main>
  );
}
