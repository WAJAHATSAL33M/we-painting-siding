import { DatabaseSync } from 'node:sqlite';
import { refreshBlogImages } from './blog-image-refresh.js';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import initialPosts from '../data/blog-posts.json' with { type: 'json' };

let database;
export function wpsStore() {
  if (database) {
    publishDuePosts(database);
    return database;
  }
  const defaultPath = process.env.NODE_ENV === 'production'
    ? join(homedir(), '.wps-data', 'wepaintsiding.com', 'site.sqlite')
    : '.wps-data/site.sqlite';
  const path = resolve(process.env.WPS_DATABASE_PATH || defaultPath);
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('draft', 'published')),
      data TEXT NOT NULL,
      scheduled_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS blog_comments (
      id INTEGER PRIMARY KEY,
      post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      body TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'hidden')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS blog_comments_visibility ON blog_comments (post_id, status, id);
    CREATE TABLE IF NOT EXISTS blog_media (id TEXT PRIMARY KEY, content BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      status TEXT NOT NULL DEFAULT 'new',
      kind TEXT NOT NULL,
      page TEXT NOT NULL,
      email TEXT NOT NULL,
      details TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY,
      enquiry_id INTEGER NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      content BLOB NOT NULL
    );
  `);
  db.exec('BEGIN IMMEDIATE');
  try {
    // Add the column in-place on older production databases; preserve all post IDs and comments.
    if (!db.prepare('PRAGMA table_info(posts)').all().some(column => column.name === 'scheduled_at')) {
      db.exec('ALTER TABLE posts ADD COLUMN scheduled_at INTEGER');
    }
    db.exec('CREATE INDEX IF NOT EXISTS posts_schedule ON posts(scheduled_at) WHERE scheduled_at IS NOT NULL');
    if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('imported-posts')").run().changes) {
      const insert = db.prepare("INSERT INTO posts (slug, status, data) VALUES (?, 'published', ?)");
      for (const post of [...initialPosts].reverse()) insert.run(post.slug, JSON.stringify(post));
    }
    if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('blog-editorial-images-v1')").run().changes) {
      refreshBlogImages(db);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    db.close();
    throw error;
  }
  database = db;
  publishDuePosts(db);
  return db;
}

// Make due posts live atomically on the next server request that uses the store.
// Public blog routes and sitemaps are dynamic, so no cron job or open admin tab is needed.
export function publishDuePosts(db, now = Date.now()) {
  if (!db.prepare("SELECT 1 FROM posts WHERE status = 'draft' AND scheduled_at <= ? LIMIT 1").get(now)) return 0;
  return db.prepare(`UPDATE posts SET status = 'published',
    data = json_set(data, '$.updated', date(scheduled_at / 1000, 'unixepoch')), scheduled_at = NULL
    WHERE status = 'draft' AND scheduled_at <= ?`).run(now).changes;
}

export function getPosts(status) {
  const sql = 'SELECT id, status, data, scheduled_at FROM posts';
  const db = wpsStore();
  const where = status === 'scheduled' ? " WHERE status = 'draft' AND scheduled_at IS NOT NULL"
    : status === 'draft' ? " WHERE status = 'draft' AND scheduled_at IS NULL"
    : status === 'published' ? " WHERE status = 'published'" : '';
  const rows = db.prepare(sql + where + ' ORDER BY id DESC').all();
  return rows.map(({ id, status, data, scheduled_at }) => {
    const post = JSON.parse(data
      .replace(/the GTA, Golden Horseshoe and/gi, 'the GTA and')
      .replace(/Southern Ontario/gi, 'Ontario')
      .replace(/"service":"\/cabinet-painting"/g, '"service":"/interior-painting/cabinet-painting"'));
    return { ...post, id, status: scheduled_at !== null && status === 'draft' ? 'scheduled' : status,
      scheduledAt: scheduled_at === null ? null : new Date(scheduled_at).toISOString() };
  });
}

export function recordEnquiry({ kind, page, email, details, attachments }) {
  const db = wpsStore();
  db.exec('BEGIN IMMEDIATE');
  try {
    const { lastInsertRowid } = db.prepare(
      'INSERT INTO enquiries (kind, page, email, details) VALUES (?, ?, ?, ?)'
    ).run(kind, page, email, details);
    const insert = db.prepare('INSERT INTO photos (enquiry_id, name, content) VALUES (?, ?, ?)');
    for (const attachment of attachments) insert.run(lastInsertRowid, attachment.filename, attachment.content);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
