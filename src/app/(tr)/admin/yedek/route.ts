import fs from "node:fs/promises";
import { isAdmin } from "@/lib/auth";
import { backupDatabaseToFile } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Veritabanının (talepler, firmalar, ücretler, faturalar) tutarlı bir kopyasını indirir. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Yetkisiz", { status: 401 });
  const file = backupDatabaseToFile();
  try {
    const data = await fs.readFile(file);
    const day = new Date().toISOString().slice(0, 10);
    return new Response(data, {
      headers: {
        "content-type": "application/vnd.sqlite3",
        "content-disposition": `attachment; filename="sanateklifimvar-yedek-${day}.db"`,
        "cache-control": "no-store",
      },
    });
  } finally {
    await fs.rm(file, { force: true });
  }
}
