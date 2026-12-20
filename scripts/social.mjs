// Use the final exported title, description and canonical, including dynamic routes.
// Preserve the existing card artwork and article metadata.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
for (const file of readdirSync("out", {recursive:true})) {
  if (!file.endsWith("index.html")) continue;
  const path = "out/" + file;
  const html = readFileSync(path, "utf8");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]?.replaceAll('"',"&quot;");
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!title || !description || !url) continue;
  const tags = Object.entries({title,description,url}).map(([key,value]) =>
    `<meta property="og:${key}" content="${value}"/>` +
    (key === "url" ? "" : `<meta name="twitter:${key}" content="${value}"/>`)).join("");
  writeFileSync(path,html.replace(/<meta (?:property="og:|name="twitter:)(?:title|url|description)"[^>]*>/g,"").replace("</head>",()=>tags+"</head>"));
}
