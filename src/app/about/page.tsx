import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import {
  AboutAvailabilityCta,
  AboutStorySection,
  StackSection,
} from '@/components/sections/StackSection';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Historia profesional, principios de ingeniería, stack técnico por dominio, idiomas y disponibilidad de Bryan Benitez (Full-Stack & AI Software Engineer).',
};

export default function AboutPage() {
  return (
    <>
      <main>
        <AboutStorySection />
        <StackSection />
        <AboutAvailabilityCta />
      </main>
      <Footer />
    </>
  );
}
