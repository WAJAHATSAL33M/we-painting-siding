'use client';

import { useState } from 'react';
import { ProjectPhoto } from './project-gallery';

export default function Comparison({ pair, title }) {
  const [position, setPosition] = useState(50);
  return <figure className="project-comparison">
    <div className="project-comparison-stage" style={{ '--position': position + '%' }}>
      <ProjectPhoto photo={pair.before} alt={pair.before.alt || title + ' before painting'} title={pair.before.imageTitle || title + ' before painting'} sizes="(max-width: 760px) 92vw, 46vw"/>
      <ProjectPhoto photo={pair.after} alt={pair.after.alt || title + ' after painting'} title={pair.after.imageTitle || title + ' after painting'} className="project-after" sizes="(max-width: 760px) 92vw, 46vw"/>
      <span className="project-comparison-handle" aria-hidden="true"><span>↔</span></span>
      <input aria-label={title + ' before and after comparison'} aria-valuetext={position + '% before, ' + (100 - position) + '% after'} type="range" min="0" max="100" value={position}
        onChange={event => setPosition(Number(event.target.value))}/>
      <span className="project-before-tag" aria-hidden="true">Before</span><span className="project-after-tag" aria-hidden="true">After</span>
    </div>
  </figure>;
}

export function ComparisonGallery({ pairs }) {
  const pageSize = 8;
  const [limit, setLimit] = useState(pageSize);

  return <>
    <div className="project-compare-grid">
      {pairs.slice(0, limit).map(pair => <article key={pair.id || pair.title}>
        <Comparison pair={pair} title={pair.title}/>
        <div className="project-card-copy"><h3>{pair.title}</h3>{pair.location && <p>{pair.location}</p>}</div>
      </article>)}
    </div>
    {pairs.length > limit && <button className="ah-button project-more" type="button" onClick={() => setLimit(current => current + pageSize)}>Show more comparisons</button>}
  </>;
}
