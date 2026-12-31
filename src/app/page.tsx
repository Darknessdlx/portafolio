import { MetalabHeroStage } from '@/components/home/MetalabHeroStage';
import { Footer } from '@/components/layout/Footer';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SecondaryProjectsSection } from '@/components/sections/SecondaryProjectsSection';
import { SelectedWorkSection } from '@/components/sections/SelectedWorkSection';
import { StackSection } from '@/components/sections/StackSection';

export default function HomePage() {
  return (
    <>
      <main>
        <MetalabHeroStage />
        <SelectedWorkSection showAllLink />
        <SecondaryProjectsSection defaultOpen={false} />
        <ExperienceSection compact />
        <StackSection />
      </main>
      <Footer />
    </>
  );
}
