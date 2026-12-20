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

export const workProjects = portfolio.projects.map(project => ({
  ...project,
  cover: project.photos.find(photo => photo.width >= 1000 && photo.height >= 700) ?? project.photos[0],
  categories: Array.from(new Set(project.services.map(service => names[service]).filter(Boolean))),
}));

export const legacyProjects = legacy;
export const comparisons = [...portfolio.comparisons, ...legacy.comparisons];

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
