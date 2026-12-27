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

// Only the 37 user-supplied Drive pairs belong in the comparison gallery.
// Reverse the Drive listing by pair, with the requested Oakville/Acton endpoints.
const comparisonOrder = [4, 71, 73, 70, 67, 65, 64, 61, 59, 57, 56, 53, 51, 50,
  46, 43, 41, 39, 38, 35, 33, 31, 29, 27, 25, 23, 22, 19, 17, 15,
  12, 11, 9, 8, 6, 2, 47];

const driveComparisons = new Map(portfolio.comparisons.map(pair => [pair.id, pair]));
export const comparisons = comparisonOrder.map(number => driveComparisons.get('comparison-' + number));
