import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from '@/components/sections/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contacta directamente a Bryan Benitez (darknessdlx@gmail.com) para oportunidades Full-Stack & AI en Puebla, CDMX, Monterrey o Remoto.',
};

export default function ContactPage() {
  return (
    <>
      <main>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
