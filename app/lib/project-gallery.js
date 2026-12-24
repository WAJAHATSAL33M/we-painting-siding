import portfolio from '../data/drive-projects.json';
import legacy from '../data/work-projects.json';

const names = {
  siding: 'Siding', aluminum: 'Siding', wood: 'Siding', brick: 'Brick',
  stucco: 'Stucco', trim: 'Exterior trim', windows: 'Windows',
  doors: 'Doors', garage: 'Garage doors', commercial: 'Commercial',
};

const workProjects = portfolio.projects.map(project => ({
  ...project,
  categories: Array.from(new Set(project.services.map(service => names[service]).filter(Boolean))),
}));

function arrangeWithEndpoints(entries, firstId, lastId) {
  const first = entries.find(entry => entry.id === firstId);
  const last = entries.find(entry => entry.id === lastId);
  const middle = entries.filter(entry => entry !== first && entry !== last);
  return [first, ...middle, last].filter(Boolean);
}

export const galleryProjects = arrangeWithEndpoints(
  [...workProjects, ...legacy.gallery],
  'project-mississauga-garage-door-and-exterior-trim-repaint',
  'project-oakville-black-window-frame-repaint',
);

export const comparisons = arrangeWithEndpoints(
  [...portfolio.comparisons, ...legacy.comparisons],
  'comparison-46',
  'comparison-70',
);
