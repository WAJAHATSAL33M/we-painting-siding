import { relatedProjects } from '../lib/project-gallery';
import RelatedProjectGrid from './related-project-grid';
import '../our-work/work.css';

export default function RelatedProjects({ city, location, service }) {
  const matches = relatedProjects({ city, service });
  if (!matches.length) return null;

  return <section className="project-gallery project-related" aria-labelledby="related-project-title">
    <div className="ah-container">
      <h2 id="related-project-title">{location ? 'Painting projects in ' + location : 'Painting projects'}</h2>
      <RelatedProjectGrid projects={matches.map(({ id, title, location, photos }) => ({ id, title, location, cover: photos[0] }))}/>
    </div>
  </section>;
}
