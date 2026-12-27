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

// Publish only the five explicitly identified projects approved for the preview.
const previewDetails = [
  {
    id: 'project-guelph-black-siding-repaint', coverIndex: 3,
    title: 'Black Siding Painting in Guelph',
    description: 'This Guelph exterior siding repaint replaces the warm brown look with a striking black finish that contrasts with the original red brick. See the transformation from several angles.',
  },
  {
    id: 'project-halton-hills-grey-siding-repaint', coverIndex: 1,
    title: 'Grey Siding Painting in Halton Hills',
    description: 'A charcoal-grey siding paint finish gives this Halton Hills home a contemporary look alongside its light brick exterior. Explore views of the house from the yard and driveway.',
  },
  {
    id: 'project-milton-grey-siding-and-garage-refresh', coverIndex: 0,
    title: 'Grey Siding Painting in Milton',
    description: 'This Milton siding painting project brings a modern grey finish to the upper exterior, complementing the existing brick and neutral accents. The gallery shows the front and rear of the home.',
  },
  {
    id: 'project-hamilton-brown-siding-repaint', coverIndex: 3,
    title: 'Brown Siding Painting in Hamilton',
    description: 'A rich brown siding paint finish complements the warm brickwork on this Hamilton home. View the exterior repaint from the front, sides and backyard.',
  },
  {
    id: 'project-milton-siding-repaint', coverIndex: 0,
    title: 'Dark Siding Painting in Milton',
    description: 'Dark painted siding creates a bold contrast with white window accents and red brick on this Milton home. Explore the exterior from multiple viewpoints, including the front and garage area.',
  },
];

export const previewProjects = previewDetails.map(({ id, coverIndex, ...details }) => {
  const project = workProjects.find(entry => entry.id === id);
  const { photos } = project;
  return { ...project, ...details, categories: ['Siding'],
    photos: [photos[coverIndex], ...photos.filter((_, index) => index !== coverIndex)] };
});

// Only the 37 user-supplied Drive pairs belong in the comparison gallery.
// Reverse the Drive listing by pair, with the requested Oakville/Acton endpoints.
const comparisonOrder = [4, 71, 73, 70, 67, 65, 64, 61, 59, 57, 56, 53, 51, 50,
  46, 43, 41, 39, 38, 35, 33, 31, 29, 27, 25, 23, 22, 19, 17, 15,
  12, 11, 9, 8, 6, 2, 47];

const driveComparisons = new Map(portfolio.comparisons.map(pair => [pair.id, pair]));
export const comparisons = comparisonOrder.map(number => driveComparisons.get('comparison-' + number));
