/**
 * Cloudflare Pages Function: /api/comments
 * เก็บยอดหัวใจกำลังใจและคอมเมนต์ผู้ใช้งานจริงไว้ใน Cloudflare KV (DMV_STATS)
 * แยกคีย์ขึ้นต้นด้วย "community:" ไม่ปนกับสถิติอื่น
 */

const STATE_KEY = 'community:state_v1';
const ALLOWED_TAGS = new Set(['passed', 'failed', 'cheer', 'studying', 'feedback']);
const MAX_COMMENTS = 200;

function computeStats(comments) {
  let passed = 0;
  let failed = 0;
  let cheer = 0;
  for (const c of comments) {
    if (c.tag === 'passed') passed++;
    else if (c.tag === 'failed') failed++;
    else cheer++;
  }
  return { total: comments.length, passed, failed, cheer };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function cleanString(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

async function loadState(kv) {
  if (!kv) return { totalHearts: 0, comments: [] };
  const raw = await kv.get(STATE_KEY);
  if (!raw) return { totalHearts: 0, comments: [] };
  try {
    const parsed = JSON.parse(raw);
    return {
      totalHearts: typeof parsed.totalHearts === 'number' ? parsed.totalHearts : 0,
      comments: Array.isArray(parsed.comments) ? parsed.comments : [],
    };
  } catch {
    return { totalHearts: 0, comments: [] };
  }
}

async function saveState(kv, state) {
  if (!kv) return;
  await kv.put(STATE_KEY, JSON.stringify(state));
}

export async function onRequestGet(context) {
  const kv = context.env.DMV_STATS;
  const state = await loadState(kv);
  return jsonResponse({
    ok: true,
    totalHearts: state.totalHearts,
    stats: computeStats(state.comments),
    comments: state.comments.slice(0, 60),
  });
}

export async function onRequestPost(context) {
  const kv = context.env.DMV_STATS;
  if (!kv) {
    return jsonResponse({ ok: false, error: 'KV binding unavailable' }, 503);
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400);
  }

  const ip =
    context.request.headers.get('cf-connecting-ip') ||
    context.request.headers.get('x-forwarded-for') ||
    'anon';

  const action = body && body.action;
  const state = await loadState(kv);

  if (action === 'heart') {
    const rlKey = `community:rl_heart:${ip}`;
    const recent = parseInt((await kv.get(rlKey)) || '0', 10);
    if (recent >= 25) {
      return jsonResponse({ ok: true, totalHearts: state.totalHearts, rateLimited: true });
    }
    const delta = Math.min(Math.max(parseInt(body.count, 10) || 1, 1), 5);
    state.totalHearts += delta;
    await saveState(kv, state);
    await kv.put(rlKey, String(recent + delta), { expirationTtl: 60 });
    return jsonResponse({ ok: true, totalHearts: state.totalHearts });
  }

  if (action === 'like') {
    const cid = cleanString(body.commentId, 40);
    const target = state.comments.find((c) => c.id === cid);
    if (!target) {
      return jsonResponse({ ok: false, error: 'Comment not found' }, 404);
    }
    const rlKey = `community:rl_like:${ip}:${cid}`;
    if (await kv.get(rlKey)) {
      return jsonResponse({ ok: true, totalHearts: state.totalHearts, commentHearts: target.hearts });
    }
    target.hearts = (target.hearts || 0) + 1;
    state.totalHearts += 1;
    await saveState(kv, state);
    await kv.put(rlKey, '1', { expirationTtl: 86400 });
    return jsonResponse({ ok: true, totalHearts: state.totalHearts, commentHearts: target.hearts });
  }

  if (action === 'comment') {
    const rlKey = `community:rl_post:${ip}`;
    const recentPosts = parseInt((await kv.get(rlKey)) || '0', 10);
    if (recentPosts >= 4) {
      return jsonResponse({ ok: false, error: 'ส่งข้อความถี่เกินไป กรุณารอสักครู่ครับ' }, 429);
    }

    const message = cleanString(body.message, 280);
    if (message.length < 2) {
      return jsonResponse({ ok: false, error: 'กรุณาพิมพ์ข้อความอย่างน้อย 2 ตัวอักษร' }, 400);
    }

    const name = cleanString(body.name, 32) || 'ผู้ซ้อมสอบ DMV';
    const tag = ALLOWED_TAGS.has(body.tag) ? body.tag : 'cheer';

    const newComment = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      name,
      tag,
      message,
      hearts: 1,
      createdAt: new Date().toISOString(),
    };

    state.comments.unshift(newComment);
    if (state.comments.length > MAX_COMMENTS) {
      state.comments.length = MAX_COMMENTS;
    }
    state.totalHearts += 1;

    await saveState(kv, state);
    await kv.put(rlKey, String(recentPosts + 1), { expirationTtl: 120 });

    return jsonResponse({
      ok: true,
      totalHearts: state.totalHearts,
      stats: computeStats(state.comments),
      comment: newComment,
      comments: state.comments.slice(0, 60),
    });
  }

  return jsonResponse({ ok: false, error: 'Unknown action' }, 400);
}
