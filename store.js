// Die Kopie der Daten, nur in diesem Browser gespeichert.
'use strict';
window.habitCopy = (() => {
  const run = async (mode, act) => {
    const db = await new Promise((ok, no) => {
      const r = indexedDB.open('habit', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('copy');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    });
    try {
      return await new Promise((ok, no) => {
        const t = db.transaction('copy', mode), r = act(t.objectStore('copy'));
        t.oncomplete = () => ok(r.result);
        t.onerror = t.onabort = () => no(t.error);
      });
    } finally { db.close(); }
  };
  return {
    load: async () => (await run('readonly', s => s.get('last'))) || null,
    save: async copy => { await run('readwrite', s => s.put(copy, 'last')); try { await navigator.storage.persist(); } catch {} },
    clear: () => run('readwrite', s => s.clear()),
  };
})();
if ('serviceWorker' in navigator) navigator.serviceWorker.register(document.currentScript.dataset.root + 'sw.js').catch(() => {});
