import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/layout/Footer';
import { CaseStudyView } from '@/components/sections/CaseStudyView';
import { flagshipProjects, getProjectBySlug } from '@/data/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Caso de estudio no encontrado',
    };
  }

  return {
    title: project.title.es,
    description: `${project.tagline.es} — ${project.summary.es}`,
    openGraph: {
      title: `${project.title.es} | Bryan Benitez`,
      description: project.tagline.es,
      type: 'article',
      images: [
        {
          url: project.image,
          width: 1600,
          height: 1000,
          alt: project.title.es,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title.es} | Bryan Benitez`,
      description: project.tagline.es,
      images: [project.image],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <main>
        <CaseStudyView slug={slug} />
      </main>
      <Footer />
    </>
  );
}
