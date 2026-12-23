// Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
// SPDX-License-Identifier: MIT
/* Glassbowl was RETIRED from this docs site on 2026-12-23 (prompts/DOCS_DEPLOY_POLICY.md "Glassbowl retired").
   This file stays for ONE purpose: to remove the offline service worker that glassbowl.html and
   glassbowl_gravity.html installed on visitors' devices. A browser that holds the old worker fetches this file
   on its next visit to any page of the site; this worker then deletes the old worker's caches and unregisters
   itself. It answers no request and caches nothing. Witness: scripts/witness_glassbowl_retired.js.
   It can be deleted from the site once no installed copy can remain. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('glassbowl-offline')).map(k => caches.delete(k)));
    await self.registration.unregister();
  })());
});
