// Derleme sonrası: statik dosyaları bağımsız (standalone) sunucunun yanına kopyalar,
// böylece `npm start` (node .next/standalone/server.js) her ortamda tek başına çalışır.
import fs from "node:fs";

const target = ".next/standalone";
if (fs.existsSync(target)) {
  fs.cpSync(".next/static", `${target}/.next/static`, { recursive: true });
  if (fs.existsSync("public")) fs.cpSync("public", `${target}/public`, { recursive: true });
}
