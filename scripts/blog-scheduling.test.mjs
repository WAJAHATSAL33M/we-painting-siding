import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { registerHooks } from 'node:module';
// Next.js resolves extensionless relative imports; mirror that for direct Node route tests.
registerHooks({ resolve(specifier, context, nextResolve) {
  try { return nextResolve(specifier, context); }
  catch (error) {
    if (error.code === 'ERR_MODULE_NOT_FOUND' && specifier.startsWith('.') && !specifier.endsWith('.js')) return nextResolve(specifier+'.js',context);
    throw error;
  }
}});
import { parseScheduleLocal, scheduleLocalValue } from '../app/lib/blog-schedule.js';

// Toronto wall time must work regardless of the administrator's device time zone.
test('Toronto scheduling handles standard time, daylight saving and invalid times', () => {
  assert.equal(new Date(parseScheduleLocal('2027-01-15T09:30')).toISOString(), '2027-01-15T14:30:00.000Z');
  assert.equal(new Date(parseScheduleLocal('2027-07-15T09:30')).toISOString(), '2027-07-15T13:30:00.000Z');
  assert.equal(scheduleLocalValue('2027-07-15T13:30:00.000Z'), '2027-07-15T09:30');
  assert.throws(() => parseScheduleLocal('2027-03-14T02:30'), /daylight saving/);
  assert.throws(() => parseScheduleLocal('2027-11-07T01:30'), /daylight saving/);
  assert.throws(() => parseScheduleLocal('2027-02-30T09:30'), /valid/);
  assert.throws(() => parseScheduleLocal('not a date'), /valid/);
});

test('existing SQLite data migrates safely; due posts become published exactly once', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'wps-scheduling-'));
  const path = join(dir,'site.sqlite');
  process.env.WPS_DATABASE_PATH = path;
  const old = new DatabaseSync(path);
  old.exec(`CREATE TABLE posts (id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','published')), data TEXT NOT NULL);
    CREATE TABLE settings (key TEXT PRIMARY KEY);
    INSERT INTO settings VALUES ('imported-posts'),('blog-editorial-images-v1');
    CREATE TABLE blog_comments (id INTEGER PRIMARY KEY, post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE, name TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    INSERT INTO posts VALUES(1,'existing','published','{"title":"Existing","slug":"existing"}');
    INSERT INTO blog_comments (post_id,name,body) VALUES (1,'Reader','Comment');`);
  old.close();
  const { wpsStore,getPosts,publishDuePosts } = await import('../app/lib/wps-store.js');
  const db = wpsStore();
  try {
    assert.equal(getPosts('published')[0].title,'Existing');
    assert.equal(db.prepare('SELECT body FROM blog_comments WHERE post_id=1').get().body,'Comment');
    const when = Date.now() + 60000;
    const insert = db.prepare("INSERT INTO posts (slug,status,data,scheduled_at) VALUES (?,'draft',?,?)");
    insert.run('scheduled', JSON.stringify({title:'Scheduled',slug:'scheduled'}),when);
    insert.run('draft',JSON.stringify({title:'Draft',slug:'draft'}),null);
    insert.run('reschedule',JSON.stringify({title:'Reschedule',slug:'reschedule'}),when);
    db.prepare("UPDATE posts SET scheduled_at=? WHERE slug='reschedule'").run(when+60000);
    assert.equal(getPosts('scheduled').length,2);
    assert.equal(getPosts('draft').length,1);
    assert.deepEqual(getPosts('published').map(p=>p.slug),['existing']);
    assert.equal(publishDuePosts(db,when-1),0);
    assert.equal(publishDuePosts(db,when),1);
    assert.equal(publishDuePosts(db,when),0);
    assert.equal(getPosts('published').find(p=>p.slug==='scheduled').scheduledAt,null);
    // Rescheduled post remains private and can be cancelled safely.
    assert.equal(getPosts('scheduled')[0].slug,'reschedule');
    db.prepare("UPDATE posts SET scheduled_at=NULL WHERE slug='reschedule'").run();
    assert.equal(publishDuePosts(db,when+60000),0);
    assert.equal(getPosts('draft').length,2);

    const { startAdminSession } = await import('../app/lib/wps-admin-auth.js');
    const { POST } = await import('../app/api/admin-wps/route.js');
    const { publicPost } = await import('../app/lib/public-blog.js');
    const { GET: sitemap } = await import('../app/sitemap-blog.xml/route.js');
    const token = startAdminSession();
    const save = async (fields, auth = true) => {
      const request = new Request('http://localhost/api/admin-wps',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
        action:'save-post',title:'API test',slug:'api-test',category:'Exterior Painting',excerpt:'Test excerpt',seoTitle:'',seoDescription:'',image:'',alt:'',service:'',html:'<p>Test content</p>',tags:[],...fields,
      }) });
      request.cookies = { get:()=>auth?{value:token}:undefined };
      const response = await POST(request);
      return {code:response.status,body:await response.json()};
    };
    const future = scheduleLocalValue(Date.now()+86400000);
    assert.equal((await save({status:'scheduled',scheduleLocal:future},false)).code,401);
    assert.equal((await save({status:'scheduled',scheduleLocal:'2020-01-01T10:00'})).code,400);
    assert.equal((await save({status:'scheduled',scheduleLocal:future,html:''})).code,400);
    const created = await save({status:'scheduled',scheduleLocal:future});
    assert.equal(created.code,200); assert.equal(created.body.status,'scheduled');
    const id = created.body.id;
    assert.equal(publicPost('api-test'),undefined);
    assert.ok(!(await (await sitemap()).text()).includes('/blog/api-test'));
    const rescheduled = await save({id,status:'scheduled',scheduleLocal:scheduleLocalValue(Date.now()+172800000)});
    assert.equal(rescheduled.code,200);
    assert.notEqual(rescheduled.body.scheduledAt,created.body.scheduledAt);
    const cancelled = await save({id,status:'draft'});
    assert.equal(cancelled.body.scheduledAt,null); assert.equal(cancelled.body.status,'draft');
    assert.equal((await save({id,status:'scheduled',scheduleLocal:future})).code,200);
    db.prepare('UPDATE posts SET scheduled_at=? WHERE id=?').run(Date.now()-1000,id);
    assert.equal(publicPost('api-test').title,'API test');
    assert.ok((await (await sitemap()).text()).includes('/blog/api-test'));
    assert.equal(getPosts().find(p=>p.id===id).status,'published');
    assert.equal((await save({id,status:'scheduled',scheduleLocal:future})).code,409);
    const second = await save({status:'scheduled',scheduleLocal:future,slug:'publish-now'});
    const immediate = await save({id:second.body.id,status:'published',slug:'publish-now'});
    assert.equal(immediate.body.status,'published'); assert.equal(immediate.body.scheduledAt,null);
    assert.ok(publicPost('publish-now'));
  } finally { db.close(); rmSync(dir,{recursive:true,force:true}); delete process.env.WPS_DATABASE_PATH; }
});
