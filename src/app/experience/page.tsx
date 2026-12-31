import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import {
  ExperiencePageHeader,
  ExperienceSection,
} from '@/components/sections/ExperienceSection';

export const metadata: Metadata = {
  title: 'Experiencia',
  description:
    'Experiencia en Bebidas Purificadas de Tehuacán (BPT), desarrollo Full-Stack independiente, Hybridge University, Alura ONE y 5 certificaciones verificables.',
};

export default function ExperiencePage() {
  return (
    <>
      <main>
        <ExperiencePageHeader />
        <ExperienceSection compact={false} />
      </main>
      <Footer />
    </>
  );
}
