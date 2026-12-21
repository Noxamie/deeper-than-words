const version='atlas-shell-2362f9ad98f2';
const files=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/account-session.js?v=connected",
  "./assets/adult-studies.js",
  "./assets/assessment.js?v=p4",
  "./assets/atlas-mark.svg",
  "./assets/atlas.css?v=polish",
  "./assets/completion.css?v=50",
  "./assets/completion.js?v=50",
  "./assets/connections.js?v=50",
  "./assets/context-studies.js",
  "./assets/group-comparison.js?v=launch-1",
  "./assets/home-journal.css?v=polish",
  "./assets/home-journal.js?v=polish",
  "./assets/identity.css?v=50",
  "./assets/immersive.css?v=saving",
  "./assets/library.css",
  "./assets/library.js?v=51",
  "./assets/living-app.js?v=51",
  "./assets/living.css?v=connected",
  "./assets/living.js?v=41",
  "./assets/living/attachment.svg",
  "./assets/living/echo.svg",
  "./assets/living/icon-192.png",
  "./assets/living/mark.svg",
  "./assets/living/values.svg",
  "./assets/motion.css",
  "./assets/motion.js?v=polish",
  "./assets/navigation.css?v=launch-1",
  "./assets/oauth.js?v=account-session",
  "./assets/periods.js?v=50",
  "./assets/prestige-report.js?v=launch-1",
  "./assets/prestige-ui.js",
  "./assets/prestige.css",
  "./assets/private-partner.js?v=51",
  "./assets/product-interior.css?v=p4",
  "./assets/product.css?v=p4",
  "./assets/profiling-rules.js?v=launch-1",
  "./assets/refinement.css",
  "./assets/renaissance-map.css",
  "./assets/renaissance-screens.css",
  "./assets/renaissance.css",
  "./assets/renaissance.js?v=gallery",
  "./assets/report-charts.js",
  "./assets/save-status.js?v=connected",
  "./assets/signature-studies.js",
  "./assets/signature.css",
  "./assets/signature.js?v=41",
  "./assets/social.js?v=50",
  "./assets/start.js?v=launch",
  "./assets/structured-questions.js",
  "./assets/study-catalog.js",
  "./assets/trusted-device.js?v=51",
  "./assets/welcome.js?v=p4",
  "./assets/worlds.css?v=deep-insight",
  "./assets/worlds.js?v=polish",
  "./assets/library-topics.js",
  "./assets/fonts/AtlasSans.woff2",
  "./assets/fonts/AtlasSerif.woff2",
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
