'use client';

import PageLayout from '@/components/PageLayout';
import Hero from '@/components/Hero';
import BlogPreview from '@/components/BlogPreview';
import Projects from '@/components/Projects';
import Whyus from '@/components/Whyus';

export default function Index() {
  return (
    <PageLayout>
      <Hero />
      <Projects />
      <Whyus />
      <BlogPreview />
    </PageLayout>
  );
}
