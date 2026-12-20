'use client';

import { useState } from 'react';
import { ProjectPhoto } from '../our-work/project-gallery';

export default function RelatedProjectGrid({ projects }) {
  const [limit, setLimit] = useState(3);
  return <>
    <div className="project-grid">
      {projects.slice(0, limit).map(project => <article key={project.id}>
        <a href={'/our-work#' + project.id}>
          <ProjectPhoto photo={project.cover} alt={project.cover.alt} crop/>
          <div className="project-card-copy">
            <h3>{project.title}</h3>
            {project.location && <p>{project.location}</p>}
          </div>
        </a>
      </article>)}
    </div>
    {projects.length > limit && <button type="button" className="ah-button project-more" onClick={() => setLimit(limit + 6)}>Show more projects</button>}
  </>;
}
