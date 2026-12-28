import portfolio from '../data/drive-projects.json';
import legacy from '../data/work-projects.json';
import approved from '../data/approved-projects.json';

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

// Publish only the numbered Drive projects. Keep the original WebP files and
// retain the selected cover first, with every remaining approved photo in the dialog.
export const approvedProjects = approved.map(({ id, photoOrder, folderNumber, ...details }) => {
  const source = workProjects.find(project => project.id === id);
  const photosBySrc = new Map(source.photos.map(photo => [photo.src, photo]));
  return {
    id,
    ...details,
    categories: Array.from(new Set(details.services.map(service => names[service]).filter(Boolean))),
    photos: photoOrder.map((src, index) => ({
      ...photosBySrc.get(src),
      alt: details.title + (index === 0 ? ' — completed exterior' : ' — project view ' + (index + 1)),
      imageTitle: details.title,
    })),
  };
});

// Order follows the numbered Drive folders (1–37); folder 38 is empty.
// Keep the existing before/after pairs and location-only card labels.
const comparisonOrder = [71, 17, 41, 9, 51, 11, 59, 47, 8, 65, 4, 22,
  67, 53, 43, 23, 73, 50, 6, 56, 38, 39, 46, 57,
  64, 31, 12, 70, 2, 15, 27, 35, 33, 19, 29, 61, 25];

const driveComparisons = new Map(portfolio.comparisons.map(pair => [pair.id, pair]));
export const comparisons = comparisonOrder.map(number => driveComparisons.get('comparison-' + number));
