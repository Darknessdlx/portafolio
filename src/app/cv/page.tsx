import type { Metadata } from 'next';
import { CvSheet } from '@/components/sections/CvSheet';

export const metadata: Metadata = {
  title: 'CV (ATS)',
  description:
    'Currículum ATS bilingüe (ES/EN) listo para imprimir o exportar a PDF de Bryan Benitez — Full-Stack & AI Software Engineer.',
};

export default function CvPage() {
  return (
    <main>
      <CvSheet />
    </main>
  );
}
