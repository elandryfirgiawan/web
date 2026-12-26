import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ScrollToTopButton from '@/components/ScrollToTopButton.jsx';
import NotFoundPage from '@/pages/NotFoundPage';
import projects from '@/data/projects';

const CaseStudyPage = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug && p.caseStudy);

  if (!project) return <NotFoundPage />;

  const { summary, client, period, role, problem, solution, outcome, gallery } = project.caseStudy;

  return (
    <>
      <Helmet>
        <title>{`${project.title} - Elandry Firgiawan`}</title>
        <meta name="description" content={summary} />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <ScrollToTopButton />

        <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 pt-28 md:pt-32 pb-20">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" /> All projects
          </Link>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">{summary}</p>

          <img src={project.image} alt={project.title} className="w-full rounded-xl border border-border mb-10" />

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-border py-6 mb-12">
            {[['Client', client], ['Period', period], ['My role', role]].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground mb-1">{label}</dt>
                <dd className="text-sm font-medium leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold mb-3">The problem</h2>
              <p className="text-muted-foreground leading-relaxed">{problem}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">What I built</h2>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed marker:text-primary">
                {solution.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs bg-muted text-muted-foreground">{tag}</Badge>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">The result</h2>
              <p className="text-muted-foreground leading-relaxed">{outcome}</p>
            </section>

            {gallery.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold mb-4">Screens</h2>
                <div className="space-y-6">
                  {gallery.map(({ src, alt }) => (
                    <figure key={src}>
                      <img src={src} alt={alt} loading="lazy" className="w-full rounded-xl border border-border" />
                      <figcaption className="text-sm text-muted-foreground mt-2">{alt}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-12">
            <Button asChild size="lg">
              <Link to="/contact">Discuss a similar project</Link>
            </Button>
            {project.demo && (
              <Button asChild size="lg" variant="outline">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  Live site <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild size="lg" variant="outline">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  Source code <Github className="ml-2 w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CaseStudyPage;
