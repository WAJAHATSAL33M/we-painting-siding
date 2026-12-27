import { getPosts } from './wps-store.js';

// Keep editorial records and their direct URLs intact; surface exterior guides
// in the public directories. Existing mixed-topic guides get targeted exterior
// copy substitutions without overwriting the editor's saved article.
const interiorTopic = /\b(interior|cabinetry|cabinets?|kitchens?|basements?|ceilings?|vanities)\b/i;
export function isInteriorGuide(post) {
  return interiorTopic.test(post.category || '') || (post.service || '').startsWith('/interior-painting') ||
    (interiorTopic.test(post.title || '') && !/exterior|siding/i.test(post.title || ''));
}

const substitutions = {
  'why-surface-preparation-matters': [
    ['Surface Preparation Before Painting: What to Check','Exterior Paint Preparation: What to Check'],
    ['Surface Preparation Before Painting |','Exterior Paint Preparation |'],
    ['Exterior siding and kitchen cabinets do not need an identical routine.','Vinyl, aluminum and wood siding do not need an identical preparation routine.'],
    ['lifting laminate','damaged siding'],
    ['glazing, hardware, worktops, flooring or planting','glazing, hardware, roofing or landscaping'],
    ['which cabinets need clearing','which outdoor items need clearing'],
    ['/images/subservice-reference/interior-protection.webp','/images/company/034-masking-preparation-painting-contractor-exterior.webp'],
    ['Painter protecting flooring and furniture before ceiling painting in Ontario','Masking and protecting exterior surfaces before siding painting in Ontario'],
  ],
  'choosing-a-colour-for-your-home': [
    ['Exterior and Cabinet Paint Colours: How to Choose','Exterior and Siding Paint Colours: How to Choose'],
    ['Exterior & Cabinet Paint Colour Ideas','Exterior & Siding Paint Colour Ideas'],
    ['Choose exterior and cabinet colours','Choose exterior and siding colours'],
    ['Roofing, brick, stone, worktops and flooring','Roofing, brick, stone, windows and trim'],
    ['In a kitchen, consider the perimeter cabinets and island together.','Consider how siding and roofline trim work together.'],
    ['For cabinets, check daylight and evening lighting before settling on the final shade.','Check colours at different times of day before settling on the final shade.'],
    ['/images/interior-design/cabinet-detail.webp','/images/blog-editorial/samples.webp'],
    ['Muted green cabinet doors paired with brass hardware and warm flooring in Ontario','Exterior paint colour samples compared in daylight in Ontario'],
  ],
  'caring-for-a-fresh-paint-finish': [
    ['Paint Finish Care: Curing, Cleaning and Maintenance','Exterior Paint Finish Care: Curing, Cleaning and Maintenance'],
    ['Paint Finish Care & Maintenance','Exterior Paint Finish Care & Maintenance'],
    ['Care for painted cabinets and exteriors','Care for painted siding and exterior surfaces'],
    ['Cabinet doors, shelves and exterior surfaces serve different purposes. Confirm when hardware can be handled, stored items replaced and cleaning resumed.','Exterior doors, siding and trim have different exposure and use. Confirm when hardware can be handled and cleaning resumed.'],
    ['Check painted cabinet edges and areas near sinks for wear. Outdoors, inspect exposed details and places where water may collect, alongside the surrounding materials.','Check painted siding edges, exposed details and places where water may collect, alongside the surrounding materials.'],
  ],
};
const escaped = value => value.replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function exteriorCopy(post) {
  const swaps = substitutions[post.slug];
  if (!swaps) return post;
  const replace = value => typeof value === 'string' ? swaps.reduce((text,[from,to]) => escaped(from) === from ? text.replaceAll(from,to) : text.replaceAll(from,to).replaceAll(escaped(from),escaped(to)),value) : value;
  return {...post, title:replace(post.title), excerpt:replace(post.excerpt), seoTitle:replace(post.seoTitle), seoDescription:replace(post.seoDescription), html:replace(post.html),
    sections:post.sections?.map(section=>({...section,title:replace(section.title),paragraphs:section.paragraphs.map(replace)}))};
}

// Public heading overrides for the existing editorial guides. Exact heading
// matches preserve new or edited content, paragraph copy, and HTML attributes.
const articleHeadings = {
  'planning-an-exterior-painting-project': {
    previousTitle: 'Exterior House Painting: Cost, Prep and Timing',
    title: 'Exterior House Painting: Cost, Preparation and Timing',
    sections: {
      'Define the exterior painting scope': 'What Is Included in Exterior House Painting?',
      'Review preparation before choosing colour': 'Exterior Paint Preparation Before Choosing Colours',
      'Compare exterior painting cost by scope': 'What Affects Exterior House Painting Rates?',
      'Plan suitable weather and access': 'Planning Exterior Painting Weather and Access',
    },
  },
  'why-surface-preparation-matters': {
    previousTitle: 'Exterior Paint Preparation: What to Check',
    title: 'Exterior Paint Preparation: What to Check Before Painting',
    sections: {
      'Preparation supports paint adhesion': 'How Preparation Supports Exterior Paint Adhesion',
      'Separate painting preparation from repairs': 'Exterior Surface Preparation and Repairs',
      'Include protection and practical access': 'Protect Windows, Trim and Surrounding Areas',
      'Put preparation and products in the scope': 'Include Preparation in Your Exterior Painting Quote',
    },
  },
  'choosing-a-colour-for-your-home': {
    previousTitle: 'Exterior and Siding Paint Colours: How to Choose',
    title: 'Exterior House Paint Colours for Siding, Doors and Trim',
    sections: {
      'Start with the finishes you are keeping': 'Coordinate Exterior Paint Colours With Existing Finishes',
      'Give the colour scheme a clear hierarchy': 'Plan Siding, Trim and Door Paint Colours',
      'Check samples in the actual light': 'Compare Exterior Paint Samples in Daylight',
      'Confirm material limits and sheen': 'Check Siding Paint Compatibility and Sheen',
    },
  },
  'caring-for-a-fresh-paint-finish': {
    previousTitle: 'Exterior Paint Finish Care: Curing, Cleaning and Maintenance',
    title: 'Exterior Paint Maintenance: Caring for Painted Siding and Trim',
    sections: {
      'Dry paint and cured paint are different': 'Exterior Paint Drying and Curing',
      'Keep the colour and product information': 'Keep Exterior Paint Colour and Product Details',
      'Clean gently and watch for changes': 'Cleaning Painted Siding and Exterior Trim',
      'Ask before repairing an uncertain area': 'When to Ask About Exterior Paint Repairs',
    },
  },
};
function publicHeadings(post) {
  const config = articleHeadings[post.slug];
  if (!config) return post;
  const sections = post.sections?.map(section => ({
    ...section, title: config.sections[section.title] || section.title,
  }));
  // The editor may supply sanitized HTML rather than structured sections.
  const html = post.html?.replace(/(<h[2-6]\b[^>]*>)([^<]+)(<\/h[2-6]>)/gi, (match, open, heading, close) => {
    const replacement = config.sections[heading.trim()];
    return replacement ? open + escaped(replacement) + close : match;
  });
  return {...post, title: post.title === config.previousTitle ? config.title : post.title, sections, html};
}

export function publicPost(slug) {
  const post = getPosts('published').find(item => item.slug === slug);
  return post ? publicHeadings(exteriorCopy(post)) : undefined;
}

export function exteriorPosts() {
  return getPosts('published').map(exteriorCopy).map(publicHeadings).filter(post => !isInteriorGuide(post) && !interiorTopic.test([post.title, post.excerpt, post.seoTitle, post.seoDescription].join(' ')));
}
