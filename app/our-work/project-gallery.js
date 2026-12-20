'use client';

import ResponsivePhoto from '../components/responsive-photo';
import { useEffect, useRef, useState } from 'react';

const pageSize = 6;
const cardSizes = '(max-width: 380px) calc(100vw - 48px), (max-width: 760px) calc(50vw - 30px), (max-width: 1760px) 30vw, 530px';

export function ProjectPhoto({ photo, alt, title, priority = false, className, sizes = cardSizes, crop = false }) {
  const cropScale = crop ? photo.width / photo.height / (4 / 3) : 1;
  const displaySizes = cropScale > 1.05
    ? sizes.replace(/(?:calc\([^)]*\)|[0-9.]+(?:vw|px))(?=,|$)/g, width => `calc(${width} * ${cropScale.toFixed(2)})`)
    : sizes;
  return <ResponsivePhoto src={photo.src} alt={alt} title={title} className={className}
    width={photo.width} height={photo.height} sizes={displaySizes}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"/>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [photos, setPhotos] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/project-gallery-data/' + encodeURIComponent(project.id), { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load project photos');
        return response.json();
      })
      .then(setPhotos)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [project.id, attempt]);

  return <dialog ref={ref} className="project-dialog" onClose={onClose} aria-labelledby="project-dialog-title">
    <div className="project-dialog-heading">
      <div>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p>{project.location}</p>
      </div>
      <form method="dialog"><button type="submit" className="project-dialog-close">Close</button></form>
    </div>
    {!photos && <p role="status">{failed ? 'The gallery could not load. ' : 'Loading project photos…'}
      {failed && <button type="button" className="project-dialog-close" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button>}
    </p>}
    <div className="project-grid">
      {(photos ?? [project.cover]).map(photo => <a key={photo.src} href={photo.src} aria-label={'Open full image: ' + photo.alt}>
        <ProjectPhoto photo={photo} alt={photo.alt} sizes="(max-width: 480px) 85vw, 410px"/>
      </a>)}
    </div>
  </dialog>;
}

export function ProjectGallery({ projects }) {
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [limit, setLimit] = useState(pageSize);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    function openLinkedProject() {
      const id = window.location.hash.slice(1);
      const project = projects.find(entry => entry.id === id && entry.cover);
      if (project) setSelected(project);
    }
    openLinkedProject();
    window.addEventListener('hashchange', openLinkedProject);
    return () => window.removeEventListener('hashchange', openLinkedProject);
  }, [projects]);

  const categories = [...new Set(projects.flatMap(project => project.categories ?? [project.category]))].filter(Boolean).sort();
  const locations = [...new Set(projects.map(project => project.location).filter(Boolean))].sort();
  const filtered = projects.filter(project =>
    (!category || (project.categories ?? [project.category]).includes(category)) &&
    (!location || project.location === location)
  );

  return <section id="painting-gallery" className="project-gallery" aria-labelledby="project-gallery-title">
    <div className="ah-container">
      <div className="project-gallery-title">
        <div><h2 id="project-gallery-title">Project gallery</h2><p>Browse painting projects by surface or location.</p></div>
        <label>Location<select value={location} onChange={event => { setLocation(event.target.value); setLimit(pageSize); }}>
          <option value="">All locations</option>{locations.map(city => <option key={city}>{city}</option>)}
        </select></label>
      </div>
      <div className="project-filters" aria-label="Project categories">
        {['', ...categories].map(value => <button type="button" key={value} aria-pressed={category === value}
          onClick={() => { setCategory(value); setLimit(pageSize); }}>{value || 'All projects'}</button>)}
      </div>
      <p className="project-result" role="status">{filtered.length ? 'Showing ' + Math.min(filtered.length, limit) + ' of ' + filtered.length + ' projects' : 'No projects match these filters.'}</p>
      <div className="project-grid">
        {filtered.slice(0, limit).map(project => {
          const photo = project.cover ?? project;
          const image = <ProjectPhoto photo={photo} alt={photo.alt || project.title} title={photo.imageTitle || project.title} crop/>;
          const details = <div className="project-card-copy">
            <h3>{project.title}</h3>
            <p>{[...(project.categories ?? [project.category]), project.location].filter(Boolean).join(' · ')}</p>
          </div>;
          return <article key={project.id}>
            {project.cover ? <button type="button" className="project-card-open" aria-haspopup="dialog" onClick={() => setSelected(project)}>
              {image}{details}
            </button> : <a href={photo.src}>{image}{details}</a>}
          </article>;
        })}
      </div>
      {filtered.length > limit && <button className="ah-button project-more" type="button" onClick={() => setLimit(current => current + pageSize)}>Show more projects</button>}
    </div>
    {selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)}/>}
  </section>;
}
