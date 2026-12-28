import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ScrollToTopButton from '@/components/ScrollToTopButton.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import FilterButton from '@/components/FilterButton.jsx';
import projects, { projectGroups } from '@/data/projects';

const ProjectsPage = () => {
  const [activeGroup, setActiveGroup] = useState('all');
  const visibleGroups = projectGroups.filter(({ id }) => activeGroup === 'all' || id === activeGroup);

  return (
    <>
      <Helmet>
        <title>Projects - Elandry Firgiawan</title>
        <meta name="description" content="Admissions, academic, recruitment, and internship systems for Indonesian institutions and companies, plus open source products and research." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <ScrollToTopButton />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
            My projects
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Web systems for campuses and companies, products I maintain myself, and research from my mathematics degree.
          </p>

          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 mt-8 mb-12">
            {[{ id: 'all', title: 'All' }, ...projectGroups].map(({ id, title }) => (
              <FilterButton key={id} label={title} isActive={activeGroup === id} onClick={() => setActiveGroup(id)} />
            ))}
          </div>

          <div className="space-y-16">
            {visibleGroups.map(({ id, title, description }) => (
              <section key={id} aria-labelledby={`group-${id}`}>
                <h2 id={`group-${id}`} className="text-2xl font-semibold">{title}</h2>
                <p className="text-muted-foreground mt-1 mb-6">{description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {projects.filter((project) => project.group === id).map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ProjectsPage;
