/**
 * Tell IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing feeds
 * ChatGPT search and Copilot) that every URL in the live sitemap changed.
 * Run after a deploy: npm run indexnow
 * The key file lives at public/08f37ec1cffa19b7c658f384ab745bf7.txt and must stay deployed.
 */
const HOST = "conduence.xyz";
const KEY = "08f37ec1cffa19b7c658f384ab745bf7";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the live sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 400) process.exit(1);
