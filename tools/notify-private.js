// Sends a OneSignal push to a private student when a new homework item appears in private.js.
// Run by .github/workflows/private-homework-push.yml. Usage: node notify-private.js <old private.js> <new private.js>
const fs = require('fs');
const load = f => { try { const window = {}; eval(fs.readFileSync(f, 'utf8')); return window.PRIVATE || {items: []}; } catch (e) { return {items: []}; } };
const before = load(process.argv[2]), after = load(process.argv[3]);
const key = i => [i.student, i.date, JSON.stringify(i.title)].join('|');
const old = new Set((before.items || []).map(key));
const fresh = (after.items || []).filter(i => !old.has(key(i)));
const KEY = process.env.ONESIGNAL_REST_API_KEY, APP = '88141d4f-63f8-4fa3-ab73-96efab87b188';
if (!fresh.length) { console.log('No new private homework.'); process.exit(0); }
if (!KEY) { console.log('New homework found, but the ONESIGNAL_REST_API_KEY secret is not set, so no notification was sent.'); process.exit(0); }
const tx = (x, l) => typeof x === 'string' ? x : (x[l] || x.en);
(async () => {
  for (const it of fresh) {
    const st = (after.students || {})[it.student] || {}, first = st.first || '';
    const body = {
      app_id: APP,
      // Each phone has a tag per student it follows (pv_<id> = 1), so a parent with two children gets both.
      filters: [{ field: 'tag', key: 'pv_' + it.student, relation: '=', value: '1' }, { operator: 'OR' }, { field: 'tag', key: 'pv', relation: '=', value: it.student }],
      headings: { en: `New homework for ${first}`, it: `Nuovi compiti per ${first}` },
      contents: { en: `${it.teacher}: ${tx(it.title, 'en')}`, it: `${it.teacher}: ${tx(it.title, 'it')}` },
      url: 'https://app.jamesalbert.it/?pv'
    };
    const r = await fetch('https://api.onesignal.com/notifications', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Key ' + KEY }, body: JSON.stringify(body) });
    console.log(it.student, it.date, r.status, await r.text());
  }
})();
