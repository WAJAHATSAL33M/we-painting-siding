'use client';

import Image from 'next/image';
import { useImageSeo } from '../components/seo-image';
import { useEffect, useRef, useState } from 'react';

const pageSize = 12;
const cardSizes = '(max-width: 380px) 92vw, (max-width: 760px) 46vw, (max-width: 1720px) 31vw, 540px';

export function ProjectPhoto({ photo, alt, title, priority = false, className, sizes = cardSizes, quality }) {
  const text = useImageSeo(photo.src, alt, title ?? photo.imageTitle ?? alt);
  const comparison = className === 'project-after' || /before painting$/i.test(title || '');
  const props = {
    src: photo.src, ...(comparison ? { alt, title } : text), className, width: photo.width, height: photo.height,
    loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined, decoding: 'async',
  };
  return photo.src.startsWith('/images/project-gallery/')
    ? <Image {...props} sizes={sizes} quality={quality}/>
    : <img {...props}/>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return <dialog ref={ref} className="project-dialog" onClose={onClose} aria-labelledby="project-dialog-title">
    <div className="project-dialog-heading">
      <div>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p>{project.location}</p>
      </div>
      <form method="dialog"><button type="submit" className="project-dialog-close">Close</button></form>
    </div>
    <div className="project-grid">
      {project.photos.map(photo => <a key={photo.src} href={photo.src} aria-label={'Open full image: ' + photo.alt}>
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
      const project = projects.find(entry => entry.id === id && entry.photos?.length);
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
        <div><h2 id="project-gallery-title">Exterior Painting Project Gallery</h2><p>Filter painting projects by surface or city.</p></div>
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
          const photo = project.photos?.[0] ?? project;
          const image = <ProjectPhoto photo={photo} alt={photo.alt || project.title} title={photo.imageTitle || project.title}/>;
          const details = <div className="project-card-copy">
            <h3>{project.title}</h3>
            <p>{[...(project.categories ?? [project.category]), project.location].filter(Boolean).join(' · ')}</p>
          </div>;
          return <article key={project.id}>
            {project.photos ? <button type="button" className="project-card-open" aria-haspopup="dialog" onClick={() => setSelected(project)}>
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
