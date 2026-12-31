import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { SecondaryProjectsSection } from '@/components/sections/SecondaryProjectsSection';
import {
  SelectedWorkSection,
  WorkPageHeader,
} from '@/components/sections/SelectedWorkSection';

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Índice de 5 casos de estudio técnicos (AI & Cloud, SaaS, Desktop Rust/Tauri, Enterprise CMMS) y proyectos de formación de Bryan Benitez.',
};

export default function WorkPage() {
  return (
    <>
      <main>
        <WorkPageHeader />
        <SelectedWorkSection showHeader={false} />
        <SecondaryProjectsSection defaultOpen={true} />
      </main>
      <Footer />
    </>
  );
}
