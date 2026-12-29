import { termSlug } from '../../lib/blog-taxonomy';
import sanitizeHtml from 'sanitize-html';
import { parseScheduleLocal } from '../../lib/blog-schedule';
import { adminCookie, isWpsAdmin } from '../../lib/wps-admin-auth';
import { getPosts, wpsStore } from '../../lib/wps-store';

export const runtime = 'nodejs';

const fail = (error, status = 400) => Response.json({ error }, { status });
const reply = (body) => Response.json(body, { headers: { 'Cache-Control': 'private, no-store' } });
const enquiryStates = ['new', 'in progress', 'closed'];

export function GET(request) {
  if (!isWpsAdmin(request.cookies.get(adminCookie)?.value)) return fail('Sign in to continue.', 401);
  const db = wpsStore();
  const photoId = new URL(request.url).searchParams.get('photo');
  if (photoId) {
    const photo = db.prepare('SELECT name, content FROM photos WHERE id = ?').get(photoId);
    if (!photo) return fail('Photo not found.', 404);
    return new Response(photo.content, { headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': 'attachment; filename="' + photo.name + '"',
      'Cache-Control': 'private, no-store',
    } });
  }
  const enquiries = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
  const photos = db.prepare('SELECT id, enquiry_id, name FROM photos ORDER BY id').all();
  const comments = db.prepare(`
    SELECT blog_comments.*, posts.slug, json_extract(posts.data, '$.title') AS post_title
    FROM blog_comments JOIN posts ON posts.id = blog_comments.post_id
    ORDER BY blog_comments.id DESC
  `).all();
  return reply({ posts: getPosts(), enquiries, photos, comments });
}

export async function POST(request) {
  if (!isWpsAdmin(request.cookies.get(adminCookie)?.value)) return fail('Sign in to continue.', 401);
  if (request.headers.get('sec-fetch-site') === 'cross-site' ||
      request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return fail('Invalid request format.', 415);
  }
  const raw = await request.text();
  if (raw.length > 250000) return fail('The post is too large.', 413);
  let data;
  try { data = JSON.parse(raw); } catch { return fail('Invalid request.'); }
  if (!data || typeof data !== 'object') return fail('Invalid request.');
  const db = wpsStore();
  const id = Number.isSafeInteger(data.id) && data.id > 0 ? data.id : null;
  if (data.action === 'moderate-comment') {
    if (!id || !['pending', 'approved', 'hidden'].includes(data.status)) return fail('Invalid comment status.');
    const result = db.prepare('UPDATE blog_comments SET status = ? WHERE id = ?').run(data.status, id);
    return result.changes ? reply({ id }) : fail('Comment not found.', 404);
  }
  if (data.action === 'delete-comment') {
    const result = db.prepare('DELETE FROM blog_comments WHERE id = ?').run(id);
    return result.changes ? reply({ id }) : fail('Comment not found.', 404);
  }
  if (data.action === 'update-enquiry') {
    if (!id || !enquiryStates.includes(data.status) || typeof data.notes !== 'string' || data.notes.length > 5000) return fail('Invalid enquiry details.');
    const result = db.prepare('UPDATE enquiries SET status = ?, notes = ? WHERE id = ?').run(data.status, data.notes, id);
    return result.changes ? reply({ id }) : fail('Enquiry not found.', 404);
  }
  if (data.action === 'delete-post') {
    const result = db.prepare('DELETE FROM posts WHERE id = ?').run(id);
    return result.changes ? reply({ id }) : fail('Post not found.', 404);
  }
  if (data.action !== 'save-post') return fail('Unknown action.');

  const fields = { title: 180, slug: 150, category: 100, excerpt: 500, seoTitle: 180, seoDescription: 320, image: 400, alt: 250, service: 150, html: 200000 };
  const post = {};
  for (const [key, limit] of Object.entries(fields)) {
    const value = key === 'seoDescription' ? data[key] ?? '' : data[key];
    if (typeof value !== 'string' || value.length > limit) return fail('Check the ' + key + ' field.');
    post[key] = value.trim();
  }
  const tags = data.tags ?? [];
  if (!Array.isArray(tags) || tags.length > 20 || tags.some(tag => typeof tag !== 'string' || tag.length > 50 || !termSlug(tag))) {
    return fail('Enter up to 20 tags of 50 characters each.');
  }
  post.tags = [...new Map(tags.map(tag => [termSlug(tag), tag.trim()])).values()];
  if (post.category && !termSlug(post.category)) return fail('Enter a valid category.');
  if (!post.title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) return fail('Enter a title and a valid URL slug.');
  if (!['draft', 'published', 'scheduled'].includes(data.status)) return fail('Choose a valid publication status.');
  if (post.image && !/^\/blog-media\/[a-f0-9-]{36}$/.test(post.image) && !/^\/images\/[a-z0-9_./-]+\.(?:png|jpe?g|webp|avif)$/i.test(post.image)) return fail('Upload a featured image or use an existing site image.');
  if (post.image && !post.alt) return fail('Enter alt text for the featured image.');
  if (post.image.includes('..')) return fail('Use an existing site image path.');
  if (post.service && !/^\/[a-z0-9/-]+$/i.test(post.service)) return fail('Enter a site path for the related service.');
  post.html = sanitizeHtml(post.html, {
    allowedTags: ['p','br','div','h2','h3','h4','h5','strong','b','em','i','u','s','ul','ol','li','blockquote','pre','code','a','hr','img'],
    allowedAttributes: { a: ['href'], img: ['src','alt','loading'] },
    exclusiveFilter: frame => frame.tag === 'img' &&
      (!/^\/(?:blog-media\/[a-f0-9-]{36}|images\/[a-z0-9_./-]+\.(?:png|jpe?g|webp|avif))$/i.test(frame.attribs.src || '') ||
       frame.attribs.src.includes('..') || !frame.attribs.alt?.trim()),
    transformTags: { img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: 'lazy' } }) },
    allowedSchemes: ['http','https','mailto','tel'],
    allowProtocolRelative: false,
  });
  if (data.status !== 'draft' && (!post.category || !post.excerpt || !sanitizeHtml(post.html, { allowedTags: [], allowedAttributes: {} }).trim())) {
    return fail('Add a category, excerpt and article content before publishing.');
  }
  if (db.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').get(post.slug, id || 0)) return fail('That URL slug is already in use.', 409);
  let scheduledAt = null;
  if (data.status === 'scheduled') {
    if (id && db.prepare('SELECT status FROM posts WHERE id = ?').get(id)?.status === 'published') {
      return fail('This post is already published. Move it to draft before scheduling it again.', 409);
    }
    try { scheduledAt = parseScheduleLocal(data.scheduleLocal); }
    catch (error) { return fail(error.message); }
    if (scheduledAt <= Date.now()) return fail('Choose a publication date and time in the future.');
  }
  const storedStatus = data.status === 'scheduled' ? 'draft' : data.status;
  const resultPost = { ...post, status: data.status, scheduledAt: scheduledAt === null ? null : new Date(scheduledAt).toISOString() };
  post.updated = new Date().toISOString().slice(0, 10);
  resultPost.updated = post.updated;
  post.service ||= '/contact';
  resultPost.service = post.service;
  const json = JSON.stringify(post);
  if (id) {
    const result = db.prepare('UPDATE posts SET slug = ?, status = ?, data = ?, scheduled_at = ? WHERE id = ?').run(post.slug, storedStatus, json, scheduledAt, id);
    return result.changes ? reply({ id, ...resultPost }) : fail('Post not found.', 404);
  }
  const result = db.prepare('INSERT INTO posts (slug, status, data, scheduled_at) VALUES (?, ?, ?, ?)').run(post.slug, storedStatus, json, scheduledAt);
  return reply({ id: Number(result.lastInsertRowid), ...resultPost });
}
