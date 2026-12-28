import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const { title, org, year, status, image, tags, demo, github, slug, caseStudy } = project;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-primary/60 focus-within:border-primary/60">
      <div className="aspect-[2/1] overflow-hidden border-b border-border bg-muted">
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>{org}</span>
          <span className="shrink-0 tabular-nums">{year}</span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-foreground md:text-xl">
          {caseStudy ? (
            <Link to={`/projects/${slug}`} className="transition-colors duration-200 after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none">
              {title}
            </Link>
          ) : title}
          {status && (
            <span className="ml-2 inline-block rounded-md bg-primary/10 px-2 py-0.5 align-middle text-xs font-medium text-primary">
              {status}
            </span>
          )}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{caseStudy ? caseStudy.summary : project.summary}</p>

        <ul className="mb-5 mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">{tag}</li>
          ))}
        </ul>

        {(caseStudy || demo || github) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-3 text-sm font-medium">
            {caseStudy && (
              <span aria-hidden="true" className="mr-auto inline-flex items-center gap-1.5 py-1 text-primary">
                Case study <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            )}
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${title} site`} className="relative z-10 inline-flex items-center gap-1.5 py-1 text-muted-foreground transition-colors duration-200 hover:text-primary">
                <ExternalLink className="h-4 w-4" /> Live site
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} source code on GitHub`} className="relative z-10 inline-flex items-center gap-1.5 py-1 text-muted-foreground transition-colors duration-200 hover:text-primary">
                <Github className="h-4 w-4" /> Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
