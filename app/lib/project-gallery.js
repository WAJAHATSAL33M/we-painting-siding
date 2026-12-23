import portfolio from '../data/drive-projects.json';
import legacy from '../data/work-projects.json';

const exterior = '/exterior-painting';
const routes = {
  siding: '/siding-painting',
  aluminum: exterior + '/aluminum-painting',
  wood: exterior + '/wood-siding-painting',
  brick: exterior + '/brick-painting',
  stucco: exterior + '/exterior-stucco-painting',
  trim: exterior + '/eavestrough-fascia-painting',
  windows: exterior + '/window-painting',
  doors: exterior + '/door-painting',
  commercial: exterior + '/commercial-painting',
};
const names = {
  siding: 'Siding', aluminum: 'Siding', wood: 'Siding', brick: 'Brick',
  stucco: 'Stucco', trim: 'Exterior trim', windows: 'Windows',
  doors: 'Doors', garage: 'Garage doors', commercial: 'Commercial',
};

const coverPhotos = {
  'project-cavendish-area-exterior-project': '/images/project-gallery/01512c86791364095bb665df100d.webp',
  'project-hamilton-exterior-trim-and-window-repaint': '/images/project-gallery/59f75ea5979e80e98697bed7c0e4.webp',
};

const workProjects = portfolio.projects.map(project => {
  const cover = project.photos.find(photo => photo.src === coverPhotos[project.id]);
  const photos = cover
    ? [cover, ...project.photos.filter(photo => photo !== cover)]
    : project.photos;
  return {
    ...project,
    photos,
    categories: Array.from(new Set(project.services.map(service => names[service]).filter(Boolean))),
  };
});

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

export function relatedProjects({ city, service }) {
  return workProjects.filter(project => {
    if (city) return project.city === city;
    if (service === exterior) return true;
    if (service === routes.siding) {
      return project.services.some(key => ['siding', 'aluminum', 'wood'].includes(key));
    }
    return project.services.some(key => routes[key] === service);
  });
}
