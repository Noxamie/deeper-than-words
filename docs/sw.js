const version='atlas-shell-8951403d1af2';
const files=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/account-session.js?v=connected",
  "./assets/atlas.css?v=polish",
  "./assets/connections.js?v=public3-1",
  "./assets/context-studies.js",
  "./assets/fonts/AtlasSerif.woff2",
  "./assets/group-comparison.js?v=public3-1",
  "./assets/home-journal.css?v=polish",
  "./assets/home-journal.js?v=polish",
  "./assets/immersive.css?v=saving",
  "./assets/library.css",
  "./assets/library.js?v=public3-1",
  "./assets/living-app.js?v=public3-1",
  "./assets/living.css?v=connected",
  "./assets/living.js?v=public3-1",
  "./assets/living/icon-192.png",
  "./assets/living/mark.svg",
  "./assets/motion.css",
  "./assets/motion.js?v=polish",
  "./assets/navigation.css?v=public3-1",
  "./assets/oauth.js?v=account-session",
  "./assets/prestige-report.js?v=public3-1",
  "./assets/prestige-ui.js",
  "./assets/prestige.css",
  "./assets/private-partner.js",
  "./assets/profiling-rules.js?v=public3-1",
  "./assets/refinement.css",
  "./assets/renaissance-map.css",
  "./assets/renaissance-screens.css",
  "./assets/renaissance.css",
  "./assets/renaissance.js?v=gallery",
  "./assets/save-status.js?v=connected",
  "./assets/signature-studies.js",
  "./assets/signature.css",
  "./assets/signature.js?v=public3-1",
  "./assets/social.js?v=public3-1",
  "./assets/structured-questions.js",
  "./assets/welcome.js",
  "./assets/worlds.css?v=deep-insight",
  "./assets/worlds.js?v=polish",
  "./assets/library-topics.js",
  "./assets/fonts/AtlasSans.woff2",
  "./assets/living/icon-512.png"
];
const allowed=new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(path=>new Request(path,{credentials:'omit',cache:'no-cache',redirect:'error'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('atlas-shell-')&&name!==version)await caches.delete(name);
  await clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!allowed.has(r.url)||r.headers.has('Authorization'))return;
  event.respondWith(fetch(r).catch(async()=>await (await caches.open(version)).match(r)||Response.error()));
});
