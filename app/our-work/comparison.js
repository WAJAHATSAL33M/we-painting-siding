'use client';

import { useState } from 'react';
import { ProjectPhoto } from './project-gallery';

export default function Comparison({ pair, title }) {
  const [position, setPosition] = useState(50);
  const beforeRatio = pair.before.width / pair.before.height;
  const afterRatio = pair.after.width / pair.after.height;
  const portrait = beforeRatio < 1 && afterRatio < 1;
  const stageRatio = portrait ? 3 / 4 : 4 / 3;
  // Keep genuinely different framings visible rather than cutting off the subject.
  const fit = ratio => Math.max(ratio / stageRatio, stageRatio / ratio) > 1.26 ? 'contain' : 'cover';
  const sizes = '(max-width: 760px) 92vw, (max-width: 1720px) 46vw, 810px';
  return <figure className="project-comparison">
    <div className="project-comparison-stage" style={{ '--position': position + '%', '--comparison-ratio': stageRatio, '--before-fit': fit(beforeRatio), '--after-fit': fit(afterRatio) }}>
      <ProjectPhoto photo={pair.before} alt={pair.before.alt || title + ' before painting'} title={pair.before.imageTitle || title + ' before painting'} sizes={sizes} quality={90}/>
      <ProjectPhoto photo={pair.after} alt={pair.after.alt || title + ' after painting'} title={pair.after.imageTitle || title + ' after painting'} className="project-after" sizes={sizes} quality={90}/>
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
    <p className="project-result project-comparison-count" aria-live="polite">Showing {Math.min(limit, pairs.length)} of {pairs.length} comparisons</p>
    <div className="project-compare-grid">
      {pairs.slice(0, limit).map(pair => <article key={pair.id || pair.title}>
        <Comparison pair={pair} title={pair.title}/>
        <div className="project-card-copy"><h3>{pair.title}</h3>{pair.location && <p>{pair.location}</p>}</div>
      </article>)}
    </div>
    {pairs.length > limit && <button className="ah-button project-more" type="button" onClick={() => setLimit(current => current + pageSize)}>Show more comparisons</button>}
  </>;
}
