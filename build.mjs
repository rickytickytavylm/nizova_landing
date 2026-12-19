import { build } from "vite";
import {
  writeFileSync as write,
  readFileSync as read,
  readdirSync,
} from "node:fs";
await build({ base: "./", build: { modulePreload: false } });
await build({
  build: { ssr: "src/render.tsx", outDir: ".ssr", copyPublicDir: false },
});
const { markup } = await import("./.ssr/render.js");
const url = process.env.SITE_URL?.replace(/\/+$/, "") + "/";
const live = !!process.env.SITE_URL;
if (live && !/^https:\/\/[a-z0-9._/-]+$/i.test(url))
  throw Error("Invalid SITE_URL");
const images = ["nizova-desktop.webp", "nizova-mobile.webp"];
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  inLanguage: "ru",
  mainEntity: {
    "@type": "Person",
    name: "Татьяна Александровна Низова",
    jobTitle: "Врач-психиатр, психотерапевт",
    sameAs: [
      "https://ryzmed.ru/doctors/nizova-tatyana-aleksandrovna",
      "https://prodoctorov.ru/ruza/vrach/934226-nizova/",
    ],
    ...(live ? { image: images.map((i) => url + i) } : {}),
  },
  about: {
    "@type": "MedicalSpecialty",
    name: "Психиатрия",
    "@id": "https://schema.org/Psychiatric",
  },
};
let seo = live
  ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${url + images[0]}">`
  : '<meta name="robots" content="noindex">';
for (const [key, name] of [
  ["YANDEX_TOKEN", "yandex-verification"],
  ["GOOGLE_TOKEN", "google-site-verification"],
]) {
  const token = process.env[key];
  if (token && /^[\w-]+$/.test(token))
    seo += '<meta name="' + name + '" content="' + token + '">';
}
seo +=
  '<script type="application/ld+json">' + JSON.stringify(schema) + "</script>";
write(
  "dist/robots.txt",
  live
    ? "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n",
);
write(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${live ? "<url><loc>" + url + "</loc>" + images.map((i) => "<image:image><image:loc>" + url + i + "</image:loc></image:image>").join("") + "</url>" : ""}</urlset>`,
);
const html = read("dist/index.html", "utf8")
  .replace("<!--app-->", () => markup)
  .replace("<!--seo-->", () => seo);
write("dist/index.html", html);
let preview = html
  .replace(
    /<script type="module"[^>]+src="\.\/([^"]+)"><\/script>/,
    (_, path) =>
      '<script type="module">' +
      read("dist/" + path, "utf8").replaceAll("</script", "<\\/script") +
      "</script>",
  )
  .replace(
    '<link rel="stylesheet" href="./style.css">',
    () => "<style>" + read("public/style.css", "utf8") + "</style>",
  );
for (const file of readdirSync("public").filter((f) =>
  /woff2$|webp$/.test(f),
)) {
  const type = file.endsWith("woff2") ? "font/woff2" : "image/webp";
  preview = preview.replaceAll(
    "./" + file,
    "data:" + type + ";base64," + read("public/" + file).toString("base64"),
  );
}
write("Nizova-v3.html", preview);
